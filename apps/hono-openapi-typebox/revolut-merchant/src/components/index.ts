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

export const MerchantOrderExternalReferenceSchema = Type.String({
  ref: 'Merchant-Order-External-Reference',
  description:
    'Merchant order ID for external reference.\n\nUse this field to set the ID that your own system can use to easily track orders.',
})

export type MerchantOrderExternalReference = Static<typeof MerchantOrderExternalReferenceSchema>

export const OrderStateSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('processing'),
    Type.Literal('authorised'),
    Type.Literal('completed'),
    Type.Literal('cancelled'),
    Type.Literal('failed'),
  ],
  {
    ref: 'Order-State',
    description:
      'The state of the order in its lifecycle.\n\n| State | Description |\n|-------|-------------|\n| `pending` | Order created, awaiting payment |\n| `processing` | Payment is being processed |\n| `authorised` | Payment authorised but not yet captured (for manual capture) |\n| `completed` | Payment successfully captured and settled |\n| `cancelled` | Order was cancelled |\n| `failed` | Payment failed |\n\n:::info\nFor more information, see: [Order and payment lifecycle](https://developer.revolut.com/docs/guides/merchant/reference/order-lifecycle)\n:::',
    examples: ['authorised'],
  },
)

export type OrderState = Static<typeof OrderStateSchema>

export const OrderIdSchema = Type.String({
  ref: 'Order-Id',
  format: 'uuid',
  description:
    'Permanent order ID used to retrieve, capture, cancel, or refund an order after authorization.',
})

export type OrderId = Static<typeof OrderIdSchema>

export const OrderTokenSchema = Type.String({
  ref: 'Order-Token',
  description:
    'Temporary ID for the order, which expires when the payment is authorised.\n\nThe order `token` is used for [token-based initialisation](https://developer.revolut.com/docs/sdks/merchant-web-sdk/initialisation/token-based), and is returned by the `createOrder` callback in the following payment methods:\n\n- [Embedded Checkout](https://developer.revolut.com/docs/sdks/merchant-web-sdk/payment-methods/embedded-checkout#embeddedcheckoutoptions-interface)\n- [Revolut Pay](https://developer.revolut.com/docs/sdks/merchant-web-sdk/payment-methods/revolut-pay#widgetpaymentsrevolutpayoptions)\n- [Apple Pay and Google Pay](https://developer.revolut.com/docs/sdks/merchant-web-sdk/payment-methods/apple-pay-google-pay#paymentrequestoptions-interface)\n- [Pay by Bank](https://developer.revolut.com/docs/sdks/merchant-web-sdk/payment-methods/pay-by-bank#paybybankoptions-interface)',
})

export type OrderToken = Static<typeof OrderTokenSchema>

export const OrderTypeV2Schema = Type.Union(
  [
    Type.Literal('payment'),
    Type.Literal('payment_request'),
    Type.Literal('refund'),
    Type.Literal('chargeback'),
    Type.Literal('chargeback_reversal'),
    Type.Literal('credit_reimbursement'),
  ],
  { ref: 'Order-Type-v2', description: 'The type of the order.' },
)

export type OrderTypeV2 = Static<typeof OrderTypeV2Schema>

export const OrderAmountV2Schema = Type.Integer({
  ref: 'Order-Amount-v2',
  description:
    "The order total expressed in minor currency units, according to the [ISO 4217 standard](https://en.wikipedia.org/wiki/ISO_4217). For example, `7034` in `EUR` corresponds to €70.34.\n\n:::info\n- Conversion between major and minor units varies by currency. For instance, `100` minor units equal £1.00 in `GBP`, whereas in `ISK` they represent 100 units. For more details, see the [ISO 4217 standard](https://en.wikipedia.org/wiki/ISO_4217).\n- If `line_items` are provided, the order `amount` must equal the sum of all line items' `total_amount`.\n- For card payments with a non-zero amount, the order `amount` must be at least **$0.005** (or equivalent in different currencies, calculated using Revolut's exchange rate on the payment date). Otherwise, card payments can't be performed.\n:::",
})

export type OrderAmountV2 = Static<typeof OrderAmountV2Schema>

export const CurrencySchema = Type.String({
  ref: 'Currency',
  minLength: 3,
  maxLength: 3,
  description:
    '[ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case.\n\n:::info\nFor more information about the supported currencies, see: [Help Center](https://help.revolut.com/business/help/merchant-accounts/payments/in-which-currencies-can-i-accept-payments/).\n:::',
})

export type Currency = Static<typeof CurrencySchema>

export const OutstandingAmountSchema = Type.Integer({
  ref: 'Outstanding-Amount',
  description:
    'The amount not yet paid for a given order (in minor currency units). For example, `7034` represents €70.34. \n\nThe value in this field may differ from `amount` if there are partial payments associated with the order.',
})

export type OutstandingAmount = Static<typeof OutstandingAmountSchema>

export const CaptureModeV2Schema = Type.Optional(
  Type.Union([Type.Literal('automatic'), Type.Literal('manual')], {
    ref: 'Capture-Mode-v2',
    description:
      'The capture mode of the order. `automatic` is used by default.\n\n| Parameter value | Description |\n| --------------- | ----------- |\n| `automatic` | The order is captured automatically after payment authorisation. |\n| `manual` | The order is not captured automatically. You must manually capture the order later. |\n\n:::info\nFor more information, see [Capture an order](https://developer.revolut.com/docs/api/merchant#capture-order).\n:::',
    default: 'automatic',
  }),
)

export type CaptureModeV2 = Static<typeof CaptureModeV2Schema>

export const EnforceChallengeV2Schema = Type.Optional(
  Type.Union([Type.Literal('automatic'), Type.Literal('forced')], {
    ref: 'Enforce-Challenge-v2',
    description:
      'The enforce challenge mode. `automatic` is used by default.\n\n| Parameter value | Description |\n| --------------- | ----------- |\n| `automatic` | The payments created for an order will have challenge requirement calculated by our fraud mechanisms. Not all payments will trigger a 3DS challenge. |\n| `forced` | The payments created for an order will always require a 3DS challenge. Currently only supported for card payments. |',
    default: 'automatic',
  }),
)

export type EnforceChallengeV2 = Static<typeof EnforceChallengeV2Schema>

export const AuthorisationTypeSchema = Type.Optional(
  Type.Union([Type.Literal('final'), Type.Literal('pre_authorisation')], {
    ref: 'Authorisation-Type',
    description:
      "The type of authorisation for the order. Used with manual capture mode. If omitted, `final` is used by default.\n\n### Pre-authorisation\n\nPre-authorisation allows you to reserve funds on a customer's card without immediately capturing them. This is useful for scenarios like:\n\n- Hotel bookings where the final amount may vary\n- Car rentals where additional charges may apply\n- Deposits that need to be held temporarily\n\n| Parameter value | Description |\n| --------------- | ----------- |\n| `final` | Standard authorisation for immediate or near-immediate capture. |\n| `pre_authorisation` | Reserve funds for later capture, used with manual capture mode. |\n\n:::info\nPre-authorisation must be used with `capture_mode: manual`. For more information, see [Capture an order](https://developer.revolut.com/docs/api/merchant#capture-order).\n:::",
    default: 'final',
  }),
)

export type AuthorisationType = Static<typeof AuthorisationTypeSchema>

export const OrderDescriptionSchema = Type.String({
  ref: 'Order-Description',
  description: 'The description of the order.',
})

export type OrderDescription = Static<typeof OrderDescriptionSchema>

export const MetadataSchema = Type.Record(
  Type.String(),
  Type.String({
    maxLength: 500,
    description: 'Additional metadata value provided with the corresponding metadata key.',
  }),
  {
    ref: 'Metadata',
    maxProperties: 50,
    description:
      'Additional information to track your orders in your system, by providing custom metadata using `"<key>" : "<value>"` pairs.\n\n:::warning\n**Restrictions:**\n\n- Both keys and values must be `string`s\n- Values cannot be `null`.\n- Max number of key-value pairs: `50`\n- Max length of values: `500` characters\n- Format of keys: Must start with a letter and contain only letters, digits, and underscores. Max 40 characters. Pattern: `^[a-zA-Z][a-zA-Z\\\\d_]{0,39}$`\n:::',
    examples: [
      {
        order_reference: 'ORD-12345',
        customer_segment: 'premium',
        internal_note: 'VIP customer - priority handling',
      },
    ],
  },
)

export type Metadata = Static<typeof MetadataSchema>

export const RelatedOrderIdSchema = Type.String({
  ref: 'Related-Order-Id',
  format: 'uuid',
  description:
    'The unique ID of the original order that was refunded and this refund is associated with. You can use this ID to get more information about the related order using the [Retrieve an order](https://developer.revolut.com/docs/api/merchant#retrieve-order) operation.\n\n:::note\nThis field is only returned for orders with `type: refund`.\n:::',
})

export type RelatedOrderId = Static<typeof RelatedOrderIdSchema>

export const SubscriptionIdSchema = Type.String({
  ref: 'Subscription-Id',
  format: 'uuid',
  description: 'Unique identifier for the subscription.',
})

export type SubscriptionId = Static<typeof SubscriptionIdSchema>

export const SubscriptionActiveCycleIdSchema = Type.String({
  ref: 'Subscription-Active-Cycle-Id',
  format: 'uuid',
  description:
    'The unique identifier of the active (pre-paid) subscription cycle that this order collects payment for.\n\nThis is the current billing cycle whose recurring charges are being collected in advance by this order. For example, if a subscription cycle covers 1-31 July and the order is generated on 1 July, this field identifies that July cycle.',
})

export type SubscriptionActiveCycleId = Static<typeof SubscriptionActiveCycleIdSchema>

export const SubscriptionSettledCycleIdSchema = Type.String({
  ref: 'Subscription-Settled-Cycle-Id',
  format: 'uuid',
  description:
    'The unique identifier of the settled (post-paid) subscription cycle whose usage-based charges this order collects.\n\nThis is the previous billing cycle whose usage is being settled by this order. For example, if a subscription cycle covers usage from 1-30 June and the order is generated on 10 July, this field identifies that June cycle.',
})

export type SubscriptionSettledCycleId = Static<typeof SubscriptionSettledCycleIdSchema>

export const SubscriptionOrderBillingReasonSchema = Type.Union(
  [Type.Literal('cycle_billing'), Type.Literal('final_settlement'), Type.Literal('setup_intent')],
  {
    ref: 'Subscription-Order-Billing-Reason',
    description:
      'The reason this subscription order was created.\n\n| Value | Description |\n| ----- | ----------- |\n| `cycle_billing` | The order was automatically generated to collect payment for an ongoing subscription cycle. `active_cycle_id` is present; `settled_cycle_id` is present if the previous cycle included usage-based products. |\n| `final_settlement` | The order was automatically generated after the subscription ended to collect outstanding usage-based charges. `active_cycle_id` is absent; `settled_cycle_id` is present. |\n| `setup_intent` | The order was manually created by the merchant or customer to update the payment method on file. `active_cycle_id` is absent; `settled_cycle_id` is absent. |',
  },
)

export type SubscriptionOrderBillingReason = Static<typeof SubscriptionOrderBillingReasonSchema>

export const SubscriptionDataSchema = Type.Object(
  {
    subscription_id: SubscriptionIdSchema,
    active_cycle_id: Type.Optional(SubscriptionActiveCycleIdSchema),
    settled_cycle_id: Type.Optional(SubscriptionSettledCycleIdSchema),
    billing_reason: SubscriptionOrderBillingReasonSchema,
  },
  {
    ref: 'Subscription-Data',
    description:
      'Subscription details linked to the order. Use this object to match an order with its underlying subscription and understand the billing context in which the order was created.\n\nOnly present on orders created by a subscription.',
  },
)

export type SubscriptionData = Static<typeof SubscriptionDataSchema>

export const CustomerIdSchema = Type.String({
  ref: 'Customer-Id',
  format: 'uuid',
  description: 'Unique identifier for the customer.',
})

export type CustomerId = Static<typeof CustomerIdSchema>

export const EmailSchema = Type.String({
  ref: 'Email',
  format: 'email',
  description: 'The email address of the customer.',
})

export type Email = Static<typeof EmailSchema>

export const PhoneSchema = Type.String({
  ref: 'Phone',
  description:
    'The phone number of the customer in [E.164 format](https://en.wikipedia.org/wiki/E.164).',
})

export type Phone = Static<typeof PhoneSchema>

export const FullNameSchema = Type.String({
  ref: 'Full-Name',
  description: 'The full name of the customer.',
})

export type FullName = Static<typeof FullNameSchema>

export const DateOfBirthSchema = Type.String({
  ref: 'Date-Of-Birth',
  format: 'date',
  description: 'The birth date of the customer.',
})

export type DateOfBirth = Static<typeof DateOfBirthSchema>

export const OrderCustomerV2Schema = Type.Object(
  {
    id: CustomerIdSchema,
    email: Type.Optional(EmailSchema),
    phone: Type.Optional(PhoneSchema),
    full_name: Type.Optional(FullNameSchema),
    date_of_birth: Type.Optional(DateOfBirthSchema),
  },
  {
    ref: 'Order-Customer-v2',
    description:
      'A lightweight customer object embedded in an order.\n\nThis is a simplified representation intended for the order context. For the full customer object including all payment methods, use the [Retrieve a customer](https://developer.revolut.com/docs/api/merchant#retrieve-customer) endpoint.',
  },
)

export type OrderCustomerV2 = Static<typeof OrderCustomerV2Schema>

export const QuantitySchema = Type.Object(
  {
    value: Type.Number({ minimum: 0, description: 'The number of units of the line item.' }),
    unit: Type.Optional(
      Type.String({
        maxLength: 100,
        description: 'The measurement unit for the quantity, such as `cm`, or `kg`.',
      }),
    ),
  },
  {
    ref: 'Quantity',
    description:
      'Object representing the quantity details of a line item, including the amount and its associated unit of measurement.',
  },
)

export type Quantity = Static<typeof QuantitySchema>

export const DiscountSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 100,
      description: 'The specific name or label of the discount applied to the line item.',
    }),
    amount: Type.Integer({ minimum: 0, description: 'The monetary value of the discount. ' }),
  },
  {
    ref: 'Discount',
    description:
      'Details of a discount applied to the line item, including its name and monetary value.',
  },
)

export type Discount = Static<typeof DiscountSchema>

export const TaxSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 100,
      description: 'The specific name or designation of the tax applied to the line item.',
    }),
    amount: Type.Integer({
      minimum: 0,
      description: 'The monetary value of the tax in minor currency units (e.g., cents for EUR).',
    }),
  },
  {
    ref: 'Tax',
    description:
      'Details about a tax applied to the line item, including its name and the corresponding amount.',
  },
)

export type Tax = Static<typeof TaxSchema>

export const ImageUrlSchema = Type.String({
  ref: 'Image-Url',
  format: 'uri',
  pattern: '^https?:\\/{2}.+',
  maxLength: 2000,
  description:
    'URL to an image associated with the line item.\n\n:::warning\nRestrictions:\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be either `http` or `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::',
})

export type ImageUrl = Static<typeof ImageUrlSchema>

export const LineItemSchema = Type.Object(
  {
    name: Type.String({ maxLength: 250, description: 'Name of the line item.' }),
    type: Type.Union([Type.Literal('physical'), Type.Literal('service')], {
      description: 'Type of the line item.',
    }),
    quantity: QuantitySchema,
    unit_price_amount: Type.Integer({
      minimum: 0,
      description: 'The unit price of the line item.',
    }),
    total_amount: Type.Integer({
      description: 'The total amount to be paid for the line item, including taxes and discounts.',
    }),
    external_id: Type.Optional(
      Type.String({
        maxLength: 250,
        description: "Unique identifier of line item in the merchant's system.",
      }),
    ),
    discounts: Type.Optional(
      Type.Array(DiscountSchema, {
        maxItems: 50,
        description:
          'A list of discounts applied to the line item. Each discount should be subtracted from the total amount payable for the item.',
      }),
    ),
    taxes: Type.Optional(
      Type.Array(TaxSchema, {
        maxItems: 50,
        description:
          'A list of taxes applied to the line item. Each tax should be added to the total amount payable for the item.',
      }),
    ),
    image_urls: Type.Optional(
      Type.Array(ImageUrlSchema, {
        maxItems: 50,
        description:
          'A list of URLs pointing to images related to the line item. These images can provide visual details or representations of the item.',
      }),
    ),
    description: Type.Optional(
      Type.String({ maxLength: 1024, description: 'Description of the line item.' }),
    ),
    url: Type.Optional(
      Type.String({
        format: 'uri',
        pattern: '^https?:\\/{2}.+',
        maxLength: 2000,
        description:
          'An HTTP/HTTPS URL that links to more information about the line item, such as a product page or details.\n\n:::warning\nRestrictions:\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be either `http` or `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::',
      }),
    ),
  },
  {
    ref: 'Line-Item',
    description:
      'A single line item in an order, describing a product or service with its quantity and price details.',
  },
)

export type LineItem = Static<typeof LineItemSchema>

export const LineItemsSchema = Type.Array(LineItemSchema, {
  ref: 'Line-Items',
  maxItems: 250,
  description:
    'An array of line items included in the order. Each line item represents an individual product or service, along with its quantity, price, taxes, and discounts.\n\n:::note\nRequired for merchants collecting payment for one or multiple products/services in one transaction. Omitting this information may trigger additional scrutiny and risk mitigation actions by Revolut.\n:::',
})

export type LineItems = Static<typeof LineItemsSchema>

export const MerchantOrderUrlSchema = Type.String({
  ref: 'Merchant-Order-Url',
  format: 'uri',
  pattern: '^https?:\\/{2}.+',
  maxLength: 2000,
  description:
    "The URL of the order stored in the merchant's order management system.\n\nThis URL will be included in the order confirmation email for payments made via Revolut Pay. If specified, this URL will override the default link to the merchant's **Business website** configured in the Revolut Business account.\n\n:::warning\nRestrictions:\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be either `http` or `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::",
})

export type MerchantOrderUrl = Static<typeof MerchantOrderUrlSchema>

export const MerchantOrderDataSchema = Type.Object(
  {
    url: Type.Optional(MerchantOrderUrlSchema),
    reference: Type.Optional(MerchantOrderExternalReferenceSchema),
  },
  {
    ref: 'Merchant-Order-Data',
    description:
      "Object for providing additional information stored in the merchant's order management system. ",
  },
)

export type MerchantOrderData = Static<typeof MerchantOrderDataSchema>

export const LocationIdSchema = Type.String({
  ref: 'Location-Id',
  format: 'uuid',
  description:
    'Unique ID representing the location where merchants sells products.\n\n:::info\nFor more information, see: [Locations](https://developer.revolut.com/docs/api/merchant#tag-locations).\n:::        ',
})

export type LocationId = Static<typeof LocationIdSchema>

export const RedirectUrlSchema = Type.String({
  ref: 'Redirect-Url',
  format: 'uri',
  pattern: '^https?:\\/{2}.+',
  maxLength: 2000,
  description:
    'The URL your customer will be redirected to after completing a payment flow.\n\n- **Hosted Checkout Page** (`checkout_url`): This is the post-success URL - the customer is redirected only after a successful payment.\n- **Embedded Revolut Pay** (Revolut Checkout widget): This URL is used for all redirect outcomes - success, failure, and cancellation.\n\n:::warning [Restrictions]\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be either `http` or `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::\n\n:::note [Revolut Checkout]\n- Revolut Pay will not appear in the widget on mobile devices unless redirect targets are configured - either via this `redirect_url` parameter or the SDK-level `revolutPayOptions.mobileRedirectUrls` option.\n- If `redirect_url` is set on the order, it takes precedence over `revolutPayOptions.mobileRedirectUrls` and is used for all redirect outcomes (success, failure, cancel).\n:::\n\n:::info\nFor more information, see:\n- [Hosted Checkout Page: Custom redirection](https://developer.revolut.com/docs/guides/merchant/accept-payments/online-payments/hosted-checkout-page/api#1-create-an-order)\n- [Revolut Checkout: Configure mobile redirects](https://developer.revolut.com/docs/guides/merchant/accept-payments/online-payments/revolut-checkout/web#35-configure-revolut-pay-mobile-redirects)\n:::',
})

export type RedirectUrl = Static<typeof RedirectUrlSchema>

export const CancelAuthorisedAfterSchema = Type.String({
  ref: 'Cancel-Authorised-After',
  description:
    'Automatic cancellation period for uncaptured orders, specified in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. \n\nAfter this period, the authorised payment is automatically cancelled and the order is cancelled. Maximum: 7 days = `P7D`.\n\n:::note\nThe following limitations apply:\n  - Cannot be a negative value.\n  - Cannot be updated if the new value is less than or equal to the elapsed time since authorisation. \n\n    **Failing scenario:**\n      - Original value: 7 days\n      - Time since authorisation: 3 days\n      - Update value: 2 days\n      \n    In this scenario, an error is returned.\n    \n    **Successful scenario:**\n      - Original value: 7 days\n      - Time since authorisation: 3 days\n      - Update value: 4 days\n\n    In this scenario, the parameter can be updated.\n\n  - Cannot be updated if cancellation is ≤ 30 minutes away.\n\n    **Failing scenario:**\n      - Original value: 12 hours\n      - Time since authorisation: 11 hours 40 minutes\n                        \n    In this scenario, an error is returned.\n    \n    **Successful scenario:** \n      - Original value: 12 hours\n      - Time since authorisation: 11 hours 20 minutes\n\n    In this scenario, the parameter can be updated.\n:::',
})

export type CancelAuthorisedAfter = Static<typeof CancelAuthorisedAfterSchema>

export const StatementDescriptorSuffixSchema = Type.String({
  ref: 'Statement-Descriptor-Suffix',
  pattern: '^[^*\\n\\r\\\\]+$',
  minLength: 1,
  maxLength: 19,
  description:
    'You can set a dynamic statement descriptor for your orders by providing a custom suffix. \n\nA statement descriptor is the text shown on cardholders\' bank or card statements, helping them recognise a transaction or merchant. This field can be used to send extra information with the statement descriptor for card transactions.\n\nThe complete descriptor is built using the following format: `{base}*{suffix}`, where:\n  \n  - **`{base}`** is the existing descriptor configured in the Revolut Business dashboard (**Settings > Business account > Merchant profile > Statement descriptor**).  \n  - **`{suffix}`** is defined by the `statement_descriptor_suffix` field.\n\n:::note\n- If the combined descriptor\'s length (base + suffix) exceeds the character limits of card scheme providers, the final value will be truncated. For example if the limit is 22 characters, the base descriptor is `"base"` and the suffix is `"testdescriptorsuffix"`, the final descriptor becomes `"base*testdescriptorsuf"`.\n- The final statement descriptor shown on a cardholder\'s statement may vary by issuing bank, as some banks apply their own custom formatting or truncation rules.\n:::',
})

export type StatementDescriptorSuffix = Static<typeof StatementDescriptorSuffixSchema>

export const OrderSimplifiedV2Schema = Type.Object(
  {
    id: OrderIdSchema,
    token: Type.Optional(OrderTokenSchema),
    type: OrderTypeV2Schema,
    state: OrderStateSchema,
    created_at: Type.String({
      format: 'date-time',
      description: 'The date and time the order was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date and time the order was last updated.',
    }),
    amount: OrderAmountV2Schema,
    currency: CurrencySchema,
    outstanding_amount: OutstandingAmountSchema,
    capture_mode: CaptureModeV2Schema,
    enforce_challenge: EnforceChallengeV2Schema,
    authorisation_type: Type.Optional(AuthorisationTypeSchema),
    description: Type.Optional(OrderDescriptionSchema),
    metadata: Type.Optional(MetadataSchema),
    related_order_id: Type.Optional(RelatedOrderIdSchema),
    subscription_data: Type.Optional(SubscriptionDataSchema),
    customer: Type.Optional(OrderCustomerV2Schema),
    line_items: Type.Optional(LineItemsSchema),
    merchant_order_data: Type.Optional(MerchantOrderDataSchema),
    location_id: Type.Optional(LocationIdSchema),
    redirect_url: Type.Optional(RedirectUrlSchema),
    cancel_authorised_after: Type.Optional(CancelAuthorisedAfterSchema),
    statement_descriptor_suffix: Type.Optional(StatementDescriptorSuffixSchema),
  },
  {
    ref: 'Order-Simplified-v2',
    description:
      'A simplified order object returned in list responses.\n\nTo get the full details of an order, use the [Retrieve an order](https://developer.revolut.com/docs/api/merchant#retrieve-order) endpoint.',
  },
)

export type OrderSimplifiedV2 = Static<typeof OrderSimplifiedV2Schema>

export const OrdersV2Schema = Type.Object(
  { orders: Type.Array(OrderSimplifiedV2Schema, { description: 'List of orders.' }) },
  { ref: 'Orders-v2', description: 'A paginated list of orders.' },
)

export type OrdersV2 = Static<typeof OrdersV2Schema>

export const ErrorV2Schema = Type.Object(
  {
    code: Type.Union([Type.String(), Type.Integer()], {
      description:
        'An identifier for the error. This can be either a string (e.g., `"validation"`, `"bad_state"`) or an integer (e.g., `1005`, `2054`). Share this code with Revolut support for troubleshooting.',
    }),
    message: Type.Optional(
      Type.String({
        description: 'Human-readable text describing what went wrong. Not always present.',
      }),
    ),
    timestamp: Type.Integer({
      description:
        'The [UNIX timestamp](https://www.unixtimestamp.com/) (in milliseconds) of when the error occurred.',
    }),
    errorId: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'A unique identifier for the error instance. Share this ID with Revolut support for troubleshooting. Not always present.',
      }),
    ),
  },
  { ref: 'Error-v2', description: 'An error response returned by the API.' },
)

export type ErrorV2 = Static<typeof ErrorV2Schema>

export const SettlementCurrencySchema = Type.String({
  ref: 'Settlement-Currency',
  description:
    "[ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case. \n\nIf `settlement_currency` is different from the value of `currency`, the money will be exchanged when the amount is settled to your merchant account. In case of a refund or chargeback, the money will be exchanged to the order's initial `currency`.\n\nIf `settlement_currency` is not specified, this value is taken from `currency`.\n\n:::info\nFor more information about the supported currencies, see: [Help Center](https://help.revolut.com/business/help/merchant-accounts/payments/in-which-currencies-can-i-accept-payments/).\n:::",
})

export type SettlementCurrency = Static<typeof SettlementCurrencySchema>

export const CustomerV2Schema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          "Permanent ID of a customer used to retrieve, update, delete a customer. This ID can also be used to link customer to an order.\n\n:::note\nIf you provide the customer's ID during order creation, no other customer data is required, they will be parsed automatically from the referenced customer object.\n:::",
      }),
    ),
    full_name: Type.Optional(FullNameSchema),
    phone: Type.Optional(PhoneSchema),
    email: Type.Optional(EmailSchema),
    date_of_birth: Type.Optional(DateOfBirthSchema),
  },
  {
    ref: 'Customer-v2',
    description:
      "Object containing information about a customer.\n\nIf you have it, we strongly advise providing at least either `id`, `phone`, or `email`.\n\nUsing the [Customers operations](https://developer.revolut.com/docs/api/merchant#tag-customers), you can manage customer instances.\n\nThe following behaviours apply to different use cases:\n\n  | Use case | API behavior |\n  | -------- | ------------ |\n  | Existing customer | If `id` was provided, we ignore other customer details and associate the customer with the order.<br/><br/>If either `email`, `phone`, or `full_name` was provided (without an existing customer's `id`), we always create a new customer, irrespective of another, existing customer object having the same details. |\n  | New customer | If either `email`, `phone`, or `full_name` was provided, we create a new customer, irrespective of another customer object having the same details. <br/><br/>If `id` of a non-existent customer was provided, we return a `404` error, irrespective of other details provided. |\n\n:::info\nTo avoid unintentional duplication of customer records, search for an existing customer by email or phone using the [List customers](https://developer.revolut.com/docs/api/merchant#retrieve-customer-list) endpoint first, then provide `customer.id` in the order.\n:::",
  },
)

export type CustomerV2 = Static<typeof CustomerV2Schema>

export const AddressV3Schema = Type.Object(
  {
    street_line_1: Type.String({ maxLength: 100, description: 'Primary address line.' }),
    street_line_2: Type.Optional(
      Type.String({
        maxLength: 100,
        description: 'Secondary address line, such as floor and apartment number.',
      }),
    ),
    region: Type.Optional(
      Type.String({ maxLength: 100, description: 'State or province of the address.' }),
    ),
    city: Type.String({ maxLength: 100, description: 'City of the address.' }),
    country_code: Type.String({
      pattern: '^[A-Z]{2}$',
      minLength: 2,
      maxLength: 2,
      description: 'ISO 2-letter country code.',
    }),
    postcode: Type.String({ maxLength: 100, description: 'Postal code of the address.' }),
  },
  { ref: 'Address-v3', description: 'Details of a physical address.' },
)

export type AddressV3 = Static<typeof AddressV3Schema>

export const ContactSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ maxLength: 250, description: 'Full name of the contact person.' }),
    ),
    email: Type.Optional(
      Type.String({ format: 'email', description: 'Email address of the contact person.' }),
    ),
    phone: Type.Optional(Type.String({ description: 'Phone number of the contact person.' })),
  },
  {
    ref: 'Contact',
    description:
      'Contact details for someone responsible for the shipment.\n\n:::warning\nAt least `email` or `phone` is required.\n:::',
  },
)

export type Contact = Static<typeof ContactSchema>

export const ShipmentSchema = Type.Object(
  {
    shipping_company_name: Type.String({
      maxLength: 250,
      description: 'Name of the company handling the shipment.',
    }),
    tracking_number: Type.String({
      maxLength: 500,
      description: 'Unique tracking number for the shipment.',
    }),
    estimated_delivery_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "Estimated delivery date and time for the shipment. \nThe time should also include the customer's timezone.",
      }),
    ),
    tracking_url: Type.Optional(
      Type.String({
        format: 'uri',
        pattern: '^https?:\\/{2}.+',
        maxLength: 2000,
        description:
          'An HTTP/HTTPS URL where the shipment can be tracked.\n\n:::warning\nRestrictions:\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be either `http` or `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::',
      }),
    ),
  },
  { ref: 'Shipment', description: 'Details of an individual shipment.' },
)

export type Shipment = Static<typeof ShipmentSchema>

export const ShipmentsSchema = Type.Array(ShipmentSchema, {
  ref: 'Shipments',
  maxItems: 50,
  description: 'List of individual shipment details.',
})

export type Shipments = Static<typeof ShipmentsSchema>

export const ShippingSchema = Type.Object(
  {
    address: Type.Optional(AddressV3Schema),
    contact: Type.Optional(ContactSchema),
    shipments: Type.Optional(ShipmentsSchema),
  },
  {
    ref: 'Shipping',
    description:
      'Details about the shipping related to the order, including address, contact information, and individual shipments.\n\n:::note\nRequired for merchants shipping physical goods. Omitting this information may trigger additional scrutiny and risk mitigation actions by Revolut.\n:::',
  },
)

export type Shipping = Static<typeof ShippingSchema>

export const ExpirePendingAfterSchema = Type.String({
  ref: 'Expire-Pending-After',
  description:
    'Automatic expiration period for pending orders, specified in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n\nOrders in `pending` state will be automatically failed if they stay unpaid for longer than the period specified.\n\nWhen the order expires, it transitions to the `failed` state and an `ORDER_FAILED` webhook event is triggered.\n\n:::note\n- This field can only be set during order creation and cannot be updated afterward.\n- Must be between `PT1M` (1 minute) and `PT720H` (30 days).\n- Cannot be a negative value.\n:::',
  examples: ['PT15M'],
})

export type ExpirePendingAfter = Static<typeof ExpirePendingAfterSchema>

export const IndustryDataTypeSchema = Type.Union(
  [
    Type.Literal('airline'),
    Type.Literal('car_rental'),
    Type.Literal('crypto'),
    Type.Literal('event'),
    Type.Literal('lodging'),
    Type.Literal('marketplace'),
  ],
  {
    ref: 'Industry-Data-Type',
    description:
      "Type of the industry-specific data object, determining what additional data is expected.\n\nAvailable types:\n\n  | Object type   | Description |\n  | ------------- | ----------- |\n  | `airline`     | Object containing information about a specific airline ticket purchase. |\n  | `car_rental`  | Object containing information about a car rental booking associated with the order. |\n  | `crypto`      | Object containing information about crypto transactions associated with the order. |\n  | `marketplace` | This object is required by Mastercard and Visa for merchants operating as marketplaces under the **Merchant Category Code (MCC):** `5262`. The marketplace object ensures compliance with the card schemes' regulations by providing detailed information about the subseller involved in the transaction. |\n  | `event` | Object containing information about event ticket bookings associated with the order. |\n  | `lodging` | Object containing information about lodging bookings associated with the order. |",
  },
)

export type IndustryDataType = Static<typeof IndustryDataTypeSchema>

export const BookingIdSchema = Type.String({
  ref: 'Booking-Id',
  description:
    "A unique identifier provided by the merchant associated with the order. \n\nThis `booking_id` is used to reference and correlate booking information with the Merchant API and the merchant's internal system.",
})

export type BookingId = Static<typeof BookingIdSchema>

export const RefundabilitySchema = Type.Union(
  [
    Type.Literal('refundable'),
    Type.Literal('non_refundable'),
    Type.Literal('partially_refundable'),
  ],
  {
    ref: 'Refundability',
    description:
      'Parameter indicating whether the booking is refundable, partially refundable, or not refundable.',
  },
)

export type Refundability = Static<typeof RefundabilitySchema>

export const PassengerSchema = Type.Object(
  {
    first_name: Type.String({ description: "Passenger's first name." }),
    last_name: Type.String({ description: "Passenger's last name." }),
  },
  {
    ref: 'Passenger',
    description: "A passenger's first and last name, used in travel-related order data.",
  },
)

export type Passenger = Static<typeof PassengerSchema>

export const PassengersSchema = Type.Array(PassengerSchema, {
  ref: 'Passengers',
  description: 'Array containing information of passengers associated with the booking.',
})

export type Passengers = Static<typeof PassengersSchema>

export const JourneyLegSchema = Type.Object(
  {
    sequence: Type.Integer({
      description:
        'Sequence of the journey legs. Increment by 1 for each flight included in the ticket.\n\nFor example: For a `FRA > LHR > DUB > LHR > FRA` journey the sequence will be assigned as:\n  - `FRA > LHR`: 1\n  - `LHR > DUB`: 2\n  - `DUB > LHR`: 3\n  - `LHR > FRA`: 4',
    }),
    departure_airport_code: Type.String({
      description:
        'The [IATA](https://www.iata.org/en/services/codes) 3-letter airport code for the departure airport.',
    }),
    arrival_airport_code: Type.String({
      description:
        'The [IATA](https://www.iata.org/en/services/codes) 3-letter airport code for the arrival airport.',
    }),
    flight_number: Type.Optional(
      Type.String({ description: 'The flight identifier, without airline code.' }),
    ),
    fare_base_code: Type.Optional(
      Type.String({ description: 'The fare base code for the given journey leg.' }),
    ),
    travel_date: Type.String({
      format: 'date-time',
      description: 'The UTC date and time of the flight departure for the given journey leg.',
    }),
    airline_name: Type.String({
      description: 'The name of the airline associated with the journey leg.',
    }),
    airline_code: Type.String({
      description:
        'The IATA 2-letter accounting code identifying the airline associated with the journey leg.',
    }),
    pnr: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9]*$',
        maxLength: 20,
        description:
          'The Passenger Name Record (PNR) for the journey leg issued by the airline. \n\nPNR is a unique identifier for the booking, acting as a digital certificate allowing passengers to retrieve or manage their booking details.\n\n:::warning\nThis is a required field for OTAs.\n:::',
      }),
    ),
  },
  {
    ref: 'Journey-Leg',
    description:
      'A single leg of a journey, including departure and arrival airports, flight details, and airline information.',
  },
)

export type JourneyLeg = Static<typeof JourneyLegSchema>

export const JourneyLegsSchema = Type.Array(JourneyLegSchema, {
  ref: 'Journey-Legs',
  description:
    'Array containing information of journey legs associated with the booking.\n\n:::note\nThis field is required for activating **Revolut Flight Alerts** functionalities within the Revolut app. \n\nThis information is used to compile a tracking widget that provides real-time updates on flight status and sends notifications, such as a check-in reminders, boarding alerts, and notifications for cancellations or delays. \n\nTo enable the widget the following fields are required on order creation or update, before capturing the order:\n\n  ```\n  sequence,\n  departure_airport_code,\n  arrival_airport_code,\n  flight_number,\n  travel_date,\n  airline_name,\n  airline_code,\n  ```\n:::',
})

export type JourneyLegs = Static<typeof JourneyLegsSchema>

export const AirlineDataSchema = Type.Object(
  {
    type: IndustryDataTypeSchema,
    booking_id: BookingIdSchema,
    fulfillment_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The UTC date and time of the final journey leg.\n\n:::warning\nThe following limitations apply:\n  - When creating or updating an order, `fulfillment_date` cannot be set to a date in the past.\n  - When updating an order, if the current `fulfillment_date` value is already in the past, it cannot be modified. The date must remain as is to maintain data integrity for completed transactions.\n:::',
      }),
    ),
    tickets_purchase: Type.Optional(
      Type.Boolean({
        description:
          'Flag indicating whether the order includes actual ticket purchases. Set to `true` if the order contains ticket purchases, and `false` if it does not (e.g., it **only** contains seat reservations, or baggage upgrades). \n\n:::note\nThis field is required for activating **Revolut Flight Alerts** functionalities within the Revolut app.\n\nProvide the info on order creation or update, before capturing the order.\n:::',
      }),
    ),
    ticket_type: Type.Optional(
      Type.Union([Type.Literal('fixed'), Type.Literal('flexible')], {
        description:
          'The type of the ticket.\n\n| Parameter value | Description |\n| --------------- | ----------- |\n| `fixed`         | Non-modifiable once confirmed. |\n| `flexible`      | Allows modifications or cancellations under specified conditions. |',
      }),
    ),
    crs_code: Type.Optional(
      Type.String({
        maxLength: 4,
        description:
          'The code of the Computer Reservation System (CRS) used to make the booking and purchase the ticket.',
      }),
    ),
    ticket_change_indicator: Type.Optional(
      Type.Union([Type.Literal('new'), Type.Literal('modification')], {
        description:
          'Parameter indicating whether this order is related to a new ticket reservation or a modification of an existing one.',
      }),
    ),
    refundability: Type.Optional(RefundabilitySchema),
    passengers: Type.Optional(PassengersSchema),
    journey_legs: Type.Optional(JourneyLegsSchema),
    booking_url: Type.Optional(
      Type.String({
        format: 'uri',
        pattern: '^https?:\\/{2}.+',
        maxLength: 2000,
        description:
          'URL to the online portal for managing the airline booking, which includes check-in functionality. This URL may be a personalised, pre-populated check-in link specific to the user or a generic link, and it is essential for enabling direct access to booking details within the Revolut app.\n\n:::note\nThis field is required for activating **Revolut Flight Alerts** functionalities within the Revolut app. \n\nProvide the info on order creation or update, before capturing the order.\n:::\n\n:::warning\nRestrictions:\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be either `http` or `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::',
      }),
    ),
  },
  {
    ref: 'Airline-Data',
    description:
      'Object containing additional information about an airline booking associated with the order. \n\nUse this object to provide required data to enable **Revolut Flight Alerts**. This feature allows users to receive real-time flight updates such as check-in reminders, boarding alerts, and notifications for cancellations or delays in the Revolut app.\n\nTo enable **Revolut Flight Alerts** functionalities in the Revolut app, the following fields are **required** on order creation or update, before capturing the order:\n  ```\n  tickets_purchase,\n  journey_legs,\n  booking_url\n  ```\n\n:::note\nThese are the specific data field requirements for merchants who must provide airline data. Note that these requirements can be extended on a case by case basis as decided by Revolut.\n\n| Required for airline/charter merchants | Required for OTA merchants |\n| -------------------------------------- | -------------------------- |\n| <ul><li>`booking_id`</li><li>`fulfillment_date`</li><li>`passengers[].first_name`</li><li>`passengers[].last_name`</li><li>`journey_legs[].pnr`</li><li>`journey_legs[].sequence`</li><li>`journey_legs[].flight_number`</li><li>`journey_legs[].travel_date`</li><li>`journey_legs[].airline_code`</li><li>`journey_legs[].departure_airport_code`</li><li>`journey_legs[].arrival_airport_code`</li></ul> | <ul><li>`booking_id`</li><li>`fulfillment_date`</li><li>`passengers[].first_name`</li><li>`passengers[].last_name`</li><li>`journey_legs[].pnr`</li><li>`journey_legs[].arrival_airport_code`</li></ul> |\n:::',
  },
)

export type AirlineData = Static<typeof AirlineDataSchema>

export const CryptoTransactionSchema = Type.Object(
  {
    id: Type.String({
      maxLength: 255,
      description: 'The public transaction hash of the crypto transaction.',
    }),
    status: Type.Union(
      [
        Type.Literal('pending'),
        Type.Literal('failed'),
        Type.Literal('cancelled'),
        Type.Literal('completed'),
      ],
      { description: 'The status of the crypto transaction.' },
    ),
    recipient_wallet_id: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          'The wallet ID of the recipient.\n\n:::note\nAt least one of the parameters: `recipient_user_id` or `recipient_wallet_id` is required.\n::: ',
      }),
    ),
    recipient_user_id: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          'The user ID of the recipient.\n\n:::note\nAt least one of the parameters: `recipient_user_id` or `recipient_wallet_id` is required.\n:::              ',
      }),
    ),
    recipient: Type.Unknown(),
  },
  {
    ref: 'Crypto-Transaction',
    description:
      'Details of a crypto transaction, including the transaction hash, status, and recipient information.',
  },
)

export type CryptoTransaction = Static<typeof CryptoTransactionSchema>

export const CryptoTransactionsSchema = Type.Object(
  {
    type: IndustryDataTypeSchema,
    transactions: Type.Array(CryptoTransactionSchema, {
      minItems: 1,
      description: 'Array of crypto transaction data associated with the order.',
    }),
    subseller_mcc: Type.Optional(
      Type.String({
        pattern: '^\\d{4}$',
        minLength: 4,
        maxLength: 4,
        description:
          "A string representing the four-digit [Merchant Category Code (MCC)](https://en.wikipedia.org/wiki/Merchant_category_code) of the subseller. \n\nThis code should be provided when a customer completes a payment on a subseller's website rather than directly on the merchant's website, providing insight into the type of business conducted by the subseller.",
      }),
    ),
    subseller_url: Type.Optional(
      Type.String({
        format: 'uri',
        pattern: '^https?:\\/{2}.+',
        maxLength: 2000,
        description:
          "The URL of the subseller's website.\n\nThis parameter should be provided when a customer completes a payment on a subseller's website rather than directly on the merchant's website, providing additional insight into the type of business conducted by the subseller.\n\n:::warning\nRestrictions: \n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be either `http` or `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::",
      }),
    ),
  },
  {
    ref: 'Crypto-Transactions',
    description:
      'Object containing information about crypto transactions associated with the order.\n\n:::note\nThese are the specific data field requirements for merchants offering crypto services. Note that these requirements can be extended on a case by case basis as decided by Revolut.\n\n```\ntransactions[].id\ntransactions[].status\ntransactions[].recipient_wallet_id\nsubseller_mcc\nsubseller_url\ncustomer.full_name\ncustomer.date_of_birth\n```\n:::',
  },
)

export type CryptoTransactions = Static<typeof CryptoTransactionsSchema>

export const AddressV4Schema = Type.Object(
  {
    street_line_1: Type.String({ maxLength: 100, description: 'Primary address line.' }),
    street_line_2: Type.Optional(
      Type.String({
        maxLength: 100,
        description: 'Secondary address line, such as floor and apartment number.',
      }),
    ),
    region: Type.Optional(
      Type.String({ maxLength: 100, description: 'State or province of the address.' }),
    ),
    city: Type.String({ maxLength: 100, description: 'City of the address.' }),
    country_code: Type.String({
      pattern: '^[A-Z]{2}$',
      minLength: 2,
      maxLength: 2,
      description: 'ISO 2-letter country code.',
    }),
    country_subdivision_code: Type.Optional(
      Type.String({
        pattern: '^[A-Z]{2}-[A-Z0-9]{1,3}$',
        minLength: 5,
        maxLength: 6,
        description:
          'The subdivision code represents the state, province, or region within the country, following the [ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2) standard. This code uniquely identifies subdivisions within a country. \n\nFor example, for London in the United Kingdom, use `GB-LND`.\n\n:::warning\nRequired when the `country_code` is a country with [ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2) subdivisions. For countries without subdivisions, omit this parameter. The two-letter prefix must match the `country_code`. Empty values are not accepted.\n:::',
      }),
    ),
    postcode: Type.String({ maxLength: 100, description: 'Postal code of the address.' }),
  },
  { ref: 'Address-v4', description: 'Details of a physical address.' },
)

export type AddressV4 = Static<typeof AddressV4Schema>

export const SubsellerSchema = Type.Object(
  {
    id: Type.String({
      minLength: 1,
      maxLength: 15,
      description: "The ID of the subseller in the marketplace's internal system.",
    }),
    name: Type.String({
      minLength: 1,
      maxLength: 50,
      description: 'The business or legal name of the subseller.',
    }),
    website: Type.String({
      format: 'uri',
      pattern: '^https?:\\/{2}.+',
      maxLength: 255,
      description:
        'The URL of the website of the subseller.\n\n:::warning\nRestrictions:\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be either `http` or `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `255`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::',
    }),
    phone: Type.String({ description: 'The phone number of the subseller.' }),
    address: AddressV4Schema,
  },
  { ref: 'Subseller', description: 'Information about the subseller related to this order.' },
)

export type Subseller = Static<typeof SubsellerSchema>

export const MarketplaceSchema = Type.Object(
  { type: IndustryDataTypeSchema, subseller: SubsellerSchema },
  {
    ref: 'Marketplace',
    description:
      "This object is required by Mastercard and Visa for merchants operating as marketplaces under the Merchant Category Code (MCC) `5262`. The marketplace object ensures compliance with the card schemes' regulations by providing detailed information about the subseller involved in the transaction.\n\n:::note\nThese are the specific data field requirements for merchants who must provide marketplace data.\n\n```\nsubseller.id\nsubseller.name\nsubseller.website\nsubseller.phone\nsubseller.address\n```\n:::",
  },
)

export type Marketplace = Static<typeof MarketplaceSchema>

export const SupplierPaymentDateSchema = Type.String({
  ref: 'Supplier-Payment-Date',
  format: 'date-time',
  description:
    '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time when the funds are released to merchants.',
})

export type SupplierPaymentDate = Static<typeof SupplierPaymentDateSchema>

export const TicketSchema = Type.Object(
  {
    id: Type.String({
      description: 'A unique identifier provided by the merchant associated with the ticket.',
    }),
    transferable: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the ticket is transferable to another buyer.',
      }),
    ),
    refundability: Type.Optional(RefundabilitySchema),
  },
  {
    ref: 'Ticket',
    description: 'Object containing information about a ticket associated with the booking.',
  },
)

export type Ticket = Static<typeof TicketSchema>

export const EventSchema = Type.Object(
  {
    start_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time when the event starts.',
      }),
    ),
    end_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time when the event ends.',
      }),
    ),
    supplier: Type.Optional(
      Type.String({ description: 'Legal name of the ticket vendor/event organiser.' }),
    ),
    supplier_payment_date: Type.Optional(SupplierPaymentDateSchema),
    name: Type.Optional(Type.String({ description: 'The name of the event.' })),
    location: Type.Optional(AddressV3Schema),
    category: Type.Optional(
      Type.Union(
        [
          Type.Literal('concert'),
          Type.Literal('conference'),
          Type.Literal('convention'),
          Type.Literal('exhibition'),
          Type.Literal('festival'),
          Type.Literal('party'),
          Type.Literal('performance'),
          Type.Literal('other'),
        ],
        { description: 'The type of the event.' },
      ),
    ),
    market: Type.Optional(
      Type.Union([Type.Literal('primary'), Type.Literal('secondary')], {
        description:
          'Indicates the relationship between the ticket vendor and the event organiser. \n\n| Parameter value | Description |\n| --------------- | ----------- |\n| `primary`       | The merchant is the organiser and primary distributor of the tickets. |\n| `secondary`     | The merchant is a reseller, only distributing the tickets. |',
      }),
    ),
    tickets: Type.Optional(
      Type.Array(TicketSchema, { description: 'A list of tickets associated with the booking.' }),
    ),
  },
  { ref: 'Event', description: 'Object containing booking information about a specific event. ' },
)

export type Event = Static<typeof EventSchema>

export const EventsSchema = Type.Object(
  {
    type: IndustryDataTypeSchema,
    booking_id: BookingIdSchema,
    events: Type.Optional(
      Type.Array(EventSchema, { description: 'A list of events associated with the booking.' }),
    ),
  },
  {
    ref: 'Events',
    description:
      'Object containing booking information for a list of event tickets associated with the order.\n\n:::note\nThese are the specific data field requirements for merchants who must provide event data. Note that these requirements can be extended on a case by case basis as decided by Revolut.\n\n```\nbooking_id\nevents[].start_date\nevents[].end_date\nevents[].supplier\nevents[].tickets[].id\n```\n:::',
  },
)

export type Events = Static<typeof EventsSchema>

export const GuestSchema = Type.Object(
  {
    first_name: Type.String({ description: "Guest's first name." }),
    last_name: Type.String({ description: "Guest's last name." }),
  },
  {
    ref: 'Guest',
    description: "A guest's first and last name, used in travel-related order data.",
  },
)

export type Guest = Static<typeof GuestSchema>

export const GuestsSchema = Type.Array(GuestSchema, {
  ref: 'Guests',
  description: 'List of guests associated with the booking.',
})

export type Guests = Static<typeof GuestsSchema>

export const LodgingSchema = Type.Object(
  {
    type: IndustryDataTypeSchema,
    booking_id: BookingIdSchema,
    check_in_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time of the check-in.',
      }),
    ),
    check_out_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time of the check-out.',
      }),
    ),
    supplier_payment_date: Type.Optional(SupplierPaymentDateSchema),
    category: Type.Optional(
      Type.Union(
        [
          Type.Literal('bed_and_breakfast'),
          Type.Literal('hostel'),
          Type.Literal('hotel'),
          Type.Literal('short_term_rental'),
          Type.Literal('other'),
        ],
        { description: 'The type of the accommodation associated with the booking.' },
      ),
    ),
    booking_type: Type.Optional(
      Type.Union([Type.Literal('fixed'), Type.Literal('flexible')], {
        description:
          'Indicates whether the booking terms are fixed or flexible.\n\n| Parameter value | Description |\n| --------------- | ----------- |\n| `fixed`         | Non-modifiable once confirmed. |\n| `flexible`      | Allows modifications or cancellations under specified conditions. |',
      }),
    ),
    refundability: Type.Optional(RefundabilitySchema),
    location: Type.Optional(
      Type.Object(
        {
          street_line_1: Type.String({ maxLength: 100, description: 'Primary address line.' }),
          street_line_2: Type.Optional(
            Type.String({
              maxLength: 100,
              description: 'Secondary address line, such as floor and apartment number.',
            }),
          ),
          region: Type.Optional(
            Type.String({ maxLength: 100, description: 'State or province of the address.' }),
          ),
          city: Type.String({ maxLength: 100, description: 'City of the address.' }),
          country_code: Type.String({
            pattern: '^[A-Z]{2}$',
            minLength: 2,
            maxLength: 2,
            description: 'ISO 2-letter country code.',
          }),
          postcode: Type.String({ maxLength: 100, description: 'Postal code of the address.' }),
        },
        { description: 'Address of the accommodation.' },
      ),
    ),
    guests: Type.Optional(GuestsSchema),
  },
  {
    ref: 'Lodging',
    description:
      'Object containing details of a lodging booking.\n\n:::note\nThese are the specific data field requirements for merchants who must provide lodging data. Note that these requirements can be extended on a case by case basis as decided by Revolut.\n\n```\nbooking_id\ncheck_in_date\ncheck_out_date\nsupplier_payment_date\n```\n:::',
  },
)

export type Lodging = Static<typeof LodgingSchema>

export const IndustryDataSchema = Type.Union(
  [
    Type.Intersect([AirlineDataSchema, Type.Object({ type: Type.Literal('airline') })]),
    Type.Intersect([CryptoTransactionsSchema, Type.Object({ type: Type.Literal('crypto') })]),
    Type.Intersect([MarketplaceSchema, Type.Object({ type: Type.Literal('marketplace') })]),
    Type.Intersect([EventsSchema, Type.Object({ type: Type.Literal('event') })]),
    Type.Intersect([LodgingSchema, Type.Object({ type: Type.Literal('lodging') })]),
  ],
  {
    ref: 'Industry-Data',
    description:
      'Object containing industry-specific information associated with the order.\n\n:::note\nIn the following cases, industry-specific info is required. Omitting this information may trigger additional scrutiny and risk mitigation actions by the Revolut risk team.\n\n  | Transaction type | Required for | \n  | ---------------- | ----------- |\n  | `airline`        | Airlines and Online Travel Agencies (OTAs). |\n  | `crypto`         | Crypto merchants. |\n  | `marketplace`    | Marketplace merchants. |\n  | `event`          | Event ticket sellers. |\n  | `lodging`        | Lodging providers and OTAs. |\n:::',
  },
)

export type IndustryData = Static<typeof IndustryDataSchema>

export const UpcomingPaymentSchema = Type.Object(
  {
    date: Type.String({
      format: 'date-time',
      description:
        'The date and time in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601) when the upcoming payment is scheduled to be executed.',
    }),
    payment_method_id: Type.String({
      description:
        "The unique ID of the customer's payment method used to complete the scheduled payment.\n\n:::info\nFor more information about operations related to customer's payment methods, see:\n  - [Retrieve payment method list of a customer](https://developer.revolut.com/docs/api/merchant#retrieve-payment-method-list)\n  - [Retrieve a customer's payment method](https://developer.revolut.com/docs/api/merchant#retrieve-payment-method)\n  - [Update a customer's payment method](https://developer.revolut.com/docs/api/merchant#update-payment-method)\n  - [Delete a customer's payment method](https://developer.revolut.com/docs/api/merchant#delete-payment-method)\n:::",
    }),
  },
  {
    ref: 'Upcoming-Payment',
    description: 'Object containing information about upcoming payments associated with the order.',
  },
)

export type UpcomingPayment = Static<typeof UpcomingPaymentSchema>

export const OrderCreationV4Schema = Type.Object(
  {
    amount: OrderAmountV2Schema,
    currency: CurrencySchema,
    settlement_currency: Type.Optional(SettlementCurrencySchema),
    description: Type.Optional(OrderDescriptionSchema),
    customer: Type.Optional(CustomerV2Schema),
    enforce_challenge: Type.Optional(EnforceChallengeV2Schema),
    line_items: Type.Optional(LineItemsSchema),
    shipping: Type.Optional(ShippingSchema),
    capture_mode: Type.Optional(CaptureModeV2Schema),
    authorisation_type: Type.Optional(AuthorisationTypeSchema),
    cancel_authorised_after: Type.Optional(CancelAuthorisedAfterSchema),
    expire_pending_after: Type.Optional(ExpirePendingAfterSchema),
    location_id: Type.Optional(LocationIdSchema),
    metadata: Type.Optional(MetadataSchema),
    industry_data: Type.Optional(IndustryDataSchema),
    merchant_order_data: Type.Optional(MerchantOrderDataSchema),
    upcoming_payment_data: Type.Optional(UpcomingPaymentSchema),
    redirect_url: Type.Optional(RedirectUrlSchema),
    statement_descriptor_suffix: Type.Optional(StatementDescriptorSuffixSchema),
  },
  {
    ref: 'Order-Creation-v4',
    description:
      'Object schema containing information about order creation body request parameters.',
  },
)

export type OrderCreationV4 = Static<typeof OrderCreationV4Schema>

export const RefundedAmountSchema = Type.Integer({
  ref: 'Refunded-Amount',
  description:
    'The amount that was refunded from the order (in minor currency units). For example, `7034` represents €70.34. \n\nThis applies to orders that have been refunded (i.e., orders of type `payment` that have a related `refund` order).',
})

export type RefundedAmount = Static<typeof RefundedAmountSchema>

export const PaymentIdSchema = Type.String({
  ref: 'Payment-Id',
  format: 'uuid',
  description: 'The ID of the payment.',
})

export type PaymentId = Static<typeof PaymentIdSchema>

export const PaymentStateV2Schema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('authentication_challenge'),
    Type.Literal('authentication_verified'),
    Type.Literal('authorisation_started'),
    Type.Literal('authorisation_passed'),
    Type.Literal('authorised'),
    Type.Literal('capture_started'),
    Type.Literal('captured'),
    Type.Literal('refund_validated'),
    Type.Literal('refund_started'),
    Type.Literal('cancellation_started'),
    Type.Literal('declining'),
    Type.Literal('completing'),
    Type.Literal('cancelling'),
    Type.Literal('failing'),
    Type.Literal('completed'),
    Type.Literal('declined'),
    Type.Literal('soft_declined'),
    Type.Literal('cancelled'),
    Type.Literal('failed'),
  ],
  { ref: 'Payment-State-v2', description: 'The status of the payment.' },
)

export type PaymentStateV2 = Static<typeof PaymentStateV2Schema>

export const DeclineReasonV2Schema = Type.Union(
  [
    Type.Literal('3ds_challenge_abandoned'),
    Type.Literal('3ds_challenge_failed'),
    Type.Literal('3ds_challenge_failed_manually'),
    Type.Literal('authentication_required'),
    Type.Literal('card_not_enrolled_to_three_ds'),
    Type.Literal('cardholder_name_missing'),
    Type.Literal('currency_not_supported'),
    Type.Literal('customer_challenge_abandoned'),
    Type.Literal('customer_challenge_failed'),
    Type.Literal('customer_date_of_birth_mismatch'),
    Type.Literal('customer_name_mismatch'),
    Type.Literal('customer_verification_failed'),
    Type.Literal('customer_wallet_limits_exceeded'),
    Type.Literal('do_not_honour'),
    Type.Literal('expired_card'),
    Type.Literal('high_risk'),
    Type.Literal('insufficient_funds'),
    Type.Literal('insufficient_refundable_amount'),
    Type.Literal('invalid_account'),
    Type.Literal('invalid_address'),
    Type.Literal('invalid_amount'),
    Type.Literal('invalid_card'),
    Type.Literal('invalid_country'),
    Type.Literal('invalid_cvv'),
    Type.Literal('invalid_email'),
    Type.Literal('invalid_expiry'),
    Type.Literal('invalid_merchant'),
    Type.Literal('invalid_phone'),
    Type.Literal('invalid_pin'),
    Type.Literal('invalid_transaction'),
    Type.Literal('issuer_decline'),
    Type.Literal('issuer_not_available'),
    Type.Literal('law_violation'),
    Type.Literal('lost_card'),
    Type.Literal('new_card_not_unblocked'),
    Type.Literal('no_common_supported_three_ds_version'),
    Type.Literal('no_such_issuer'),
    Type.Literal('payment_attempt_blocked'),
    Type.Literal('pick_up_card'),
    Type.Literal('pin_required'),
    Type.Literal('pin_try_exceeded'),
    Type.Literal('rejected_by_customer'),
    Type.Literal('restricted_card'),
    Type.Literal('security_violation'),
    Type.Literal('stolen_card'),
    Type.Literal('suspected_fraud'),
    Type.Literal('technical_error'),
    Type.Literal('transaction_not_allowed'),
    Type.Literal('transaction_not_allowed_for_cardholder'),
    Type.Literal('unknown'),
    Type.Literal('unknown_card'),
    Type.Literal('withdrawal_frequency_exceeded'),
    Type.Literal('withdrawal_limit_exceeded'),
  ],
  {
    ref: 'Decline-Reason-v2',
    description:
      'The reason for a `failed` or `declined` payment.\n\nA failed or declined payment can result from multiple reasons. To learn more, check our [failure reasons](https://developer.revolut.com/docs/guides/merchant/reference/error-codes/decline-reasons).',
  },
)

export type DeclineReasonV2 = Static<typeof DeclineReasonV2Schema>

export const BankMessageSchema = Type.String({
  ref: 'Bank-Message',
  description:
    'The reason for a `failed` or `declined` payment, sent by the financial institution processing the payment.',
})

export type BankMessage = Static<typeof BankMessageSchema>

export const PaymentCreatedSchema = Type.String({
  ref: 'Payment-Created',
  format: 'date-time',
  description: 'The date and time the payment was created.',
})

export type PaymentCreated = Static<typeof PaymentCreatedSchema>

export const PaymentUpdatedSchema = Type.String({
  ref: 'Payment-Updated',
  format: 'date-time',
  description: 'The date and time the payment was last updated.',
})

export type PaymentUpdated = Static<typeof PaymentUpdatedSchema>

export const PaymentTokenSchema = Type.String({
  ref: 'Payment-Token',
  format: 'uuid',
  description:
    'Temporary token of the payment used to fetch the reward offer during checkout and link user registrations to the given offers. \n\nThe token is only valid for a limited time.',
})

export type PaymentToken = Static<typeof PaymentTokenSchema>

export const PaymentAmountSchema = Type.Integer({
  ref: 'Payment-Amount',
  minimum: 0,
  description:
    'The payment amount in minor units (e.g., cents). The value of this field depends on the payment type and state.\n\n| Payment type | State | Amount value |\n|--------------|-------|--------------|\n| Standard payment | Any | Total payment amount |\n| Pre-authorised payment | `authorisation_started` | New amount being authorised (during increment processing) |\n| Pre-authorised payment | `authorised` | Currently authorised amount (equals `authorised_amount`) |\n\n:::note\nFor pre-authorised payments, see the `authorised_amount` field for tracking the currently authorised amount separately.\n:::',
  examples: [600],
})

export type PaymentAmount = Static<typeof PaymentAmountSchema>

export const PaymentAuthorisedAmountSchema = Type.Integer({
  ref: 'Payment-Authorised-Amount',
  description:
    'The currently authorised amount for this payment (in minor units).\n\nFor pre-authorised payments with incremental authorization:\n- Initially equals the `amount` field\n- Remains unchanged during increment processing\n- Updates to new amount upon successful increment\n- Remains at original amount if increment is declined\n\nFor standard payments, this field may not be present or will equal the `amount` field.',
  examples: [600],
})

export type PaymentAuthorisedAmount = Static<typeof PaymentAuthorisedAmountSchema>

export const PaymentSettledAmountSchema = Type.Integer({
  ref: 'Payment-Settled-Amount',
  description:
    'The amount of the settled payment (minor currency unit). For example, `7034` stands for €70.34.',
})

export type PaymentSettledAmount = Static<typeof PaymentSettledAmountSchema>

export const PaymentSettledCurrencySchema = Type.String({
  ref: 'Payment-Settled-Currency',
  description:
    'The currency of the settled payment. [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case.\n\n:::info\nFor more information about the supported currencies, see: [Help Center](https://help.revolut.com/business/help/merchant-accounts/payments/in-which-currencies-can-i-accept-payments/).\n:::',
})

export type PaymentSettledCurrency = Static<typeof PaymentSettledCurrencySchema>

export const SavedPaymentMethodIdSchema = Type.String({
  ref: 'Saved-Payment-Method-Id',
  format: 'uuid',
  description:
    'ID of the saved payment method.\n\n:::note\nThe `id` parameter is only returned when the payment method is saved.\n:::',
})

export type SavedPaymentMethodId = Static<typeof SavedPaymentMethodIdSchema>

export const PaymentMethodTypeSchema = Type.Union(
  [
    Type.Literal('apple_pay'),
    Type.Literal('card'),
    Type.Literal('google_pay'),
    Type.Literal('revolut_pay_card'),
    Type.Literal('revolut_pay_account'),
    Type.Literal('sepa_direct_debit'),
  ],
  {
    ref: 'Payment-Method-Type',
    description:
      'The type of payment method used to pay for the order.\n\nAvailable values:\n\n| Payment method `type` | Description |\n| --------------------- | ----------- |\n| `apple_pay` | The customer paid the order using Apple Pay. |\n| `card` | The customer paid the order using their credit or debit card. |\n| `google_pay` | The customer paid the order using Google Pay. |\n| `revolut_pay_card` | The customer paid the order via Revolut Pay using their credit or debit card. |\n| `revolut_pay_account` | The customer paid the order via Revolut Pay using their Revolut account. |\n| `sepa_direct_debit` | The customer paid the order using SEPA Direct Debit. |',
  },
)

export type PaymentMethodType = Static<typeof PaymentMethodTypeSchema>

export const PaymentMethodCommercialSchema = Type.Boolean({
  ref: 'Payment-Method-Commercial',
  description:
    'Indicates whether the customer paid with a commercial payment method, for example a business card or a commercial Revolut account.\n\n:::note\nIf the commercial classification is unavailable, the field is omitted for card payments and returned as `false` for Revolut Pay account payments.\n:::',
})

export type PaymentMethodCommercial = Static<typeof PaymentMethodCommercialSchema>

export const CardChecksV2Schema = Type.Object(
  {
    three_ds: Type.Optional(
      Type.Object(
        {
          eci: Type.Optional(
            Type.String({
              description:
                'The Electronic Commerce Indicator (ECI) value corresponds to the authentication result and indicates the level of security used when the payment information was provided.',
            }),
          ),
          state: Type.Optional(
            Type.Union(
              [
                Type.Literal('verified'),
                Type.Literal('failed'),
                Type.Literal('challenge'),
                Type.Literal('declined'),
              ],
              {
                description:
                  'The result of 3D Secure check.\n\n| Parameter value | Description |\n| ----- | ----------- |\n| `verified` | 3D Secure authentication completed successfully |\n| `failed` | 3D Secure authentication failed |\n| `challenge` | A 3D Secure challenge is required to complete the authentication |\n| `declined` | 3D Secure authentication was declined by the issuer |',
              },
            ),
          ),
          version: Type.Optional(Type.Integer({ description: 'The 3D Secure version.' })),
        },
        {
          description:
            'The details of the 3D Secure check. Only for orders with successful payments.\n\n:::note\nNot returned for Apple Pay and Google Pay payments.\n:::',
        },
      ),
    ),
    cvv_verification: Type.Optional(
      Type.Union(
        [
          Type.Literal('match'),
          Type.Literal('not_match'),
          Type.Literal('incorrect'),
          Type.Literal('not_processed'),
        ],
        {
          description:
            "The result of CVV verification.\n\n| Parameter value | Description |\n| ----- | ----------- |\n| `match` | CVV matches the card's CVV |\n| `not_match` | CVV does not match the card's CVV |\n| `incorrect` | CVV format is incorrect for this type of card |\n| `not_processed` | CVV verification was not performed |",
        },
      ),
    ),
    address: Type.Optional(
      Type.Union(
        [
          Type.Literal('match'),
          Type.Literal('not_match'),
          Type.Literal('n_a'),
          Type.Literal('invalid'),
        ],
        { description: 'The result of address verification.' },
      ),
    ),
    postcode: Type.Optional(
      Type.Union(
        [
          Type.Literal('match'),
          Type.Literal('not_match'),
          Type.Literal('n_a'),
          Type.Literal('invalid'),
        ],
        { description: 'The result of postcode verification.' },
      ),
    ),
    cardholder: Type.Optional(
      Type.Union(
        [
          Type.Literal('match'),
          Type.Literal('not_match'),
          Type.Literal('n_a'),
          Type.Literal('invalid'),
        ],
        { description: 'The result of cardholder verification.' },
      ),
    ),
  },
  {
    ref: 'Card-Checks-v2',
    description:
      'The details of the check for card payment. Only for orders with successful payments.',
  },
)

export type CardChecksV2 = Static<typeof CardChecksV2Schema>

export const AuthorisationCodeSchema = Type.String({
  ref: 'Authorisation-Code',
  pattern: '^[a-zA-Z0-9]{2,6}$',
  minLength: 2,
  maxLength: 6,
  description:
    "The authorisation code (or auth code) is a short, alphanumeric code returned by the cardholder's issuing bank to the merchant's terminal or payment gateway.\n\nIt serves as confirmation that the transaction has been approved and funds are available.",
  examples: ['T483XF'],
})

export type AuthorisationCode = Static<typeof AuthorisationCodeSchema>

export const ArnSchema = Type.String({
  ref: 'Arn',
  minLength: 23,
  maxLength: 23,
  description:
    'Acquirer Reference Number (ARN) of the payment.\n\n:::note\nOnly returned for refund payments made by a card.\n:::',
  examples: ['74839572049583726403928'],
})

export type Arn = Static<typeof ArnSchema>

export const CaptureDeadlineSchema = Type.String({
  ref: 'Capture-Deadline',
  format: 'date-time',
  description:
    "The date and time by which the payment must be captured. For pre-authorisation orders, this deadline is intentionally set one day before the card scheme's authorisation validity expires, to allow time for payment clearing.\n\nAfter this deadline, the authorised funds may be automatically released by the card issuer.",
})

export type CaptureDeadline = Static<typeof CaptureDeadlineSchema>

export const TerminalHardwareIdSchema = Type.String({
  ref: 'Terminal-Hardware-Id',
  description:
    'The hardware identifier of the Revolut Terminal device used to process the payment.\n\n:::note\nOnly present for card-present transactions processed via Revolut Terminal.\n:::',
})

export type TerminalHardwareId = Static<typeof TerminalHardwareIdSchema>

export const FingerprintSchema = Type.String({
  ref: 'Fingerprint',
  minLength: 44,
  maxLength: 44,
  description:
    "A unique identifier for a payment method, always 44 characters long. This fingerprint can be used to uniquely identify various payment methods.\n\n#### Fingerprint generation\n\n| Payment method | Description |\n| -------- | ----------- |\n| **All payment methods** | A fingerprint is generated for all payment methods, including cards, Revolut Pay (card, account-to-account payments), Apple Pay, and Google Pay. |\n| **Cards (Revolut Pay & Card Gateway)** | For cards, the fingerprint is based on the PAN. Cards processed via Revolut Pay and our card gateway will share the same fingerprint. Renewed cards (new expiry/CVV) retain the same fingerprint for efficient blocking. |\n| **Apple Pay & Google Pay** | Since Apple Pay and Google Pay provide us Device PANs (DPAN), the fingerprint is based on the DPAN provided by Apple/Google, not the connected card's PAN. This means that a new DPAN (and fingerprint) is generated for cards in case they are re-added to the customer's digital wallet, or added to different devices. |\n\n#### Detecting duplicate payment methods\n\nFingerprints are a valuable tool for detecting duplicate payment methods by identifying if a payment method has been seen before. This capability, in turn, helps in preventing various types of misuse (e.g., exploitation of free trials, or association with known problematic accounts, which can be a form of fraud). To effectively use fingerprints for this purpose, you will need to create and maintain your own lists (e.g., blocklists of known problematic fingerprints, allowlists for trusted customers, or tracking frequently used fingerprints). \n\nThe ideal way to utilise fingerprints is by combining them with a manual capture process. While automatic capture with subsequent refunds for problematic payments is possible, manual capture based on fingerprint validation is recommended.\n\nDuring your manual capture workflow, after a payment was authorised:\n  \n  - Check the fingerprint status by comparing it against your maintained lists and internal business rules.\n  - If you decide to proceed with the payment (e.g., the fingerprint is not on a blocklist, or matches a trusted customer's previous payment method): [Capture the order](https://developer.revolut.com/docs/api/merchant#capture-order).\n  - If you decide not to proceed with the payment (e.g., the fingerprint matches a known fraudulent fingerprint, or exhibits suspicious patterns): [Cancel the order](https://developer.revolut.com/docs/api/merchant#cancel-order).",
  examples: ['1JAllfQY4POhBV8DaddAQ4LC5RbMP8LMLvUdJW4s5JY='],
})

export type Fingerprint = Static<typeof FingerprintSchema>

export const NetworkTransactionIdSchema = Type.String({
  ref: 'Network-Transaction-Id',
  description:
    'The Network Transaction ID (NTI) is a unique identifier assigned by the card scheme (e.g., Visa or Mastercard) to a card transaction.\n\nIt can be used to trace the transaction across the payment network, link recurring or instalment payments to the original authorisation, and support dispute resolution.',
})

export type NetworkTransactionId = Static<typeof NetworkTransactionIdSchema>

export const ApplePaySchema = Type.Object(
  {
    id: Type.Optional(SavedPaymentMethodIdSchema),
    type: PaymentMethodTypeSchema,
    card_brand: Type.Optional(
      Type.Union(
        [Type.Literal('visa'), Type.Literal('mastercard'), Type.Literal('american_express')],
        { description: 'The type of the card.' },
      ),
    ),
    funding: Type.Optional(
      Type.Union([Type.Literal('credit'), Type.Literal('debit'), Type.Literal('prepaid')], {
        description: 'The type of card funding.',
      }),
    ),
    commercial: Type.Optional(PaymentMethodCommercialSchema),
    card_country_code: Type.Optional(
      Type.String({
        description: 'The 2-letter country code of the country where the card was issued.',
      }),
    ),
    card_bin: Type.Optional(
      Type.String({ minLength: 6, maxLength: 6, description: 'The BIN of the card.' }),
    ),
    card_last_four: Type.Optional(
      Type.String({
        minLength: 4,
        maxLength: 4,
        description: 'The last four digits of the card number.',
      }),
    ),
    card_expiry: Type.Optional(
      Type.String({ description: 'The expiry date of the card in the format of MM/YY.' }),
    ),
    cardholder_name: Type.Optional(Type.String({ description: 'The name of the cardholder.' })),
    checks: Type.Optional(CardChecksV2Schema),
    authorisation_code: Type.Optional(AuthorisationCodeSchema),
    arn: Type.Optional(ArnSchema),
    capture_deadline: Type.Optional(CaptureDeadlineSchema),
    terminal_hardware_id: Type.Optional(TerminalHardwareIdSchema),
    fingerprint: Type.Optional(FingerprintSchema),
    network_transaction_id: Type.Optional(NetworkTransactionIdSchema),
  },
  { ref: 'Apple-Pay', description: 'Object containing details of a card used via Apple Pay.' },
)

export type ApplePay = Static<typeof ApplePaySchema>

export const CardSchema = Type.Object(
  {
    id: Type.Optional(SavedPaymentMethodIdSchema),
    type: PaymentMethodTypeSchema,
    card_brand: Type.Optional(
      Type.Union(
        [Type.Literal('visa'), Type.Literal('mastercard'), Type.Literal('american_express')],
        { description: 'The type of the card.' },
      ),
    ),
    funding: Type.Optional(
      Type.Union([Type.Literal('credit'), Type.Literal('debit'), Type.Literal('prepaid')], {
        description: 'The type of card funding.',
      }),
    ),
    commercial: Type.Optional(PaymentMethodCommercialSchema),
    card_country_code: Type.Optional(
      Type.String({
        description: 'The 2-letter country code of the country where the card was issued.',
      }),
    ),
    card_bin: Type.Optional(
      Type.String({ minLength: 6, maxLength: 6, description: 'The BIN of the card.' }),
    ),
    card_last_four: Type.Optional(
      Type.String({
        minLength: 4,
        maxLength: 4,
        description: 'The last four digits of the card number.',
      }),
    ),
    card_expiry: Type.Optional(
      Type.String({ description: 'The expiry date of the card in the format of MM/YY.' }),
    ),
    cardholder_name: Type.Optional(Type.String({ description: 'The name of the cardholder.' })),
    checks: Type.Optional(CardChecksV2Schema),
    authorisation_code: Type.Optional(AuthorisationCodeSchema),
    arn: Type.Optional(ArnSchema),
    capture_deadline: Type.Optional(CaptureDeadlineSchema),
    terminal_hardware_id: Type.Optional(TerminalHardwareIdSchema),
    fingerprint: Type.Optional(FingerprintSchema),
    network_transaction_id: Type.Optional(NetworkTransactionIdSchema),
  },
  { ref: 'Card', description: 'Object containing details of the card used for the payment.' },
)

export type Card = Static<typeof CardSchema>

export const GooglePaySchema = Type.Object(
  {
    id: Type.Optional(SavedPaymentMethodIdSchema),
    type: PaymentMethodTypeSchema,
    card_brand: Type.Optional(
      Type.Union(
        [Type.Literal('visa'), Type.Literal('mastercard'), Type.Literal('american_express')],
        { description: 'The type of the card.' },
      ),
    ),
    funding: Type.Optional(
      Type.Union([Type.Literal('credit'), Type.Literal('debit'), Type.Literal('prepaid')], {
        description: 'The type of card funding.',
      }),
    ),
    commercial: Type.Optional(PaymentMethodCommercialSchema),
    card_country_code: Type.Optional(
      Type.String({
        description: 'The 2-letter country code of the country where the card was issued.',
      }),
    ),
    card_bin: Type.Optional(
      Type.String({ minLength: 6, maxLength: 6, description: 'The BIN of the card.' }),
    ),
    card_last_four: Type.Optional(
      Type.String({
        minLength: 4,
        maxLength: 4,
        description: 'The last four digits of the card number.',
      }),
    ),
    card_expiry: Type.Optional(
      Type.String({ description: 'The expiry date of the card in the format of MM/YY.' }),
    ),
    cardholder_name: Type.Optional(Type.String({ description: 'The name of the cardholder.' })),
    checks: Type.Optional(CardChecksV2Schema),
    authorisation_code: Type.Optional(AuthorisationCodeSchema),
    arn: Type.Optional(ArnSchema),
    capture_deadline: Type.Optional(CaptureDeadlineSchema),
    terminal_hardware_id: Type.Optional(TerminalHardwareIdSchema),
    fingerprint: Type.Optional(FingerprintSchema),
    network_transaction_id: Type.Optional(NetworkTransactionIdSchema),
  },
  { ref: 'Google-Pay', description: 'Object containing details of a card used via Google Pay.' },
)

export type GooglePay = Static<typeof GooglePaySchema>

export const RevolutPayCardSchema = Type.Object(
  {
    id: Type.Optional(SavedPaymentMethodIdSchema),
    type: PaymentMethodTypeSchema,
    card_brand: Type.Optional(
      Type.Union(
        [Type.Literal('visa'), Type.Literal('mastercard'), Type.Literal('american_express')],
        { description: 'The type of the card.' },
      ),
    ),
    funding: Type.Optional(
      Type.Union([Type.Literal('credit'), Type.Literal('debit'), Type.Literal('prepaid')], {
        description: 'The type of card funding.',
      }),
    ),
    commercial: Type.Optional(PaymentMethodCommercialSchema),
    card_country_code: Type.Optional(
      Type.String({
        description: 'The 2-letter country code of the country where the card was issued.',
      }),
    ),
    card_bin: Type.Optional(
      Type.String({ minLength: 6, maxLength: 6, description: 'The BIN of the card.' }),
    ),
    card_last_four: Type.Optional(
      Type.String({
        minLength: 4,
        maxLength: 4,
        description: 'The last four digits of the card number.',
      }),
    ),
    card_expiry: Type.Optional(
      Type.String({ description: 'The expiry date of the card in the format of MM/YY.' }),
    ),
    cardholder_name: Type.Optional(Type.String({ description: 'The name of the cardholder.' })),
    checks: Type.Optional(CardChecksV2Schema),
    authorisation_code: Type.Optional(AuthorisationCodeSchema),
    arn: Type.Optional(ArnSchema),
    capture_deadline: Type.Optional(CaptureDeadlineSchema),
    terminal_hardware_id: Type.Optional(TerminalHardwareIdSchema),
    fingerprint: Type.Optional(FingerprintSchema),
    network_transaction_id: Type.Optional(NetworkTransactionIdSchema),
  },
  {
    ref: 'Revolut-Pay-Card',
    description: 'Object containing details of a card used via Revolut Pay.',
  },
)

export type RevolutPayCard = Static<typeof RevolutPayCardSchema>

export const RevolutPayAccountSchema = Type.Object(
  {
    id: Type.Optional(SavedPaymentMethodIdSchema),
    type: PaymentMethodTypeSchema,
    commercial: Type.Optional(PaymentMethodCommercialSchema),
    fingerprint: Type.Optional(FingerprintSchema),
  },
  {
    ref: 'Revolut-Pay-Account',
    description:
      'Revolut Pay account payment method details, including the saved payment method ID and fingerprint.',
  },
)

export type RevolutPayAccount = Static<typeof RevolutPayAccountSchema>

export const SepaDirectDebitDebtorIbanLastFourSchema = Type.String({
  ref: 'Sepa-Direct-Debit-Debtor-Iban-Last-Four',
  minLength: 4,
  maxLength: 4,
  description: "The last four digits of the debtor's IBAN.",
})

export type SepaDirectDebitDebtorIbanLastFour = Static<
  typeof SepaDirectDebitDebtorIbanLastFourSchema
>

export const SepaDirectDebitDebtorNameSchema = Type.String({
  ref: 'Sepa-Direct-Debit-Debtor-Name',
  description: 'The full name of the debtor as provided in the mandate.',
})

export type SepaDirectDebitDebtorName = Static<typeof SepaDirectDebitDebtorNameSchema>

export const SepaDirectDebitMandateReferenceSchema = Type.String({
  ref: 'Sepa-Direct-Debit-Mandate-Reference',
  description:
    'The unique mandate reference generated by Revolut. Include this in pre-debit notifications sent to your customers.',
})

export type SepaDirectDebitMandateReference = Static<typeof SepaDirectDebitMandateReferenceSchema>

export const SepaDirectDebitSchema = Type.Object(
  {
    id: Type.Optional(SavedPaymentMethodIdSchema),
    type: PaymentMethodTypeSchema,
    debtor_iban_last_four: Type.Optional(SepaDirectDebitDebtorIbanLastFourSchema),
    debtor_name: Type.Optional(SepaDirectDebitDebtorNameSchema),
    mandate_reference: Type.Optional(SepaDirectDebitMandateReferenceSchema),
  },
  {
    ref: 'Sepa-Direct-Debit',
    description:
      'Object containing details of a SEPA Direct Debit payment.\n\n:::info\nFor more information, see: [SEPA Direct Debit server-to-server integration](https://developer.revolut.com/docs/guides/merchant/accept-payments/payment-methods/sepa-direct-debit/server-to-server)\n:::',
  },
)

export type SepaDirectDebit = Static<typeof SepaDirectDebitSchema>

export const PaymentMethodV2Schema = Type.Union(
  [
    Type.Intersect([ApplePaySchema, Type.Object({ type: Type.Literal('apple_pay') })]),
    Type.Intersect([CardSchema, Type.Object({ type: Type.Literal('card') })]),
    Type.Intersect([GooglePaySchema, Type.Object({ type: Type.Literal('google_pay') })]),
    Type.Intersect([RevolutPayCardSchema, Type.Object({ type: Type.Literal('revolut_pay_card') })]),
    Type.Intersect([
      RevolutPayAccountSchema,
      Type.Object({ type: Type.Literal('revolut_pay_account') }),
    ]),
    Type.Intersect([
      SepaDirectDebitSchema,
      Type.Object({ type: Type.Literal('sepa_direct_debit') }),
    ]),
  ],
  {
    ref: 'Payment-Method-v2',
    description: 'The details of the payment method used to make the payment.',
  },
)

export type PaymentMethodV2 = Static<typeof PaymentMethodV2Schema>

export const AuthenticationChallengeTypeSchema = Type.Union(
  [Type.Literal('three_ds'), Type.Literal('three_ds_fingerprint')],
  {
    ref: 'Authentication-Challenge-Type',
    description: 'Type of the authentication challenge the payment triggers.',
  },
)

export type AuthenticationChallengeType = Static<typeof AuthenticationChallengeTypeSchema>

export const ThreeDsSchema = Type.Object(
  {
    type: AuthenticationChallengeTypeSchema,
    acs_url: Type.String({
      format: 'uri',
      description: 'The URL of the authentication challenge.',
    }),
  },
  { ref: 'Three-Ds', description: 'Information about the 3DS challenge.' },
)

export type ThreeDs = Static<typeof ThreeDsSchema>

export const ThreeDsFingerprintSchema = Type.Object(
  {
    type: AuthenticationChallengeTypeSchema,
    fingerprint_url: Type.String({
      format: 'uri',
      description: 'The URL of the fingerprint. (Used only internally by Revolut.)',
    }),
    fingerprint_data: Type.String({
      description:
        'Data about the fingerprint used for authentication. (Used only internally\nby Revolut.)',
    }),
  },
  { ref: 'Three-Ds-Fingerprint', description: 'Information about the 3DS fingerprint challenge.' },
)

export type ThreeDsFingerprint = Static<typeof ThreeDsFingerprintSchema>

export const AuthenticationChallengeSchema = Type.Union(
  [
    Type.Intersect([ThreeDsSchema, Type.Object({ type: Type.Literal('three_ds') })]),
    Type.Intersect([
      ThreeDsFingerprintSchema,
      Type.Object({ type: Type.Literal('three_ds_fingerprint') }),
    ]),
  ],
  {
    ref: 'Authentication-Challenge',
    description:
      "Details about the authentication challenge that should be performed to complete the authentication process. For more information about Revolut's 3DS solution, see: [3D Secure overview](https://developer.revolut.com/docs/guides/merchant/reference/3d-secure).\n\nOnly returned if the payment's state is `authentication_challenge`.",
  },
)

export type AuthenticationChallenge = Static<typeof AuthenticationChallengeSchema>

export const AddressV2Schema = Type.Object(
  {
    street_line_1: Type.Optional(
      Type.String({ maxLength: 100, description: 'Street line 1 information.' }),
    ),
    street_line_2: Type.Optional(
      Type.String({ maxLength: 100, description: 'Street line 2 information.' }),
    ),
    region: Type.Optional(
      Type.String({ maxLength: 100, description: 'The region associated with the address.' }),
    ),
    city: Type.Optional(
      Type.String({ maxLength: 100, description: 'The city associated with the address.' }),
    ),
    country_code: Type.String({
      maxLength: 2,
      description: 'The 2-letter country code of the country associated with the address.',
    }),
    postcode: Type.String({
      maxLength: 100,
      description: 'The postcode associated with the address.',
    }),
  },
  { ref: 'Address-v2', description: 'Object containing address details.' },
)

export type AddressV2 = Static<typeof AddressV2Schema>

export const PaymentRiskLevelSchema = Type.Union([Type.Literal('low'), Type.Literal('high')], {
  ref: 'Payment-Risk-Level',
  description:
    'The risk level of the card.\n\nIf the risk level is `high`, the payment might be declined.',
})

export type PaymentRiskLevel = Static<typeof PaymentRiskLevelSchema>

export const FeeSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([Type.Literal('fx'), Type.Literal('acquiring')], {
        description: 'The type of the order fee.',
      }),
    ),
    amount: Type.Optional(
      Type.Integer({
        description:
          'The amount of the payment fee (minor currency unit). For example, enter `7034` for €70.34 in the field.',
      }),
    ),
    currency: Type.Optional(
      Type.String({
        description:
          'The currency of the payment fee. [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case.\n\n:::info\nFor more information about the supported currencies, see: [Help Center](https://help.revolut.com/business/help/merchant-accounts/payments/in-which-currencies-can-i-accept-payments/).\n:::',
      }),
    ),
  },
  {
    ref: 'Fee',
    description: 'A fee applied to an order, including its type, amount, and currency.',
  },
)

export type Fee = Static<typeof FeeSchema>

export const FeesSchema = Type.Array(FeeSchema, {
  ref: 'Fees',
  description: 'The details of the order fee.',
})

export type Fees = Static<typeof FeesSchema>

export const PayerSchema = Type.Object(
  { email: Type.Optional(EmailSchema), phone: Type.Optional(PhoneSchema) },
  {
    ref: 'Payer',
    description:
      'The person who made the payment. This object is present when an email or phone number is provided during the payment flow.\n\nCapturing payer details lets you identify exactly who authorised the charge, reach the right person for receipts or refund queries, and support compliance or fraud-review workflows where the paying identity matters.',
  },
)

export type Payer = Static<typeof PayerSchema>

export const PaymentV2Schema = Type.Object(
  {
    id: PaymentIdSchema,
    state: PaymentStateV2Schema,
    decline_reason: Type.Optional(DeclineReasonV2Schema),
    bank_message: Type.Optional(BankMessageSchema),
    created_at: PaymentCreatedSchema,
    updated_at: PaymentUpdatedSchema,
    token: Type.Optional(PaymentTokenSchema),
    amount: PaymentAmountSchema,
    authorised_amount: Type.Optional(PaymentAuthorisedAmountSchema),
    currency: Type.Optional(CurrencySchema),
    settled_amount: Type.Optional(PaymentSettledAmountSchema),
    settled_currency: Type.Optional(PaymentSettledCurrencySchema),
    payment_method: Type.Optional(PaymentMethodV2Schema),
    authentication_challenge: Type.Optional(AuthenticationChallengeSchema),
    billing_address: Type.Optional(AddressV2Schema),
    risk_level: Type.Optional(PaymentRiskLevelSchema),
    fees: Type.Optional(FeesSchema),
    payer: Type.Optional(PayerSchema),
  },
  {
    ref: 'Payment-v2',
    description:
      'Represents a payment for an order.\n\nFor pre-authorised payments, the `authorised_amount` field tracks the currently authorised amount, which may differ from `amount` during incremental authorisation processing.',
  },
)

export type PaymentV2 = Static<typeof PaymentV2Schema>

export const IncrementReferenceSchema = Type.String({
  ref: 'Increment-Reference',
  maxLength: 255,
  description:
    'External reference for this incremental authorisation.\n\n:::tip\nUse your internal charge or invoice ID. This reference is returned in webhooks for easy matching to your system.\n:::',
  examples: ['CHG-67890'],
})

export type IncrementReference = Static<typeof IncrementReferenceSchema>

export const IncrementalAuthorisationSchema = Type.Object(
  {
    new_amount: Type.Optional(
      Type.Integer({
        description: 'The new total amount requested in this increment (in minor units).',
        examples: [600],
      }),
    ),
    old_amount: Type.Optional(
      Type.Integer({
        description: 'The previously authorised amount before this increment (in minor units).',
        examples: [500],
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('pending'),
          Type.Literal('processing'),
          Type.Literal('authorised'),
          Type.Literal('declined'),
          Type.Literal('failed'),
        ],
        {
          description:
            'The state of this incremental authorization attempt.\n\n| State | Description |\n|-------|-------------|\n| `pending` | Increment registered in system, not yet submitted to card network |\n| `processing` | Increment is being processed by card network |\n| `authorised` | Increment was successfully authorised |\n| `declined` | Increment was declined by card issuer |\n| `failed` | Increment failed due to technical error (not an issuer decline) |',
        },
      ),
    ),
    reference: Type.Optional(IncrementReferenceSchema),
    line_items: Type.Optional(
      Type.Array(LineItemSchema, {
        description:
          'Line items associated with this increment (if provided).\n\n:::note\nIf the increment is successful, these line items will override the existing order line items.\n:::',
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'Reason why increment was declined or failed.\n\n:::note\nOnly present when `state` is `declined` or `failed`.\n:::',
        examples: ['insufficient_funds'],
      }),
    ),
  },
  {
    ref: 'Incremental-Authorisation',
    description:
      'Represents a single incremental authorisation attempt on an order.\n\nThe `incremental_authorisations` array tracks all increment attempts (successful and failed) in chronological order.',
  },
)

export type IncrementalAuthorisation = Static<typeof IncrementalAuthorisationSchema>

export const IncrementalAuthorisationsSchema = Type.Array(IncrementalAuthorisationSchema, {
  ref: 'Incremental-Authorisations',
  description:
    'History of incremental authorisation attempts for this order.\n\nOnly present for orders with `authorisation_type: pre_authorisation`.\n\nContains all increment attempts in chronological order.',
})

export type IncrementalAuthorisations = Static<typeof IncrementalAuthorisationsSchema>

export const CheckoutUrlSchema = Type.String({
  ref: 'Checkout-Url',
  format: 'uri',
  description: 'Link to a checkout page hosted by Revolut.',
})

export type CheckoutUrl = Static<typeof CheckoutUrlSchema>

export const OrderV4Schema = Type.Object(
  {
    id: Type.Optional(OrderIdSchema),
    token: Type.Optional(OrderTokenSchema),
    type: Type.Optional(OrderTypeV2Schema),
    state: Type.Optional(OrderStateSchema),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date and time the order was created.' }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time the order was last updated.',
      }),
    ),
    description: Type.Optional(OrderDescriptionSchema),
    capture_mode: Type.Optional(CaptureModeV2Schema),
    authorisation_type: Type.Optional(AuthorisationTypeSchema),
    cancel_authorised_after: Type.Optional(CancelAuthorisedAfterSchema),
    amount: Type.Optional(OrderAmountV2Schema),
    outstanding_amount: Type.Optional(OutstandingAmountSchema),
    refunded_amount: Type.Optional(RefundedAmountSchema),
    currency: Type.Optional(CurrencySchema),
    settlement_currency: Type.Optional(SettlementCurrencySchema),
    customer: Type.Optional(CustomerV2Schema),
    payments: Type.Optional(
      Type.Array(PaymentV2Schema, {
        description:
          'The details of all the payments that have been made towards this order (successful or unsuccessful). If no payment attempts have been submitted towards this order, this array is omitted from the response.',
      }),
    ),
    incremental_authorisations: Type.Optional(IncrementalAuthorisationsSchema),
    location_id: Type.Optional(LocationIdSchema),
    metadata: Type.Optional(MetadataSchema),
    industry_data: Type.Optional(IndustryDataSchema),
    merchant_order_data: Type.Optional(MerchantOrderDataSchema),
    upcoming_payment_data: Type.Optional(UpcomingPaymentSchema),
    checkout_url: Type.Optional(CheckoutUrlSchema),
    redirect_url: Type.Optional(RedirectUrlSchema),
    shipping: Type.Optional(ShippingSchema),
    enforce_challenge: Type.Optional(EnforceChallengeV2Schema),
    line_items: Type.Optional(LineItemsSchema),
    statement_descriptor_suffix: Type.Optional(StatementDescriptorSuffixSchema),
    related_order_id: Type.Optional(RelatedOrderIdSchema),
    subscription_data: Type.Optional(SubscriptionDataSchema),
  },
  {
    ref: 'Order-v4',
    description:
      'An order object with its current state, amount, and payment details. Use its unique `id` to retrieve, capture, cancel, or refund the order.',
  },
)

export type OrderV4 = Static<typeof OrderV4Schema>

export const OrderUpdateV4Schema = Type.Object(
  {
    amount: Type.Optional(OrderAmountV2Schema),
    currency: Type.Optional(CurrencySchema),
    settlement_currency: Type.Optional(SettlementCurrencySchema),
    description: Type.Optional(OrderDescriptionSchema),
    customer: Type.Optional(CustomerV2Schema),
    shipping: Type.Optional(ShippingSchema),
    enforce_challenge: Type.Optional(EnforceChallengeV2Schema),
    line_items: Type.Optional(LineItemsSchema),
    capture_mode: Type.Optional(CaptureModeV2Schema),
    cancel_authorised_after: Type.Optional(CancelAuthorisedAfterSchema),
    metadata: Type.Optional(MetadataSchema),
    industry_data: Type.Optional(IndustryDataSchema),
    merchant_order_data: Type.Optional(MerchantOrderDataSchema),
    upcoming_payment_data: Type.Optional(UpcomingPaymentSchema),
    redirect_url: Type.Optional(RedirectUrlSchema),
    statement_descriptor_suffix: Type.Optional(StatementDescriptorSuffixSchema),
  },
  {
    ref: 'Order-Update-v4',
    description: 'Object schema containing information about order update request.',
  },
)

export type OrderUpdateV4 = Static<typeof OrderUpdateV4Schema>

export const IncrementAmountSchema = Type.Integer({
  ref: 'Increment-Amount',
  minimum: 1,
  description:
    'The new total amount to be authorised (in minor units, e.g., cents).\n\nThis should be the **full new amount**, not the increment value.\nFor example, if the current authorised amount is `500` and you want to add 100, pass `600`.\n\n:::warning\n- Must be greater than or equal to the current authorised amount (incrementing with same amount allowed to extend capture deadline for Mastercard)\n- The sum of all increment amounts cannot exceed 5x the initial authorised amount (e.g., initial amount £100 allows up to £500 in total increments)\n:::',
  examples: [600],
})

export type IncrementAmount = Static<typeof IncrementAmountSchema>

export const IncrementalAuthorisationRequestSchema = Type.Object(
  {
    amount: IncrementAmountSchema,
    reference: Type.Optional(IncrementReferenceSchema),
    line_items: Type.Optional(LineItemsSchema),
  },
  {
    ref: 'Incremental-Authorisation-Request',
    description:
      'Request body for incrementing an existing payment authorisation with additional amount, reference, or line items.',
  },
)

export type IncrementalAuthorisationRequest = Static<typeof IncrementalAuthorisationRequestSchema>

export const OrderCaptureAmountSchema = Type.Integer({
  ref: 'Order-Capture-Amount',
  description:
    'Specify an amount to capture, in minor currency units. The amount must not exceed the authorised amount.\n\nAn order can only be captured once. Partial capture is supported by sending an amount lower than the authorised amount. The uncaptured amount will be voided.\n\nIf you resend a capture request for an order that is already captured, no additional capture is performed. Resending with the same amount returns the current order state, while resending with a different amount returns an error.\n\nIf not provided, it defaults to the authorised amount (full capture will be executed).',
})

export type OrderCaptureAmount = Static<typeof OrderCaptureAmountSchema>

export const OrderCaptureV2Schema = Type.Object(
  { amount: Type.Optional(OrderCaptureAmountSchema), line_items: Type.Optional(LineItemsSchema) },
  {
    ref: 'Order-Capture-v2',
    description:
      'Order capture request parameters.\n\nYou can optionally provide line items when capturing an order. This is useful when you need to adjust the final order details at capture time (for example, when doing partial captures with specific items, or when the final delivered items differ from the initial authorisation).\n\n:::warning\nIf you provide `line_items` when capturing, they will **overwrite** the original line items that were provided during order creation or update. Make sure to include all the items you want to be associated with the captured order.\n:::',
  },
)

export type OrderCaptureV2 = Static<typeof OrderCaptureV2Schema>

export const RefundAmountSchema = Type.Integer({
  ref: 'Refund-Amount',
  description:
    'The amount to be refunded, specified in the smallest currency unit (e.g., cents for USD, pence for GBP).',
  examples: [100],
})

export type RefundAmount = Static<typeof RefundAmountSchema>

export const RefundCurrencySchema = Type.String({
  ref: 'Refund-Currency',
  minLength: 3,
  maxLength: 3,
  description:
    '[ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case.\n\n**Must match the `currency` of the original order to be refunded.**\n\n:::info\nFor more information about the supported currencies, see: [Help Center](https://help.revolut.com/business/help/merchant-accounts/payments/in-which-currencies-can-i-accept-payments/).\n:::',
})

export type RefundCurrency = Static<typeof RefundCurrencySchema>

export const OrderRefundV2Schema = Type.Object(
  {
    amount: RefundAmountSchema,
    currency: RefundCurrencySchema,
    merchant_order_data: Type.Optional(
      Type.Object(
        { reference: Type.Optional(MerchantOrderExternalReferenceSchema) },
        {
          description:
            "Object for providing additional information stored in the merchant's order management system.",
        },
      ),
    ),
    metadata: Type.Optional(MetadataSchema),
    description: Type.Optional(
      Type.String({
        description:
          'An optional, user-facing description for the refund. This may be displayed to the customer.',
        examples: ['Refund for returned item.'],
      }),
    ),
  },
  { ref: 'Order-Refund-v2', description: 'The request body for creating a refund order.' },
)

export type OrderRefundV2 = Static<typeof OrderRefundV2Schema>

export const RevolutPayAccountLegacySchema = Type.Object(
  {
    type: Type.Union([Type.Literal('card'), Type.Literal('revolut_pay')], {
      description: 'The type of payment method used to pay for the order.',
    }),
    subtype: Type.Union([Type.Literal('revolut_account'), Type.Literal('card')], {
      description:
        'Indicates whether the customer used their card or Revolut account via Revolut Pay.',
    }),
    id: Type.Optional(SavedPaymentMethodIdSchema),
  },
  {
    ref: 'Revolut-Pay-Account-Legacy',
    description:
      'Revolut Pay account payment method details, used when the customer paid via their Revolut account.',
  },
)

export type RevolutPayAccountLegacy = Static<typeof RevolutPayAccountLegacySchema>

export const RevolutPayCardLegacySchema = Type.Object(
  {
    type: Type.Union([Type.Literal('card'), Type.Literal('revolut_pay')], {
      description: 'The type of payment method used to pay for the order.',
    }),
    subtype: Type.Union([Type.Literal('revolut_account'), Type.Literal('card')], {
      description:
        'Indicates whether the customer used their card or Revolut account via Revolut Pay.',
    }),
    id: Type.Optional(SavedPaymentMethodIdSchema),
    brand: Type.Optional(Type.String({ description: 'The type of the card.' })),
    last_four: Type.Optional(
      Type.String({ description: 'The last four digits of the card number.' }),
    ),
  },
  {
    ref: 'Revolut-Pay-Card-Legacy',
    description:
      'Revolut Pay card payment method details, used when the customer paid via a card through Revolut Pay.',
  },
)

export type RevolutPayCardLegacy = Static<typeof RevolutPayCardLegacySchema>

export const RevolutPaySchema = Type.Union(
  [
    Type.Intersect([
      RevolutPayAccountLegacySchema,
      Type.Object({ subtype: Type.Literal('revolut_pay_account') }),
    ]),
    Type.Intersect([
      RevolutPayCardLegacySchema,
      Type.Object({ subtype: Type.Literal('revolut_pay_card') }),
    ]),
  ],
  {
    ref: 'Revolut-Pay',
    description:
      'Revolut Pay payment method details, discriminated by subtype into account or card variants.',
  },
)

export type RevolutPay = Static<typeof RevolutPaySchema>

export const CardForPaymentDetailsSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('card'), Type.Literal('revolut_pay')], {
      description: 'The type of payment method used to pay for the order.',
    }),
    brand: Type.Optional(Type.String({ description: 'The type of the card.' })),
    last_four: Type.Optional(
      Type.String({ description: 'The last four digits of the card number.' }),
    ),
    id: Type.Optional(SavedPaymentMethodIdSchema),
  },
  {
    ref: 'Card-For-Payment-Details',
    description: 'Card payment method details returned in the payment retrieval response.',
  },
)

export type CardForPaymentDetails = Static<typeof CardForPaymentDetailsSchema>

export const PaymentRetrievalSchema = Type.Object(
  {
    id: PaymentIdSchema,
    order_id: OrderIdSchema,
    payment_method: Type.Union(
      [
        Type.Intersect([RevolutPaySchema, Type.Object({ type: Type.Literal('revolut_pay') })]),
        Type.Intersect([CardForPaymentDetailsSchema, Type.Object({ type: Type.Literal('card') })]),
        Type.Intersect([
          SepaDirectDebitSchema,
          Type.Object({ type: Type.Literal('sepa_direct_debit') }),
        ]),
      ],
      { description: 'The payment method used to pay for the order.' },
    ),
    token: Type.Optional(PaymentTokenSchema),
    amount: Type.Optional(PaymentAmountSchema),
    currency: Type.Optional(CurrencySchema),
    state: Type.Optional(PaymentStateV2Schema),
    decline_reason: Type.Optional(DeclineReasonV2Schema),
    authentication_challenge: Type.Optional(AuthenticationChallengeSchema),
  },
  {
    ref: 'Payment-Retrieval',
    description:
      'A payment object retrieved from the API, including its method, amount, state, and optional authentication challenge.',
  },
)

export type PaymentRetrieval = Static<typeof PaymentRetrievalSchema>

export const BrowserEnvironmentSchema = Type.Object(
  {
    type: Type.Literal('browser', {
      description: 'Type of environment where the payment was made.',
      examples: ['browser'],
    }),
    time_zone_utc_offset: Type.Integer({
      description: 'Defines the offset to UTC in minutes.',
      examples: [180],
    }),
    color_depth: Type.Integer({
      description: "The browser's available colour depth.",
      examples: [32],
    }),
    screen_width: Type.Integer({
      description: "The browser's screen width in pixels.",
      examples: [1920],
    }),
    screen_height: Type.Integer({
      description: "The browser's screen height in pixels.",
      examples: [1080],
    }),
    java_enabled: Type.Boolean({
      description: 'Indicates if the browser has Java enabled.',
      examples: [false],
    }),
    challenge_window_width: Type.Optional(
      Type.Integer({
        description:
          'Defines the width of the pop-up window where the authentication challenge appears.',
        examples: [640],
      }),
    ),
    browser_url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The URL of the page where the payment was initiated.',
        examples: ['https://business.revolut.com'],
      }),
    ),
  },
  { ref: 'Browser-Environment', description: 'Browser environment' },
)

export type BrowserEnvironment = Static<typeof BrowserEnvironmentSchema>

export const EnvironmentSchema = Type.Union(
  [Type.Intersect([BrowserEnvironmentSchema, Type.Object({ type: Type.Literal('browser') })])],
  {
    ref: 'Environment',
    description:
      'Environment object, indicating in which environment the payment was made.\n\n:::warning\nOnly required if `initiator: customer`.\n:::\n\n:::note\nOnly `browser` is available at the moment.\n:::',
  },
)

export type Environment = Static<typeof EnvironmentSchema>

export const SavedPaymentMethodSchema = Type.Object(
  {
    saved_payment_method: Type.Object(
      {
        type: Type.Union([Type.Literal('card'), Type.Literal('revolut_pay')], {
          description: 'Type of saved payment method.',
          examples: ['card'],
        }),
        id: Type.String({ description: 'Saved payment method ID.' }),
        initiator: Type.Union([Type.Literal('customer'), Type.Literal('merchant')], {
          description: 'Indicates who is allowed to initiate the payment. ',
          examples: ['customer'],
        }),
        environment: EnvironmentSchema,
      },
      {
        description:
          'Object containing information about the saved payment method used to pay for the order.',
      },
    ),
  },
  {
    ref: 'Saved-Payment-Method',
    description:
      'A saved payment method used to pay for an order, including type, ID, initiator, and environment.',
  },
)

export type SavedPaymentMethod = Static<typeof SavedPaymentMethodSchema>

export const NextPageTokenSchema = Type.String({
  ref: 'Next-Page-Token',
  format: 'uuid',
  description:
    'Token for retrieving the next page of results. Use this token as the value of the `page_token` query parameter in your next request to retrieve the next page.\n\nIf not present, there are no more results to retrieve.',
})

export type NextPageToken = Static<typeof NextPageTokenSchema>

export const CustomerSimplifiedSchema = Type.Object(
  {
    id: CustomerIdSchema,
    full_name: Type.Optional(FullNameSchema),
    email: EmailSchema,
    phone: Type.Optional(PhoneSchema),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date and time the customer was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date and time the customer was last updated.',
    }),
  },
  { ref: 'Customer-Simplified', description: 'A customer object.' },
)

export type CustomerSimplified = Static<typeof CustomerSimplifiedSchema>

export const CustomersSchema = Type.Object(
  {
    next_page_token: Type.Optional(NextPageTokenSchema),
    customers: Type.Array(CustomerSimplifiedSchema, { description: 'List of customers.' }),
  },
  { ref: 'Customers', description: 'A paginated list of customers.' },
)

export type Customers = Static<typeof CustomersSchema>

export const CustomerCreationV2Schema = Type.Object(
  {
    full_name: Type.Optional(FullNameSchema),
    email: EmailSchema,
    phone: Type.Optional(PhoneSchema),
    date_of_birth: Type.Optional(DateOfBirthSchema),
  },
  { ref: 'Customer-Creation-v2', description: 'The request body for creating a customer.' },
)

export type CustomerCreationV2 = Static<typeof CustomerCreationV2Schema>

export const CustomerCreatedSchema = Type.Object(
  {
    id: CustomerIdSchema,
    full_name: Type.Optional(FullNameSchema),
    email: EmailSchema,
    phone: Type.Optional(PhoneSchema),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date and time the customer was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date and time the customer was last updated.',
    }),
  },
  { ref: 'Customer-Created', description: 'A customer object.' },
)

export type CustomerCreated = Static<typeof CustomerCreatedSchema>

export const PaymentMethodIdSchema = Type.String({
  ref: 'Payment-Method-Id',
  format: 'uuid',
  description: 'Unique identifier for the payment method.',
})

export type PaymentMethodId = Static<typeof PaymentMethodIdSchema>

export const PaymentMethodTypeV2Schema = Type.Union(
  [Type.Literal('card'), Type.Literal('revolut_pay'), Type.Literal('sepa_direct_debit')],
  { ref: 'Payment-Method-Type-v2', description: 'The type of the payment method.' },
)

export type PaymentMethodTypeV2 = Static<typeof PaymentMethodTypeV2Schema>

export const SavedForSchema = Type.Union([Type.Literal('customer'), Type.Literal('merchant')], {
  ref: 'Saved-For',
  description:
    'Indicates in which case this saved payment method can be used for payments.\n\n| Value | Description |\n| ----- | ----------- |\n| `customer` | This payment method can be used only when the customer is on the checkout page. |\n| `merchant` | This payment method can be used without the customer being on the checkout page, and the merchant can initiate transactions, for example, to take payments for recurring transactions. |',
})

export type SavedFor = Static<typeof SavedForSchema>

export const PaymentMethodCreatedAtSchema = Type.String({
  ref: 'Payment-Method-Created-At',
  format: 'date-time',
  description: 'The date and time the payment method was added.',
})

export type PaymentMethodCreatedAt = Static<typeof PaymentMethodCreatedAtSchema>

export const CardBinSchema = Type.String({
  ref: 'Card-Bin',
  description:
    'The BIN (Bank Identification Number) of the payment card, typically the first 6-8 digits.',
})

export type CardBin = Static<typeof CardBinSchema>

export const CardLastFourSchema = Type.String({
  ref: 'Card-Last-Four',
  minLength: 4,
  maxLength: 4,
  description: 'The last four digits of the payment card number.',
})

export type CardLastFour = Static<typeof CardLastFourSchema>

export const CardExpiryMonthSchema = Type.Integer({
  ref: 'Card-Expiry-Month',
  description: 'The expiry month of the payment card.',
})

export type CardExpiryMonth = Static<typeof CardExpiryMonthSchema>

export const CardExpiryYearSchema = Type.Integer({
  ref: 'Card-Expiry-Year',
  description: 'The expiry year of the payment card.',
})

export type CardExpiryYear = Static<typeof CardExpiryYearSchema>

export const CardholderNameSchema = Type.String({
  ref: 'Cardholder-Name',
  description: 'The name of the cardholder as it appears on the card.',
})

export type CardholderName = Static<typeof CardholderNameSchema>

export const CardBrandV2Schema = Type.Union(
  [Type.Literal('visa'), Type.Literal('mastercard'), Type.Literal('american_express')],
  { ref: 'Card-Brand-v2', description: 'The brand of the payment card.' },
)

export type CardBrandV2 = Static<typeof CardBrandV2Schema>

export const CardFundingV2Schema = Type.Union(
  [Type.Literal('debit'), Type.Literal('credit'), Type.Literal('prepaid')],
  { ref: 'Card-Funding-v2', description: 'The funding type of the payment card.' },
)

export type CardFundingV2 = Static<typeof CardFundingV2Schema>

export const CardIssuerSchema = Type.String({
  ref: 'Card-Issuer',
  description: 'The name of the card-issuing bank or institution.',
})

export type CardIssuer = Static<typeof CardIssuerSchema>

export const CardIssuerCountrySchema = Type.String({
  ref: 'Card-Issuer-Country',
  minLength: 2,
  maxLength: 2,
  description:
    'The ISO 3166-1 alpha-2 country code of the country where the payment card was issued.',
})

export type CardIssuerCountry = Static<typeof CardIssuerCountrySchema>

export const BillingAddressSchema = Type.Object(
  {
    street_line_1: Type.Optional(
      Type.String({ maxLength: 100, description: 'Primary address line.' }),
    ),
    street_line_2: Type.Optional(
      Type.String({
        maxLength: 100,
        description: 'Secondary address line, such as floor and apartment number.',
      }),
    ),
    region: Type.Optional(
      Type.String({ maxLength: 100, description: 'State or province of the address.' }),
    ),
    city: Type.Optional(Type.String({ maxLength: 100, description: 'City of the address.' })),
    country_code: Type.String({
      pattern: '^[A-Z]{2}$',
      minLength: 2,
      maxLength: 2,
      description: 'ISO 2-letter country code.',
    }),
    postcode: Type.String({ maxLength: 100, description: 'Postal code of the address.' }),
  },
  {
    ref: 'Billing-Address',
    description: 'The billing address associated with the payment method.',
  },
)

export type BillingAddress = Static<typeof BillingAddressSchema>

export const CardV2Schema = Type.Object(
  {
    id: PaymentMethodIdSchema,
    type: PaymentMethodTypeV2Schema,
    saved_for: Type.Optional(SavedForSchema),
    created_at: PaymentMethodCreatedAtSchema,
    bin: Type.Optional(CardBinSchema),
    last_four: Type.Optional(CardLastFourSchema),
    expiry_month: Type.Optional(CardExpiryMonthSchema),
    expiry_year: Type.Optional(CardExpiryYearSchema),
    cardholder_name: Type.Optional(CardholderNameSchema),
    brand: Type.Optional(CardBrandV2Schema),
    funding: Type.Optional(CardFundingV2Schema),
    issuer: Type.Optional(CardIssuerSchema),
    issuer_country: Type.Optional(CardIssuerCountrySchema),
    billing_address: Type.Optional(BillingAddressSchema),
    terminal_hardware_id: Type.Optional(TerminalHardwareIdSchema),
  },
  {
    ref: 'Card-v2',
    description:
      'A saved card payment method.\n\n:::note\nThe `checks` object (3DS, CVV, address verification) is not included as it is specific to the transactional payment context.\n:::',
  },
)

export type CardV2 = Static<typeof CardV2Schema>

export const RevolutPayV2Schema = Type.Object(
  {
    id: PaymentMethodIdSchema,
    type: PaymentMethodTypeV2Schema,
    saved_for: Type.Optional(SavedForSchema),
    created_at: PaymentMethodCreatedAtSchema,
  },
  {
    ref: 'Revolut-Pay-v2',
    description:
      'A saved Revolut Pay payment method on a customer profile.\n\nBoth Revolut Pay card-backed and account-to-account (A2A) variants are\nrepresented by this single type at the saved payment method level.\nNo underlying card details are exposed here; use the order-level\n`payments[].payment_method` object (types `revolut_pay_card` /\n`revolut_pay_account`) for per-transaction details.',
  },
)

export type RevolutPayV2 = Static<typeof RevolutPayV2Schema>

export const SepaDirectDebitV2Schema = Type.Object(
  {
    id: PaymentMethodIdSchema,
    type: PaymentMethodTypeV2Schema,
    saved_for: Type.Optional(SavedForSchema),
    debtor_iban_last_four: Type.Optional(SepaDirectDebitDebtorIbanLastFourSchema),
    debtor_name: Type.Optional(SepaDirectDebitDebtorNameSchema),
    mandate_reference: Type.Optional(SepaDirectDebitMandateReferenceSchema),
    billing_address: Type.Optional(BillingAddressSchema),
    created_at: PaymentMethodCreatedAtSchema,
  },
  {
    ref: 'Sepa-Direct-Debit-v2',
    description:
      'A saved SEPA Direct Debit payment method on a customer profile.\n\n:::info\nFor more information, see: [SEPA Direct Debit server-to-server integration](https://developer.revolut.com/docs/guides/merchant/accept-payments/payment-methods/sepa-direct-debit/server-to-server)\n:::',
  },
)

export type SepaDirectDebitV2 = Static<typeof SepaDirectDebitV2Schema>

export const PaymentMethodV4Schema = Type.Union(
  [
    Type.Intersect([CardV2Schema, Type.Object({ type: Type.Literal('card') })]),
    Type.Intersect([RevolutPayV2Schema, Type.Object({ type: Type.Literal('revolut_pay') })]),
    Type.Intersect([
      SepaDirectDebitV2Schema,
      Type.Object({ type: Type.Literal('sepa_direct_debit') }),
    ]),
  ],
  {
    ref: 'Payment-Method-v4',
    description:
      'A saved payment method on a customer profile.\n\nUse the `type` field to determine the specific payment method variant.\n\n:::note\nThis schema represents a stored credential available for future charges and supports three types: `card`, `revolut_pay`, and `sepa_direct_debit`.\n\nIt differs from the `payment_method` object on a Payment, which is a transactional snapshot of how a specific charge was executed and includes additional detail such as wallet wrappers (`apple_pay`, `google_pay`) and Revolut Pay funding source (`revolut_pay_card` vs `revolut_pay_account`).\n:::',
  },
)

export type PaymentMethodV4 = Static<typeof PaymentMethodV4Schema>

export const CustomerV3Schema = Type.Object(
  {
    id: CustomerIdSchema,
    full_name: Type.Optional(FullNameSchema),
    email: EmailSchema,
    phone: Type.Optional(PhoneSchema),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date and time the customer was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date and time the customer was last updated.',
    }),
    payment_methods: Type.Array(PaymentMethodV4Schema, {
      description:
        'Saved payment methods associated with this customer. Each entry represents a\npayment method authorised for future charges. Two types are supported: `card`\n(with full card details) and `revolut_pay` (covers both card-backed and\naccount-to-account Revolut Pay variants). Use the `type` field on each item\nto identify the variant.',
    }),
  },
  { ref: 'Customer-v3', description: 'A customer object.' },
)

export type CustomerV3 = Static<typeof CustomerV3Schema>

export const CustomerUpdateV2Schema = Type.Object(
  {
    full_name: Type.Optional(FullNameSchema),
    email: Type.Optional(EmailSchema),
    phone: Type.Optional(PhoneSchema),
    date_of_birth: Type.Optional(DateOfBirthSchema),
  },
  {
    ref: 'Customer-Update-v2',
    description:
      'The request body for updating a customer.\n\nAll fields are optional. Only the fields provided in the request will be updated.\n\n:::note\n`business_name` is not supported in this version of the API.\n:::',
  },
)

export type CustomerUpdateV2 = Static<typeof CustomerUpdateV2Schema>

export const CustomerPaymentMethodsV2Schema = Type.Object(
  {
    payment_methods: Type.Array(PaymentMethodV4Schema, {
      description:
        'Saved payment methods associated with this customer. Each entry represents a\npayment method authorised for future charges. Two types are supported: `card`\n(with full card details) and `revolut_pay` (covers both card-backed and\naccount-to-account Revolut Pay variants). Use the `type` field on each item\nto identify the variant.',
    }),
  },
  {
    ref: 'Customer-Payment-Methods-v2',
    description: 'A list of saved payment methods associated with a customer.',
  },
)

export type CustomerPaymentMethodsV2 = Static<typeof CustomerPaymentMethodsV2Schema>

export const PaymentMethodUpdateSchema = Type.Object(
  {
    saved_for: Type.Optional(
      Type.Literal('customer', {
        description:
          'Update the value of `saved_for` from `merchant` to `customer`.\n\nOnce updated, this payment method can no longer be used for merchant-initiated transactions (MIT). It can only be used when the customer is present on the checkout page.\n\n| Value | Description |\n| ----- | ----------- |\n| `customer` | Restrict this payment method to customer-initiated transactions only. |',
      }),
    ),
  },
  { ref: 'Payment-Method-Update', description: 'Fields to update on a saved payment method.' },
)

export type PaymentMethodUpdate = Static<typeof PaymentMethodUpdateSchema>

export const DisputePaymentIdSchema = Type.String({
  ref: 'Dispute-Payment-Id',
  format: 'uuid',
  description: 'The ID of the original payment that was disputed.',
})

export type DisputePaymentId = Static<typeof DisputePaymentIdSchema>

export const DisputePaymentOrderIdSchema = Type.String({
  ref: 'Dispute-Payment-Order-Id',
  format: 'uuid',
  description: 'The ID of the order linked to the original disputed payment.',
})

export type DisputePaymentOrderId = Static<typeof DisputePaymentOrderIdSchema>

export const DisputePaymentCreatedAtSchema = Type.String({
  ref: 'Dispute-Payment-Created-At',
  format: 'date-time',
  description:
    '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time when the original disputed payment was created.',
})

export type DisputePaymentCreatedAt = Static<typeof DisputePaymentCreatedAtSchema>

export const DisputePaymentArnSchema = Type.String({
  ref: 'Dispute-Payment-Arn',
  description:
    'Acquirer Reference Number (ARN) of the original payment.\n\n:::note\nOnly returned for payments made by a card.\n:::',
})

export type DisputePaymentArn = Static<typeof DisputePaymentArnSchema>

export const DisputePaymentAmountSchema = Type.Integer({
  ref: 'Dispute-Payment-Amount',
  description:
    'Amount of the original payment expressed in minor currency units, according to the [ISO 4217 standard](https://en.wikipedia.org/wiki/ISO_4217). For example, `7034` in `EUR` corresponds to €70.34.\n\n:::info\nConversion between major and minor units varies by currency. For instance, `100` minor units equal £1.00 in `GBP`, whereas in `ISK` they represent 100 units. For more details, see the [ISO 4217 standard](https://en.wikipedia.org/wiki/ISO_4217).\n:::',
})

export type DisputePaymentAmount = Static<typeof DisputePaymentAmountSchema>

export const DisputePaymentMethodTypeSchema = Type.Union(
  [
    Type.Literal('apple_pay'),
    Type.Literal('apple_tap_to_pay'),
    Type.Literal('card'),
    Type.Literal('google_pay'),
    Type.Literal('revolut_pay_account'),
    Type.Literal('revolut_pay_card'),
    Type.Literal('sepa_direct_debit'),
  ],
  {
    ref: 'Dispute-Payment-Method-Type',
    description:
      'Type of the payment method used for the original payment.\n\nAvailable values:\n\n| Payment method `type` | Description |\n| --------------------- | ----------- |\n| `apple_pay` | The customer paid the order using Apple Pay. |\n| `apple_tap_to_pay` | The customer paid the order using Apple Tap to Pay. |\n| `card` | The customer paid the order using their credit or debit card. |\n| `google_pay` | The customer paid the order using Google Pay. |\n| `revolut_pay_card` | The customer paid the order via Revolut Pay using their credit or debit card. |\n| `revolut_pay_account` | The customer paid the order via Revolut Pay using their Revolut account. |\n| `sepa_direct_debit` | The customer paid the order via SEPA Direct Debit. |',
  },
)

export type DisputePaymentMethodType = Static<typeof DisputePaymentMethodTypeSchema>

export const DisputePaymentMethodApplePaySchema = Type.Object(
  {
    type: DisputePaymentMethodTypeSchema,
    card_brand: Type.Optional(CardBrandV2Schema),
    card_last_four: Type.Optional(CardLastFourSchema),
  },
  {
    ref: 'Dispute-Payment-Method-Apple-Pay',
    description: 'Object containing details of a card used via Apple Pay.',
  },
)

export type DisputePaymentMethodApplePay = Static<typeof DisputePaymentMethodApplePaySchema>

export const DisputePaymentMethodAppleTapToPaySchema = Type.Object(
  { type: DisputePaymentMethodTypeSchema },
  {
    ref: 'Dispute-Payment-Method-Apple-Tap-To-Pay',
    description: 'Object containing details of a payment made via Apple Tap to Pay.',
  },
)

export type DisputePaymentMethodAppleTapToPay = Static<
  typeof DisputePaymentMethodAppleTapToPaySchema
>

export const DisputePaymentMethodCardSchema = Type.Object(
  {
    type: DisputePaymentMethodTypeSchema,
    card_brand: Type.Optional(CardBrandV2Schema),
    card_last_four: Type.Optional(CardLastFourSchema),
  },
  {
    ref: 'Dispute-Payment-Method-Card',
    description: 'Object containing details of the card used for the payment.',
  },
)

export type DisputePaymentMethodCard = Static<typeof DisputePaymentMethodCardSchema>

export const DisputePaymentMethodGooglePaySchema = Type.Object(
  {
    type: DisputePaymentMethodTypeSchema,
    card_brand: Type.Optional(CardBrandV2Schema),
    card_last_four: Type.Optional(CardLastFourSchema),
  },
  {
    ref: 'Dispute-Payment-Method-Google-Pay',
    description: 'Object containing details of a card used via Google Pay.',
  },
)

export type DisputePaymentMethodGooglePay = Static<typeof DisputePaymentMethodGooglePaySchema>

export const DisputePaymentMethodRevolutPayAccountSchema = Type.Object(
  { type: DisputePaymentMethodTypeSchema },
  {
    ref: 'Dispute-Payment-Method-Revolut-Pay-Account',
    description: 'Object containing details of a payment made via Revolut Pay account.',
  },
)

export type DisputePaymentMethodRevolutPayAccount = Static<
  typeof DisputePaymentMethodRevolutPayAccountSchema
>

export const DisputePaymentMethodRevolutPayCardSchema = Type.Object(
  {
    type: DisputePaymentMethodTypeSchema,
    card_brand: Type.Optional(CardBrandV2Schema),
    card_last_four: Type.Optional(CardLastFourSchema),
  },
  {
    ref: 'Dispute-Payment-Method-Revolut-Pay-Card',
    description: 'Object containing details of a card used via Revolut Pay.',
  },
)

export type DisputePaymentMethodRevolutPayCard = Static<
  typeof DisputePaymentMethodRevolutPayCardSchema
>

export const DisputePaymentMethodSepaDirectDebitSchema = Type.Object(
  {
    type: DisputePaymentMethodTypeSchema,
    debtor_iban_last_four: Type.Optional(SepaDirectDebitDebtorIbanLastFourSchema),
    debtor_name: Type.Optional(SepaDirectDebitDebtorNameSchema),
    mandate_reference: Type.Optional(SepaDirectDebitMandateReferenceSchema),
  },
  {
    ref: 'Dispute-Payment-Method-Sepa-Direct-Debit',
    description: 'Object containing details of a SEPA Direct Debit payment.',
  },
)

export type DisputePaymentMethodSepaDirectDebit = Static<
  typeof DisputePaymentMethodSepaDirectDebitSchema
>

export const DisputePaymentMethodSchema = Type.Union(
  [
    Type.Intersect([
      DisputePaymentMethodApplePaySchema,
      Type.Object({ type: Type.Literal('apple_pay') }),
    ]),
    Type.Intersect([
      DisputePaymentMethodAppleTapToPaySchema,
      Type.Object({ type: Type.Literal('apple_tap_to_pay') }),
    ]),
    Type.Intersect([DisputePaymentMethodCardSchema, Type.Object({ type: Type.Literal('card') })]),
    Type.Intersect([
      DisputePaymentMethodGooglePaySchema,
      Type.Object({ type: Type.Literal('google_pay') }),
    ]),
    Type.Intersect([
      DisputePaymentMethodRevolutPayAccountSchema,
      Type.Object({ type: Type.Literal('revolut_pay_account') }),
    ]),
    Type.Intersect([
      DisputePaymentMethodRevolutPayCardSchema,
      Type.Object({ type: Type.Literal('revolut_pay_card') }),
    ]),
    Type.Intersect([
      DisputePaymentMethodSepaDirectDebitSchema,
      Type.Object({ type: Type.Literal('sepa_direct_debit') }),
    ]),
  ],
  {
    ref: 'Dispute-Payment-Method',
    description:
      'Payment method used for the original payment.\n\nUse the `type` field to determine the specific payment method variant.',
  },
)

export type DisputePaymentMethod = Static<typeof DisputePaymentMethodSchema>

export const DisputePaymentSchema = Type.Object(
  {
    id: Type.Optional(DisputePaymentIdSchema),
    order_id: Type.Optional(DisputePaymentOrderIdSchema),
    created_at: Type.Optional(DisputePaymentCreatedAtSchema),
    arn: Type.Optional(DisputePaymentArnSchema),
    amount: Type.Optional(DisputePaymentAmountSchema),
    currency: Type.Optional(CurrencySchema),
    payment_method: Type.Optional(DisputePaymentMethodSchema),
  },
  {
    ref: 'Dispute-Payment',
    description:
      'Object containing the details of the original payment associated with the dispute.',
  },
)

export type DisputePayment = Static<typeof DisputePaymentSchema>

export const DisputeSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Unique identifier of the dispute.' }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('needs_response'),
          Type.Literal('under_review'),
          Type.Literal('won'),
          Type.Literal('lost'),
        ],
        {
          description:
            'Represents the state of the dispute.\n\nIt indicates either the final outcome of the dispute or if further action is required.\n\n| Parameter value | Description |\n| --------------- | ----------- |\n| `needs_response` | Indicates that the dispute requires a response or action from the merchant. |\n| `under_review` | Indicates that the dispute is currently under review, and the outcome is pending. |\n| `won` | Indicates that the dispute has been resolved in favor of the merchant. |\n| `lost` | Indicates that the dispute has been resolved against the merchant. |',
        },
      ),
    ),
    substate: Type.Optional(
      Type.Union(
        [
          Type.Literal('arbitration'),
          Type.Literal('lost_accepted'),
          Type.Literal('lost_arbitration'),
          Type.Literal('lost_expired'),
          Type.Literal('lost_pre_arbitration'),
          Type.Literal('lost_representment'),
          Type.Literal('new'),
          Type.Literal('pre_arbitration'),
          Type.Literal('representment'),
          Type.Literal('won_arbitration'),
          Type.Literal('won_pre_arbitration'),
          Type.Literal('won_representment'),
          Type.Literal('won_reversal'),
        ],
        {
          description:
            'Provides additional granularity about the dispute state.\n\nIt details the progression of the dispute process, showing the current stage or phase.\n\n| Parameter value | Description |\n| --------------- | ----------- |\n| `new` | The dispute has been recently created and is in the initial phase, awaiting further processing. |\n| `lost_expired` | The dispute has been lost due to expiration, likely because the merchant did not respond within the required timeframe. |\n| `pre_arbitration` | The dispute is in the pre-arbitration phase, where preliminary evidence is being gathered before a formal arbitration process. |\n| `won_pre_arbitration`| The merchant secured a win during the pre-arbitration phase based on the evidence provided. |\n| `lost_pre_arbitration` | The dispute was lost during the pre-arbitration phase, indicating that the preliminary review did not favor the merchant. |\n| `lost_accepted` | The loss has been accepted as final, implying that no further contestation is likely or needed. |\n| `arbitration` | The dispute has escalated to the arbitration stage, where a neutral third party is reviewing the evidence. |\n| `won_arbitration` | The merchant won the dispute during the arbitration process. |\n| `lost_arbitration` | The merchant lost the dispute during the arbitration process. |',
        },
      ),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time when the dispute was created.',
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time when the dispute was last updated.',
      }),
    ),
    response_due_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time until when the merchant needs to respond to the dispute.\n\nThe response time by default is 15 days after the dispute is created. If no response is provided by this date, the dispute transitions to:\n  - `state: lost`\n  - `substate: lost_expired` ',
      }),
    ),
    reason_code: Type.Optional(
      Type.String({
        description:
          'Dispute reason code from the payment scheme, following standard formats defined by individual providers.\n\n:::info\nFor complete, official lists of dispute codes, see:  \n- **Visa**: [Visa Core Rules and Visa Product and Service Rules](https://corporate.visa.com/content/dam/VCOM/download/about-visa/visa-rules-public.pdf) \n- **Mastercard**: [Chargeback Guide - Merchant Edition](https://www.mastercard.com/content/dam/public/mastercardcom/na/global-site/documents/chargeback-guide.pdf)\n- **American Express**: [Chargeback Codes](https://www.americanexpress.com/content/dam/amex/au/en/merchant/static/chargebackcodeguide.pdf)\n:::',
      }),
    ),
    reason_description: Type.Optional(
      Type.String({
        description: 'Provides a human-readable explanation for the dispute reason codes.',
      }),
    ),
    amount: Type.Optional(
      Type.Integer({
        description:
          'Disputed amount expressed in minor currency units, according to the [ISO 4217 standard](https://en.wikipedia.org/wiki/ISO_4217). For example, `7034` in `EUR` corresponds to €70.34.\n\n:::info\nConversion between major and minor units varies by currency. For instance, `100` minor units equal £1.00 in `GBP`, whereas in `ISK` they represent 100 units. For more details, see the [ISO 4217 standard](https://en.wikipedia.org/wiki/ISO_4217).\n:::',
      }),
    ),
    currency: Type.Optional(CurrencySchema),
    payment: Type.Optional(DisputePaymentSchema),
  },
  {
    ref: 'Dispute',
    description:
      'A dispute raised against a payment, including its state, reason, amount, and associated payment details.',
  },
)

export type Dispute = Static<typeof DisputeSchema>

export const DisputesSchema = Type.Array(DisputeSchema, {
  ref: 'Disputes',
  description: 'An array containing a list of disputes.',
})

export type Disputes = Static<typeof DisputesSchema>

export const DisputeEvidenceCreationSchema = Type.Object(
  {
    file: Type.String({
      description:
        'The single evidence file to upload, sent as a multipart form part named `file`.\n\nThe part must include a `Content-Type` header specifying the media type of the file. Allowed types: `application/pdf`, `image/png`, `image/jpeg`.\n\nMaximum file size: `10MB`.',
    }),
  },
  {
    ref: 'Dispute-Evidence-Creation',
    description: 'Request body for uploading a single piece of dispute evidence.',
  },
)

export type DisputeEvidenceCreation = Static<typeof DisputeEvidenceCreationSchema>

export const DisputeEvidenceSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      description: 'The ID of the uploaded evidence.',
      examples: ['ad2ca3d0-67e9-4cea-b455-e39dd319113d'],
    }),
  },
  { ref: 'Dispute-Evidence', description: 'The ID of an uploaded piece of dispute evidence.' },
)

export type DisputeEvidence = Static<typeof DisputeEvidenceSchema>

export const DisputeChallengeReasonSchema = Type.Union(
  [
    Type.Literal('product_already_delivered'),
    Type.Literal('refund_already_issued'),
    Type.Literal('disagree_with_customers_claim'),
  ],
  {
    ref: 'Dispute-Challenge-Reason',
    description: 'The reason for challenging the dispute.',
    examples: ['refund_already_issued'],
  },
)

export type DisputeChallengeReason = Static<typeof DisputeChallengeReasonSchema>

export const DisputeChallengeCommentSchema = Type.String({
  ref: 'Dispute-Challenge-Comment',
  maxLength: 250,
  description: 'Additional explanation or comment for the challenge, if needed.',
  examples: ['Refund PDF attached as evidence.'],
})

export type DisputeChallengeComment = Static<typeof DisputeChallengeCommentSchema>

export const DisputeChallengeEvidencesSchema = Type.Array(
  Type.String({ format: 'uuid', description: 'ID of a previously uploaded evidence file.' }),
  {
    ref: 'Dispute-Challenge-Evidences',
    minItems: 1,
    maxItems: 10,
    uniqueItems: true,
    description:
      'A list of IDs of previously uploaded evidence files to associate with this challenge.\n\n:::warning\nEach evidence ID can only be used for **a single challenge**. This means, that evidences already assigned to a challenge **cannot be reused** for other challenges.\n:::',
    examples: [['121ac27c-b00a-44d0-9120-efeeec7c912d', '0010e98d-0653-4dbe-8a4f-70cd5e9491f2']],
  },
)

export type DisputeChallengeEvidences = Static<typeof DisputeChallengeEvidencesSchema>

export const DisputeChallengeSchema = Type.Object(
  {
    reason: DisputeChallengeReasonSchema,
    comment: Type.Optional(DisputeChallengeCommentSchema),
    evidences: DisputeChallengeEvidencesSchema,
  },
  {
    ref: 'Dispute-Challenge',
    description:
      'A dispute challenge response submitted by the merchant, including reason, comment, and supporting evidence.',
  },
)

export type DisputeChallenge = Static<typeof DisputeChallengeSchema>

export const PaymentRetrievalV2Schema = Type.Object(
  {
    order_id: Type.Optional(
      Type.String({ format: 'uuid', description: 'The ID of the associated order.' }),
    ),
    id: PaymentIdSchema,
    state: PaymentStateV2Schema,
    decline_reason: Type.Optional(DeclineReasonV2Schema),
    bank_message: Type.Optional(BankMessageSchema),
    created_at: PaymentCreatedSchema,
    updated_at: PaymentUpdatedSchema,
    token: Type.Optional(PaymentTokenSchema),
    amount: PaymentAmountSchema,
    authorised_amount: Type.Optional(PaymentAuthorisedAmountSchema),
    currency: Type.Optional(CurrencySchema),
    settled_amount: Type.Optional(PaymentSettledAmountSchema),
    settled_currency: Type.Optional(PaymentSettledCurrencySchema),
    payment_method: Type.Optional(PaymentMethodV2Schema),
    authentication_challenge: Type.Optional(AuthenticationChallengeSchema),
    billing_address: Type.Optional(AddressV2Schema),
    risk_level: Type.Optional(PaymentRiskLevelSchema),
    fees: Type.Optional(FeesSchema),
    payer: Type.Optional(PayerSchema),
  },
  {
    ref: 'Payment-Retrieval-v2',
    description:
      'Represents a payment for an order.\n\nFor pre-authorised payments, the `authorised_amount` field tracks the currently authorised amount, which may differ from `amount` during incremental authorisation processing.',
  },
)

export type PaymentRetrievalV2 = Static<typeof PaymentRetrievalV2Schema>

export const SubscriptionPlanIdSchema = Type.String({
  ref: 'Subscription-Plan-Id',
  format: 'uuid',
  description: 'Unique identifier for the subscription plan.',
})

export type SubscriptionPlanId = Static<typeof SubscriptionPlanIdSchema>

export const SubscriptionPlanNameSchema = Type.String({
  ref: 'Subscription-Plan-Name',
  minLength: 1,
  maxLength: 1024,
  description: 'The name of the subscription plan.',
})

export type SubscriptionPlanName = Static<typeof SubscriptionPlanNameSchema>

export const SubscriptionPlanTrialDurationSchema = Type.String({
  ref: 'Subscription-Plan-Trial-Duration',
  pattern: '^P[0-9]+D$',
  description:
    'The default trial period duration for this subscription plan in [ISO 8601 duration format](https://en.wikipedia.org/wiki/ISO_8601#Durations) (e.g., "P14D" for 14 days).\n\nThis value serves as the default trial duration for all subscriptions created from this plan. Individual subscriptions can override this value at creation time.\n\n:::note\nOnly days (`D`) are allowed. Time components such as hours, minutes, or seconds are not permitted.\n:::',
  examples: ['P14D'],
})

export type SubscriptionPlanTrialDuration = Static<typeof SubscriptionPlanTrialDurationSchema>

export const SubscriptionPlanStateSchema = Type.Union(
  [Type.Literal('active'), Type.Literal('deactivated')],
  {
    ref: 'Subscription-Plan-State',
    description:
      'The state of the subscription plan.\n\n| State | Description |\n| ----- | ----------- |\n| `active` | The plan is active and can be used to create new subscriptions. |\n| `deactivated` | The plan has been deactivated and cannot be used for new subscriptions. |',
  },
)

export type SubscriptionPlanState = Static<typeof SubscriptionPlanStateSchema>

export const SubscriptionPlanCreatedSchema = Type.String({
  ref: 'Subscription-Plan-Created',
  format: 'date-time',
  description:
    'The date and time the subscription plan was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
})

export type SubscriptionPlanCreated = Static<typeof SubscriptionPlanCreatedSchema>

export const SubscriptionPlanUpdatedSchema = Type.String({
  ref: 'Subscription-Plan-Updated',
  format: 'date-time',
  description:
    'The date and time the subscription plan was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
})

export type SubscriptionPlanUpdated = Static<typeof SubscriptionPlanUpdatedSchema>

export const SubscriptionPlanVariationIdSchema = Type.String({
  ref: 'Subscription-Plan-Variation-Id',
  format: 'uuid',
  description: 'Unique identifier for the subscription plan variation.',
})

export type SubscriptionPlanVariationId = Static<typeof SubscriptionPlanVariationIdSchema>

export const SubscriptionPlanPhaseIdSchema = Type.String({
  ref: 'Subscription-Plan-Phase-Id',
  format: 'uuid',
  description: 'Unique identifier for the subscription plan phase.',
})

export type SubscriptionPlanPhaseId = Static<typeof SubscriptionPlanPhaseIdSchema>

export const SubscriptionPlanOrdinalSchema = Type.Integer({
  ref: 'Subscription-Plan-Ordinal',
  minimum: 1,
  description:
    'The sequential order of this phase in the subscription billing lifecycle.\n\nPhases execute in ascending order based on this value:\n- Phase with `ordinal=1` executes first\n- Phase with `ordinal=2` executes second, and so on\n\nWhen a phase completes its `cycle_count`, the subscription automatically progresses to the phase with the next `ordinal` value.\n\n**Example**: A subscription with phases ordered as `ordinal=1` (trial), `ordinal=2` (regular), `ordinal=3` (discounted) will progress through them in that sequence.',
})

export type SubscriptionPlanOrdinal = Static<typeof SubscriptionPlanOrdinalSchema>

export const CycleDurationSchema = Type.String({
  ref: 'Cycle-Duration',
  description:
    'The length of each billing cycle for this phase in [ISO 8601 duration format](https://en.wikipedia.org/wiki/ISO_8601#Durations).\n\nThis determines how often the customer is billed during this phase. The total time spent in a phase is `cycle_duration × cycle_count`.\n\n**Common durations**:\n\n| Duration | Description |\n| -------- | ----------- |\n| `P1M` | 1 month |\n| `P1Y` | 1 year |\n| `P15D` | 15 days |\n| `P1W` | 1 week |\n| `PT2H` | 2 hours |\n\n**Example**: If `cycle_duration=P1M` and `cycle_count=12`, the customer will be billed monthly for 12 months (1 year total).',
})

export type CycleDuration = Static<typeof CycleDurationSchema>

export const CycleCountSchema = Type.Union([
  Type.Integer({
    ref: 'Cycle-Count',
    minimum: 1,
    description:
      'Number of billing cycles for this phase before moving to the next phase.\n\n| Value | Behavior |\n| ----- | -------- |\n| `null` or omitted | Phase continues indefinitely. The subscription remains in this phase with no automatic progression. |\n| Specific number (e.g., `1`, `3`, `12`) | After completing this many billing cycles, the subscription automatically moves to the next phase as determined by the `ordinal` field. |\n\n**Example**: If `cycle_count=3` and `cycle_duration=P1M`, the subscription will complete 3 monthly cycles then move to the phase with the next highest `ordinal` value.\n\n:::note\nIf no next phase exists in after a cycle with a specific `cycle_count`, the subscription will automatically stop when it completes its cycles.\n:::',
  }),
  Type.Null(),
])

export type CycleCount = Static<typeof CycleCountSchema>

export const SubscriptionAmountSchema = Type.Integer({
  ref: 'Subscription-Amount',
  minimum: 0,
  description:
    'Subscription amount in minor currency units (e.g., cents for USD, pence for GBP).\n\nFor example, `9900` in `GBP` represents £99.00.\n\n:::info\nConversion between major and minor units varies by currency. For instance, `100` minor units equal £1.00 in `GBP`, whereas in `ISK` they represent 100 units. For more details, see the [ISO 4217 standard](https://en.wikipedia.org/wiki/ISO_4217).\n:::',
})

export type SubscriptionAmount = Static<typeof SubscriptionAmountSchema>

export const SubscriptionItemIdSchema = Type.String({
  ref: 'Subscription-Item-Id',
  format: 'uuid',
  description: 'The unique identifier of the subscription item.',
})

export type SubscriptionItemId = Static<typeof SubscriptionItemIdSchema>

export const SubscriptionItemNameSchema = Type.String({
  ref: 'Subscription-Item-Name',
  maxLength: 250,
  description: 'The name of the subscription item.',
  examples: ['Base Subscription Fee'],
})

export type SubscriptionItemName = Static<typeof SubscriptionItemNameSchema>

export const SubscriptionItemTypeSchema = Type.Union(
  [Type.Literal('flat'), Type.Literal('usage')],
  {
    ref: 'Subscription-Item-Type',
    description: 'The type of subscription item.',
    examples: ['flat'],
  },
)

export type SubscriptionItemType = Static<typeof SubscriptionItemTypeSchema>

export const SubscriptionItemPackageSizeSchema = Type.Number({
  ref: 'Subscription-Item-Package-Size',
  description:
    'The number of units grouped together as a single billable package. Used to enable pricing of items that are too inexpensive to charge individually.\n\nFor example, a `package_size` of `1000` with a unit price of 10 minor units (£0.10 in GBP) lets you sell 1000 tokens for £0.10 — effectively pricing each token at £0.0001, below the minimum chargeable amount.\n\nSet to `1` to price each unit individually.',
  examples: [1],
})

export type SubscriptionItemPackageSize = Static<typeof SubscriptionItemPackageSizeSchema>

export const SubscriptionItemUnitSchema = Type.String({
  ref: 'Subscription-Item-Unit',
  maxLength: 100,
  description: 'The unit of measurement for the item.',
  examples: ['subscription'],
})

export type SubscriptionItemUnit = Static<typeof SubscriptionItemUnitSchema>

export const SubscriptionItemQuantitySchema = Type.Number({
  ref: 'Subscription-Item-Quantity',
  description: 'The quantity of the item.',
  examples: [1],
})

export type SubscriptionItemQuantity = Static<typeof SubscriptionItemQuantitySchema>

export const SubscriptionItemFlatSchema = Type.Object(
  {
    id: SubscriptionItemIdSchema,
    name: SubscriptionItemNameSchema,
    type: SubscriptionItemTypeSchema,
    package_size: Type.Optional(SubscriptionItemPackageSizeSchema),
    unit: SubscriptionItemUnitSchema,
    quantity: SubscriptionItemQuantitySchema,
    amount: Type.Integer({
      description: 'Amount in minor currency units (e.g., cents for USD).',
      examples: [9900],
    }),
    currency: CurrencySchema,
  },
  { ref: 'Subscription-Item-Flat', description: 'Object structure of flat subscription item.' },
)

export type SubscriptionItemFlat = Static<typeof SubscriptionItemFlatSchema>

export const SubscriptionItemTierSchema = Type.Object(
  {
    upper_quantity_threshold: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'The upper bound of the tier (exclusive). Null means unlimited.',
          examples: [100],
        }),
        Type.Null(),
      ]),
    ),
    amount: Type.Integer({
      description:
        "Per-unit amount in minor currency units (e.g., cents for USD) charged for usage within this tier's threshold range.",
      examples: [500],
    }),
  },
  {
    ref: 'Subscription-Item-Tier',
    description:
      'A pricing tier for a subscription item, defining a per-unit amount within a quantity range.',
  },
)

export type SubscriptionItemTier = Static<typeof SubscriptionItemTierSchema>

export const SubscriptionItemCodeSchema = Type.String({
  ref: 'Subscription-Item-Code',
  maxLength: 250,
  description:
    'A merchant-defined identifier for a usage-based subscription item. You set this code on each usage item when creating a subscription plan, and supply it when reporting consumption on [Create a subscription usage endpoint](https://developer.revolut.com/docs/api/merchant#create-subscription-usage) to target the correct metered item.\n\nThis allows a subscription with multiple usage items (e.g., `api_calls` and `storage_gb`) to receive consumption reports against the right item without relying on internal IDs.\n\nThe code must be unique within a plan phase.',
  examples: ['api_calls'],
})

export type SubscriptionItemCode = Static<typeof SubscriptionItemCodeSchema>

export const UsageAggregationMethodSchema = Type.Union(
  [Type.Literal('sum'), Type.Literal('latest'), Type.Literal('max')],
  {
    ref: 'Usage-Aggregation-Method',
    description:
      'The method used to aggregate usage events over a billing cycle to calculate the chargeable amount.\n\n| Value | Behaviour |\n| ----- | --------- |\n| `sum` | Totals all reported usage events during the cycle. Use for cumulative metrics (e.g., API calls, data transferred). |\n| `latest` | Uses the most recently reported value at the end of the cycle. If no usage is reported in a cycle, `0` is used — values do not carry over from previous cycles. Use for gauge-style metrics (e.g., active seats). |\n| `max` | Uses the peak value reported during the cycle. Use for capacity-based billing (e.g., max concurrent connections). |',
    examples: ['sum'],
  },
)

export type UsageAggregationMethod = Static<typeof UsageAggregationMethodSchema>

export const SubscriptionItemUsageSchema = Type.Object(
  {
    id: SubscriptionItemIdSchema,
    name: SubscriptionItemNameSchema,
    type: SubscriptionItemTypeSchema,
    package_size: Type.Optional(SubscriptionItemPackageSizeSchema),
    unit: SubscriptionItemUnitSchema,
    amount: Type.Optional(
      Type.Integer({
        description:
          'Flat amount per unit in minor currency units. Mutually exclusive with `tiers`.',
        examples: [10],
      }),
    ),
    currency: CurrencySchema,
    tiers: Type.Optional(
      Type.Array(SubscriptionItemTierSchema, {
        description: 'Graduated pricing tiers. Mutually exclusive with `amount`.',
      }),
    ),
    code: SubscriptionItemCodeSchema,
    usage_aggregation_method: UsageAggregationMethodSchema,
  },
  { ref: 'Subscription-Item-Usage', description: 'Object structure of usage subscription item.' },
)

export type SubscriptionItemUsage = Static<typeof SubscriptionItemUsageSchema>

export const SubscriptionItemSchema = Type.Union(
  [
    Type.Intersect([SubscriptionItemFlatSchema, Type.Object({ type: Type.Literal('flat') })]),
    Type.Intersect([SubscriptionItemUsageSchema, Type.Object({ type: Type.Literal('usage') })]),
  ],
  {
    ref: 'Subscription-Item',
    description:
      'A subscription item that defines a billing line within a plan phase. Can be either a fixed-fee (flat) item or a metered (usage) item.',
  },
)

export type SubscriptionItem = Static<typeof SubscriptionItemSchema>

export const SubscriptionItemsSchema = Type.Array(SubscriptionItemSchema, {
  ref: 'Subscription-Items',
  description: 'A list of subscription items for this phase.',
})

export type SubscriptionItems = Static<typeof SubscriptionItemsSchema>

export const SubscriptionPlanPhaseSchema = Type.Object(
  {
    id: SubscriptionPlanPhaseIdSchema,
    ordinal: SubscriptionPlanOrdinalSchema,
    cycle_duration: CycleDurationSchema,
    cycle_count: Type.Optional(CycleCountSchema),
    amount: Type.Optional(SubscriptionAmountSchema),
    currency: Type.Optional(CurrencySchema),
    subscription_items: Type.Optional(SubscriptionItemsSchema),
  },
  {
    ref: 'Subscription-Plan-Phase',
    description:
      'A billing phase within a subscription plan variation, including its cycle duration, amount, and subscription items.',
  },
)

export type SubscriptionPlanPhase = Static<typeof SubscriptionPlanPhaseSchema>

export const SubscriptionPlanVariationSchema = Type.Object(
  {
    id: SubscriptionPlanVariationIdSchema,
    phases: Type.Array(SubscriptionPlanPhaseSchema, {
      description: 'List of billing phases for this variation.',
    }),
  },
  {
    ref: 'Subscription-Plan-Variation',
    description: 'A subscription plan variation, including its ID and billing phases.',
  },
)

export type SubscriptionPlanVariation = Static<typeof SubscriptionPlanVariationSchema>

export const SubscriptionPlanSchema = Type.Object(
  {
    id: SubscriptionPlanIdSchema,
    name: SubscriptionPlanNameSchema,
    trial_duration: Type.Optional(SubscriptionPlanTrialDurationSchema),
    state: SubscriptionPlanStateSchema,
    created_at: SubscriptionPlanCreatedSchema,
    updated_at: SubscriptionPlanUpdatedSchema,
    variations: Type.Array(SubscriptionPlanVariationSchema, {
      description: 'List of subscription plan variations.',
    }),
  },
  {
    ref: 'Subscription-Plan',
    description: 'A subscription plan, including its name, state, and pricing variations.',
  },
)

export type SubscriptionPlan = Static<typeof SubscriptionPlanSchema>

export const SubscriptionPlansSchema = Type.Object(
  {
    next_page_token: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Token for retrieving the next page of results.\n\nIf not present, there are no more results to retrieve.',
        }),
        Type.Null(),
      ]),
    ),
    subscription_plans: Type.Array(SubscriptionPlanSchema, {
      description: 'List of subscription plans.',
    }),
  },
  { ref: 'Subscription-Plans', description: 'A paginated list of subscription plans.' },
)

export type SubscriptionPlans = Static<typeof SubscriptionPlansSchema>

export const SubscriptionItemFlatCreationSchema = Type.Object(
  {
    name: SubscriptionItemNameSchema,
    type: SubscriptionItemTypeSchema,
    package_size: Type.Optional(SubscriptionItemPackageSizeSchema),
    unit: SubscriptionItemUnitSchema,
    quantity: SubscriptionItemQuantitySchema,
    amount: Type.Integer({
      description: 'Amount in minor currency units (e.g., cents for USD).',
      examples: [9900],
    }),
    currency: CurrencySchema,
  },
  {
    ref: 'Subscription-Item-Flat-Creation',
    description: 'Object structure of flat subscription item.',
  },
)

export type SubscriptionItemFlatCreation = Static<typeof SubscriptionItemFlatCreationSchema>

export const SubscriptionItemUsageCreationSchema = Type.Object(
  {
    name: SubscriptionItemNameSchema,
    type: SubscriptionItemTypeSchema,
    package_size: Type.Optional(SubscriptionItemPackageSizeSchema),
    unit: SubscriptionItemUnitSchema,
    amount: Type.Optional(
      Type.Integer({
        description:
          'Flat amount per unit in minor currency units. Mutually exclusive with `tiers`.',
        examples: [10],
      }),
    ),
    currency: CurrencySchema,
    tiers: Type.Optional(
      Type.Array(SubscriptionItemTierSchema, {
        description: 'Graduated pricing tiers. Mutually exclusive with `amount`.',
      }),
    ),
    code: SubscriptionItemCodeSchema,
    usage_aggregation_method: UsageAggregationMethodSchema,
  },
  {
    ref: 'Subscription-Item-Usage-Creation',
    description: 'Object structure for usage subscription item.',
  },
)

export type SubscriptionItemUsageCreation = Static<typeof SubscriptionItemUsageCreationSchema>

export const SubscriptionItemCreationSchema = Type.Union(
  [
    Type.Intersect([
      SubscriptionItemFlatCreationSchema,
      Type.Object({ type: Type.Literal('flat') }),
    ]),
    Type.Intersect([
      SubscriptionItemUsageCreationSchema,
      Type.Object({ type: Type.Literal('usage') }),
    ]),
  ],
  {
    ref: 'Subscription-Item-Creation',
    description:
      'A subscription item for a plan phase. Can be either a fixed-fee (flat) item or a metered (usage) item.',
  },
)

export type SubscriptionItemCreation = Static<typeof SubscriptionItemCreationSchema>

export const SubscriptionItemsCreationSchema = Type.Array(SubscriptionItemCreationSchema, {
  ref: 'Subscription-Items-Creation',
  description: 'A list of subscription items for this phase.',
})

export type SubscriptionItemsCreation = Static<typeof SubscriptionItemsCreationSchema>

export const SubscriptionPlanPhaseCreationSchema = Type.Object(
  {
    ordinal: SubscriptionPlanOrdinalSchema,
    cycle_duration: CycleDurationSchema,
    cycle_count: Type.Optional(CycleCountSchema),
    amount: SubscriptionAmountSchema,
    currency: CurrencySchema,
    subscription_items: Type.Optional(SubscriptionItemsCreationSchema),
  },
  {
    ref: 'Subscription-Plan-Phase-Creation',
    description:
      'Request body for creating a billing phase within a subscription plan variation, including cycle duration, amount, and subscription items.',
  },
)

export type SubscriptionPlanPhaseCreation = Static<typeof SubscriptionPlanPhaseCreationSchema>

export const SubscriptionPlanVariationCreationSchema = Type.Object(
  {
    phases: Type.Array(SubscriptionPlanPhaseCreationSchema, {
      minItems: 1,
      description: 'List of billing phases for this variation.',
    }),
  },
  {
    ref: 'Subscription-Plan-Variation-Creation',
    description:
      'Request body for creating a subscription plan variation, including its billing phases.',
  },
)

export type SubscriptionPlanVariationCreation = Static<
  typeof SubscriptionPlanVariationCreationSchema
>

export const SubscriptionPlanCreationSchema = Type.Object(
  {
    name: SubscriptionPlanNameSchema,
    trial_duration: Type.Optional(SubscriptionPlanTrialDurationSchema),
    variations: Type.Array(SubscriptionPlanVariationCreationSchema, {
      minItems: 1,
      description: 'List of subscription plan variations (e.g., monthly, yearly pricing options).',
    }),
  },
  {
    ref: 'Subscription-Plan-Creation',
    description:
      'Request body for creating a subscription plan, including its name and pricing variations.',
  },
)

export type SubscriptionPlanCreation = Static<typeof SubscriptionPlanCreationSchema>

export const SubscriptionExternalReferenceSchema = Type.String({
  ref: 'Subscription-External-Reference',
  maxLength: 1024,
  description:
    "Optional external reference for the subscription.\n\nUse this field to store your own system's identifier for easy tracking and correlation.",
})

export type SubscriptionExternalReference = Static<typeof SubscriptionExternalReferenceSchema>

export const SubscriptionStateSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('active'),
    Type.Literal('overdue'),
    Type.Literal('paused'),
    Type.Literal('cancelled'),
    Type.Literal('finished'),
  ],
  {
    ref: 'Subscription-State',
    description:
      'The state of the subscription.\n\n| State | Description |\n| ----- | ----------- |\n| `pending` | The subscription has been created but is not yet active. This typically occurs when awaiting the first payment or setup completion. |\n| `active` | The subscription is currently active and billing cycles are processing normally. |\n| `overdue` | The subscription has a failed payment and is awaiting resolution. |\n| `paused` | The subscription has been temporarily paused and no billing will occur. |\n| `cancelled` | The subscription has been cancelled and will not renew. |\n| `finished` | The subscription has completed all billing cycles (for limited-duration subscriptions). |',
  },
)

export type SubscriptionState = Static<typeof SubscriptionStateSchema>

export const SubscriptionPaymentMethodTypeSchema = Type.Union(
  [Type.Literal('automatic'), Type.Literal('manual')],
  {
    ref: 'Subscription-Payment-Method-Type',
    description:
      "The type of payment method used for the subscription.\n\n| Type | Description |\n| ---- | ----------- |\n| `automatic` | Payments are automatically charged to the customer's saved payment method. |\n| `manual` | Payments require manual processing by the customer. |",
  },
)

export type SubscriptionPaymentMethodType = Static<typeof SubscriptionPaymentMethodTypeSchema>

export const SubscriptionCreatedSchema = Type.String({
  ref: 'Subscription-Created',
  format: 'date-time',
  description:
    'The date and time the subscription was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
})

export type SubscriptionCreated = Static<typeof SubscriptionCreatedSchema>

export const SubscriptionUpdatedSchema = Type.String({
  ref: 'Subscription-Updated',
  format: 'date-time',
  description:
    'The date and time the subscription was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
})

export type SubscriptionUpdated = Static<typeof SubscriptionUpdatedSchema>

export const SubscriptionStartDateSchema = Type.Union([
  Type.String({
    ref: 'Subscription-Start-Date',
    format: 'date-time',
    description:
      'The date and time the subscription started in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n\nThis field is `null` until the subscription becomes active.',
  }),
  Type.Null(),
])

export type SubscriptionStartDate = Static<typeof SubscriptionStartDateSchema>

export const SubscriptionCycleIdSchema = Type.String({
  ref: 'Subscription-Cycle-Id',
  format: 'uuid',
  description: 'Unique identifier for the subscription cycle.',
})

export type SubscriptionCycleId = Static<typeof SubscriptionCycleIdSchema>

export const SubscriptionTrialDurationSchema = Type.String({
  ref: 'Subscription-Trial-Duration',
  pattern: '^P[0-9]+D$',
  description:
    'The trial period duration for this subscription in [ISO 8601 duration format](https://en.wikipedia.org/wiki/ISO_8601#Durations) (e.g., "P14D" for 14 days).\n\n### Override plan defaults\n\nSubscription plans can define a default trial duration. When creating a subscription, you can use this field to override the plan\'s default trial period:\n\n| Field value | Behaviour | Example |\n| ----------- | -------- | ------- |\n| **Not provided** | Uses the trial duration defined in the plan (if any) | Plan has `"P7D"` → subscription gets 7-day trial |\n| **Different value** | Overrides the plan\'s default trial duration | Plan has `"P7D"` → set to `"P30D"` for promotional offer, or `"P3D"` to reduce |\n| **`"P0D"`** | Explicitly skips the trial period | Plan has `"P7D"` → set to `"P0D"` to skip trial entirely |\n\n:::note\nOnly days (`D`) are allowed. Time components such as hours, minutes, or seconds are not permitted.\n:::',
  examples: ['P14D'],
})

export type SubscriptionTrialDuration = Static<typeof SubscriptionTrialDurationSchema>

export const SubscriptionTrialEndDateSchema = Type.Union([
  Type.String({
    ref: 'Subscription-Trial-End-Date',
    format: 'date-time',
    description:
      "The date and time when the subscription's trial period ends in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n\nThis value is automatically calculated by the system as: `start_date` + `trial_duration`\n\nThe `trial_duration` used in the calculation comes from either:\n- The subscription's custom `trial_duration` (if provided at creation time), or\n- The plan's default `trial_duration` (if no override was specified)\n\nThis field is `null` when the subscription has no trial period (e.g., when `trial_duration` is not set or is `\"P0D\"`).",
    examples: ['2025-06-19T21:00:00.036001Z'],
  }),
  Type.Null(),
])

export type SubscriptionTrialEndDate = Static<typeof SubscriptionTrialEndDateSchema>

export const SetupOrderIdSchema = Type.String({
  ref: 'Setup-Order-Id',
  format: 'uuid',
  description:
    "The ID of the order created for handling the setup payment for the subscription.\n\nUse the [Retrieve an order](https://developer.revolut.com/docs/api/merchant#retrieve-order) endpoint with this ID to get order details, including the `checkout_url` for redirecting customers to the Hosted Payment Page or the `token` for widget integration.\n\n:::note\nThe order is created in parallel to the subscription and is used to collect the initial payment and save the customer's payment method for future billing cycles.\n:::",
})

export type SetupOrderId = Static<typeof SetupOrderIdSchema>

export const SubscriptionScheduledActionTypeSchema = Type.Union(
  [Type.Literal('cancel'), Type.Literal('change_plan_variation')],
  {
    ref: 'Subscription-Scheduled-Action-Type',
    description:
      'The type of the scheduled action.\n\n| Value | Description |\n| ----- | ----------- |\n| `cancel` | A cancellation scheduled to take effect at the end of the current billing cycle. |\n| `change_plan_variation` | A plan variation change scheduled to take effect at the end of the current billing cycle. |',
    examples: ['change_plan_variation'],
  },
)

export type SubscriptionScheduledActionType = Static<typeof SubscriptionScheduledActionTypeSchema>

export const SubscriptionChangePlanReasonSchema = Type.Optional(
  Type.Union([Type.Literal('customer_request'), Type.Literal('merchant_request')], {
    ref: 'Subscription-Change-Plan-Reason',
    description:
      'The reason for the scheduled action. This field is informational and does not affect how the action is processed.\n\n| Value | Description |\n| ----- | ----------- |\n| `customer_request` | The action was requested by the customer. |\n| `merchant_request` | The action was initiated by the merchant. |',
    examples: ['customer_request'],
    default: 'merchant_request',
  }),
)

export type SubscriptionChangePlanReason = Static<typeof SubscriptionChangePlanReasonSchema>

export const SubscriptionScheduledActionCancelSchema = Type.Object(
  { type: SubscriptionScheduledActionTypeSchema, reason: SubscriptionChangePlanReasonSchema },
  {
    ref: 'Subscription-Scheduled-Action-Cancel',
    description: 'A cancellation scheduled to take effect at the end of the current billing cycle.',
  },
)

export type SubscriptionScheduledActionCancel = Static<
  typeof SubscriptionScheduledActionCancelSchema
>

export const SubscriptionScheduledActionChangePlanSchema = Type.Object(
  {
    type: SubscriptionScheduledActionTypeSchema,
    reason: SubscriptionChangePlanReasonSchema,
    plan_variation_id: SubscriptionPlanVariationIdSchema,
    plan_variation_phase_id: Type.Optional(SubscriptionPlanPhaseIdSchema),
  },
  {
    ref: 'Subscription-Scheduled-Action-Change-Plan',
    description:
      'A plan variation change scheduled to take effect at the end of the current billing cycle.',
  },
)

export type SubscriptionScheduledActionChangePlan = Static<
  typeof SubscriptionScheduledActionChangePlanSchema
>

export const SubscriptionScheduledActionSchema = Type.Union(
  [
    Type.Intersect([
      SubscriptionScheduledActionCancelSchema,
      Type.Object({ type: Type.Literal('cancel') }),
    ]),
    Type.Intersect([
      SubscriptionScheduledActionChangePlanSchema,
      Type.Object({ type: Type.Literal('change_plan_variation') }),
    ]),
  ],
  {
    ref: 'Subscription-Scheduled-Action',
    description:
      'A pending scheduled action on the subscription, applied at the end of the current billing cycle.',
  },
)

export type SubscriptionScheduledAction = Static<typeof SubscriptionScheduledActionSchema>

export const SubscriptionSchema = Type.Object(
  {
    id: SubscriptionIdSchema,
    external_reference: Type.Optional(SubscriptionExternalReferenceSchema),
    state: SubscriptionStateSchema,
    customer_id: CustomerIdSchema,
    plan_id: SubscriptionPlanIdSchema,
    plan_variation_id: SubscriptionPlanVariationIdSchema,
    payment_method_type: SubscriptionPaymentMethodTypeSchema,
    payment_method_id: Type.Optional(PaymentMethodIdSchema),
    created_at: SubscriptionCreatedSchema,
    updated_at: SubscriptionUpdatedSchema,
    start_date: Type.Optional(SubscriptionStartDateSchema),
    current_cycle_id: SubscriptionCycleIdSchema,
    trial_duration: Type.Optional(SubscriptionTrialDurationSchema),
    trial_end_date: Type.Optional(SubscriptionTrialEndDateSchema),
    setup_order_id: Type.Optional(SetupOrderIdSchema),
    scheduled_action: Type.Optional(SubscriptionScheduledActionSchema),
  },
  {
    ref: 'Subscription',
    description:
      'A subscription, including its state, plan, customer, payment method, and current billing cycle.',
  },
)

export type Subscription = Static<typeof SubscriptionSchema>

export const SubscriptionsSchema = Type.Object(
  {
    next_page_token: Type.Optional(NextPageTokenSchema),
    subscriptions: Type.Array(SubscriptionSchema, { description: 'List of subscriptions.' }),
  },
  { ref: 'Subscriptions', description: 'A paginated list of subscriptions.' },
)

export type Subscriptions = Static<typeof SubscriptionsSchema>

export const SetupOrderRedirectURLSchema = Type.String({
  ref: 'Setup-Order-Redirect-URL',
  format: 'uri',
  pattern: '^https?:\\/{2}.+',
  maxLength: 2000,
  description:
    'The URL to which the customer is redirected after completing the setup order on the Revolut Hosted Payment Page.\n\nWhen provided, the response will include a `setup_order_id`. Use the [Retrieve an order](https://developer.revolut.com/docs/api/merchant#retrieve-order) endpoint with this `setup_order_id` to get the `checkout_url` for redirecting the customer to the Hosted Payment Page.\n\n:::warning\nRestrictions:\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be either `http` or `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::',
})

export type SetupOrderRedirectURL = Static<typeof SetupOrderRedirectURLSchema>

export const SubscriptionCreationSchema = Type.Object(
  {
    plan_variation_id: SubscriptionPlanVariationIdSchema,
    customer_id: CustomerIdSchema,
    external_reference: Type.Optional(SubscriptionExternalReferenceSchema),
    setup_order_redirect_url: Type.Optional(SetupOrderRedirectURLSchema),
    trial_duration: Type.Optional(SubscriptionTrialDurationSchema),
  },
  {
    ref: 'Subscription-Creation',
    description:
      'Request body for creating a new subscription, including the plan variation, customer, and optional trial configuration.',
  },
)

export type SubscriptionCreation = Static<typeof SubscriptionCreationSchema>

export const SubscriptionUpdateSchema = Type.Object(
  { external_reference: Type.Optional(SubscriptionExternalReferenceSchema) },
  {
    ref: 'Subscription-Update',
    description: "Request body for updating a subscription's external reference.",
  },
)

export type SubscriptionUpdate = Static<typeof SubscriptionUpdateSchema>

export const SubscriptionChangePlanSchema = Type.Object(
  {
    plan_variation_id: SubscriptionPlanVariationIdSchema,
    plan_variation_phase_id: Type.Optional(SubscriptionPlanPhaseIdSchema),
    scheduled: Type.Literal('at_cycle_end', {
      description:
        'When the plan change should take effect.\n\n| Value | Description |\n| ----- | ----------- |\n| `at_cycle_end` | The change is applied at the end of the current billing cycle. |',
      examples: ['at_cycle_end'],
    }),
    reason: Type.Optional(SubscriptionChangePlanReasonSchema),
  },
  {
    ref: 'Subscription-Change-Plan',
    description:
      "Request body for changing a subscription's plan variation, including the new variation ID and scheduling.",
  },
)

export type SubscriptionChangePlan = Static<typeof SubscriptionChangePlanSchema>

export const SubscriptionUpdateRenewalDateSchema = Type.Object(
  {
    renewal_date: Type.String({
      format: 'date-time',
      description:
        'The new renewal date for the subscription, expressed as a UTC date-time value.\n\nMust be set to a date later than the current renewal date; earlier dates are rejected.',
      examples: ['2026-07-01T00:00:00Z'],
    }),
  },
  {
    ref: 'Subscription-Update-Renewal-Date',
    description: "Request body for updating a subscription's renewal date.",
  },
)

export type SubscriptionUpdateRenewalDate = Static<typeof SubscriptionUpdateRenewalDateSchema>

export const CycleNumberSchema = Type.Integer({
  ref: 'Cycle-Number',
  minimum: 1,
  description:
    'The sequential cycle number within the subscription.\n\nStarts at `1` for the first cycle and increments with each new billing cycle.',
})

export type CycleNumber = Static<typeof CycleNumberSchema>

export const PreviousCycleIdSchema = Type.Union([
  Type.String({
    ref: 'Previous-Cycle-Id',
    format: 'uuid',
    description:
      'The unique identifier of the previous billing cycle.\n\nThis field is `null` for the first cycle in a subscription.',
  }),
  Type.Null(),
])

export type PreviousCycleId = Static<typeof PreviousCycleIdSchema>

export const SubscriptionCycleStateSchema = Type.Union(
  [Type.Literal('pending'), Type.Literal('active'), Type.Literal('finished')],
  {
    ref: 'Subscription-Cycle-State',
    description:
      'The state of the subscription cycle.\n\n| State | Description |\n| ----- | ----------- |\n| `pending` | The cycle has been created but has not yet started. A cycle can enter this state automatically when usage is reported for a future cycle via `POST /api/subscription-usages`. |\n| `active` | The cycle is currently active and in progress. |\n| `finished` | The cycle has completed. |',
  },
)

export type SubscriptionCycleState = Static<typeof SubscriptionCycleStateSchema>

export const SubscriptionCycleStartDateSchema = Type.String({
  ref: 'Subscription-Cycle-Start-Date',
  format: 'date-time',
  description:
    'The date and time the subscription cycle starts in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
})

export type SubscriptionCycleStartDate = Static<typeof SubscriptionCycleStartDateSchema>

export const SubscriptionCycleEndDateSchema = Type.String({
  ref: 'Subscription-Cycle-End-Date',
  format: 'date-time',
  description:
    'The date and time the subscription cycle ends in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
})

export type SubscriptionCycleEndDate = Static<typeof SubscriptionCycleEndDateSchema>

export const SubscriptionCycleUsageCutoffDateSchema = Type.String({
  ref: 'Subscription-Cycle-Usage-Cutoff-Date',
  format: 'date-time',
  description:
    "The deadline for submitting or correcting usage records for this cycle, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n\nSet to 12 hours after the cycle's `end_date` by default. After this time, Revolut aggregates all reported usage records and creates the `post_billing_order_id` to initiate the charge.\n\n:::note\nOnly present for cycles that include usage-based subscription items.\n:::",
})

export type SubscriptionCycleUsageCutoffDate = Static<typeof SubscriptionCycleUsageCutoffDateSchema>

export const SubscriptionCyclePostBillingOrderIdSchema = Type.String({
  ref: 'Subscription-Cycle-Post-Billing-Order-Id',
  format: 'uuid',
  description:
    "The ID of the order created after the cycle's `usage_cutoff_date` to charge usage-based items accumulated during the cycle.\n\n| Scenario | Detail |\n| -------- | ------ |\n| Ongoing subscription | This order also acts as the next cycle's `order_id`, combining usage post-billing for the current cycle with pre-billing for the next. |\n| Last cycle | A standalone finishing order is created to charge all usage from this cycle. |\n| Subscription ended with unpaid cycles | The finishing order consolidates all outstanding usage charges, including any from previous cycles where payment failed. |\n\n:::note\nOnly present for cycles that include usage-based subscription items.\n:::",
})

export type SubscriptionCyclePostBillingOrderId = Static<
  typeof SubscriptionCyclePostBillingOrderIdSchema
>

export const SubscriptionCycleTrialSchema = Type.Optional(
  Type.Boolean({
    ref: 'Subscription-Cycle-Trial',
    description:
      "Indicates whether this billing cycle occurs during the subscription's trial period.\n\nThis value is automatically calculated by the system based on the cycle's timing relative to the subscription's trial period. Returns `true` if the cycle is within the trial period (before `trial_end_date`), otherwise `false`. \n\nTrial cycles typically have different billing behavior, such as reduced or zero charges.",
    examples: [false],
    default: false,
  }),
)

export type SubscriptionCycleTrial = Static<typeof SubscriptionCycleTrialSchema>

export const SubscriptionCycleSchema = Type.Object(
  {
    id: SubscriptionCycleIdSchema,
    subscription_id: SubscriptionIdSchema,
    plan_variation_id: SubscriptionPlanVariationIdSchema,
    plan_variation_phase_id: Type.Optional(SubscriptionPlanPhaseIdSchema),
    number: CycleNumberSchema,
    previous_cycle_id: Type.Optional(PreviousCycleIdSchema),
    state: SubscriptionCycleStateSchema,
    start_date: Type.Optional(SubscriptionCycleStartDateSchema),
    end_date: Type.Optional(SubscriptionCycleEndDateSchema),
    usage_cutoff_date: Type.Optional(SubscriptionCycleUsageCutoffDateSchema),
    order_id: Type.Optional(OrderIdSchema),
    post_billing_order_id: Type.Optional(SubscriptionCyclePostBillingOrderIdSchema),
    trial: Type.Optional(SubscriptionCycleTrialSchema),
  },
  {
    ref: 'Subscription-Cycle',
    description:
      'A single billing cycle of a subscription, including its state, dates, and associated order.',
  },
)

export type SubscriptionCycle = Static<typeof SubscriptionCycleSchema>

export const SubscriptionCyclesSchema = Type.Object(
  {
    next_page_token: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Token for retrieving the next page of results.\n\nIf not present, there are no more results to retrieve.',
        }),
        Type.Null(),
      ]),
    ),
    cycles: Type.Array(SubscriptionCycleSchema, { description: 'List of subscription cycles.' }),
  },
  { ref: 'Subscription-Cycles', description: 'A paginated list of subscription billing cycles.' },
)

export type SubscriptionCycles = Static<typeof SubscriptionCyclesSchema>

export const SubscriptionUsageIdSchema = Type.String({
  ref: 'Subscription-Usage-Id',
  format: 'uuid',
  description: 'The unique identifier of the usage record.',
})

export type SubscriptionUsageId = Static<typeof SubscriptionUsageIdSchema>

export const SubscriptionUsageDateSchema = Type.String({
  ref: 'Subscription-Usage-Date',
  format: 'date-time',
  description:
    'The timestamp indicating when the consumption actually occurred.\n\n| Constraint | Detail |\n| ---------- | ------ |\n| Format | [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date-time string (e.g., `YYYY-MM-DDTHH:mm:ssZ`). |\n| Timezone | Must be UTC. |\n| Validation | Revolut uses this to identify the applicable billing cycle. Accepted for the active cycle (`start_date ≤ usage_date < end_date`), for a recently ended cycle before its `usage_cutoff_date`, and for the one next upcoming cycle. Other dates are rejected. |',
  examples: ['2026-03-01T21:00:00Z'],
})

export type SubscriptionUsageDate = Static<typeof SubscriptionUsageDateSchema>

export const SubscriptionUsageQuantitySchema = Type.Number({
  ref: 'Subscription-Usage-Quantity',
  exclusiveMinimum: 0,
  description:
    'The quantity of consumption to record for this usage report. \n\nSupports up to 20 digits before and 20 digits after the decimal point.',
  examples: [100.5],
})

export type SubscriptionUsageQuantity = Static<typeof SubscriptionUsageQuantitySchema>

export const SubscriptionUsageMetadataSchema = Type.Record(
  Type.String(),
  Type.Union([Type.String(), Type.Number(), Type.Boolean()]),
  {
    ref: 'Subscription-Usage-Metadata',
    maxProperties: 50,
    description:
      'Key-value pairs you can attach to a usage record for your own tracking and reporting purposes.\n\n| Constraint | Detail |\n| ---------- | ------ |\n| Keys | Maximum 50 keys per record. |\n| Value types | String, number, or boolean only. |\n| Number precision | Up to 20 digits before and 20 digits after the decimal point. |',
    examples: [{ user_id: '12345', api_version: 'v2', usage_rate: 1.5, is_trial: true }],
  },
)

export type SubscriptionUsageMetadata = Static<typeof SubscriptionUsageMetadataSchema>

export const SubscriptionUsageCreatedDateSchema = Type.String({
  ref: 'Subscription-Usage-Created-Date',
  format: 'date-time',
  description:
    'The date and time the usage record was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  examples: ['2026-03-01T21:05:00Z'],
})

export type SubscriptionUsageCreatedDate = Static<typeof SubscriptionUsageCreatedDateSchema>

export const SubscriptionUsageUpdatedDateSchema = Type.String({
  ref: 'Subscription-Usage-Updated-Date',
  format: 'date-time',
  description:
    'The date and time the usage record was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  examples: ['2026-03-01T21:05:00Z'],
})

export type SubscriptionUsageUpdatedDate = Static<typeof SubscriptionUsageUpdatedDateSchema>

export const SubscriptionUsageSchema = Type.Object(
  {
    id: SubscriptionUsageIdSchema,
    subscription_id: SubscriptionIdSchema,
    subscription_cycle_id: SubscriptionCycleIdSchema,
    subscription_item_code: SubscriptionItemCodeSchema,
    usage_date: SubscriptionUsageDateSchema,
    quantity: SubscriptionUsageQuantitySchema,
    metadata: Type.Optional(SubscriptionUsageMetadataSchema),
    created_at: SubscriptionUsageCreatedDateSchema,
    updated_at: SubscriptionUsageUpdatedDateSchema,
  },
  {
    ref: 'Subscription-Usage',
    description:
      'A recorded usage entry for a subscription item, including quantity, date, and metadata.',
  },
)

export type SubscriptionUsage = Static<typeof SubscriptionUsageSchema>

export const SubscriptionUsagesSchema = Type.Object(
  {
    next_page_token: Type.Optional(NextPageTokenSchema),
    subscription_usages: Type.Optional(
      Type.Array(SubscriptionUsageSchema, { description: 'List of subscription usages.' }),
    ),
  },
  { ref: 'Subscription-Usages', description: 'A paginated list of subscription usage entries.' },
)

export type SubscriptionUsages = Static<typeof SubscriptionUsagesSchema>

export const SubscriptionUsageCreationSchema = Type.Object(
  {
    subscription_id: SubscriptionIdSchema,
    subscription_item_code: SubscriptionItemCodeSchema,
    usage_date: SubscriptionUsageDateSchema,
    quantity: SubscriptionUsageQuantitySchema,
    metadata: Type.Optional(SubscriptionUsageMetadataSchema),
  },
  {
    ref: 'Subscription-Usage-Creation',
    description:
      'Request body for recording usage against a subscription item, including the subscription ID, item code, date, and quantity.',
  },
)

export type SubscriptionUsageCreation = Static<typeof SubscriptionUsageCreationSchema>

export const SubscriptionUsageUpdateSchema = Type.Object(
  {
    quantity: Type.Optional(SubscriptionUsageQuantitySchema),
    metadata: Type.Optional(SubscriptionUsageMetadataSchema),
  },
  {
    ref: 'Subscription-Usage-Update',
    description:
      "Request body for updating a recorded subscription usage entry's quantity or metadata.",
  },
)

export type SubscriptionUsageUpdate = Static<typeof SubscriptionUsageUpdateSchema>

export const PayoutStateSchema = Type.Union(
  [Type.Literal('processing'), Type.Literal('completed'), Type.Literal('failed')],
  { ref: 'Payout-State', description: 'The state of the payout.' },
)

export type PayoutState = Static<typeof PayoutStateSchema>

export const PayoutIdSchema = Type.String({
  ref: 'Payout-Id',
  format: 'uuid',
  description: 'Permanent payout ID used for payouts operations.',
})

export type PayoutId = Static<typeof PayoutIdSchema>

export const PayoutDestinationTypeSchema = Type.Union(
  [Type.Literal('current_pocket'), Type.Literal('external_beneficiary')],
  {
    ref: 'Payout-Destination-Type',
    description:
      'The destination of the payout funds when a merchant initiates a withdrawal from their merchant account.\n\n| Destination type | Description |\n| ---------------- | ----------- |\n| `current_pocket` | The funds were moved from the merchant account to the business account within the platform. This indicates an **internal transfer**, allowing the merchant to access the funds within their own business account. |\n| `external_beneficiary` | The funds were transferred to an external bank account or beneficiary outside the platform. This indicates a **transfer to an external account**, enabling the merchant to withdraw funds to external financial institutions. |',
  },
)

export type PayoutDestinationType = Static<typeof PayoutDestinationTypeSchema>

export const PayoutAmountSchema = Type.Integer({
  ref: 'Payout-Amount',
  minimum: 1,
  description:
    'The total amount of the payout in minor currency units. For example, `7034` represents €70.34.',
})

export type PayoutAmount = Static<typeof PayoutAmountSchema>

export const PayoutSchema = Type.Object(
  {
    id: PayoutIdSchema,
    state: PayoutStateSchema,
    created_at: Type.String({
      format: 'date-time',
      description: 'The date and time the payout was created.',
    }),
    destination_type: PayoutDestinationTypeSchema,
    amount: Type.Optional(PayoutAmountSchema),
    currency: Type.Optional(CurrencySchema),
  },
  {
    ref: 'Payout',
    description:
      'A payout to a merchant, including its state, amount, currency, and destination type.',
  },
)

export type Payout = Static<typeof PayoutSchema>

export const ReportRunFromSchema = Type.String({
  ref: 'Report-Run-From',
  format: 'date-time',
  description:
    "This parameter specifies the start boundary for filtering report data. It accepts ETC/UTC date and time in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601) and includes all matching records on or after this timestamp.\n\nCombined with the `to` parameter, this determines the report's timeframe, including all matching records between the two values.\n\nFor example, by setting the `from` parameter to `2021-01-01T00:00:00Z`, the report will include matching records from the first second of January 1, 2021, UTC, and onwards.",
})

export type ReportRunFrom = Static<typeof ReportRunFromSchema>

export const ReportRunToSchema = Type.String({
  ref: 'Report-Run-To',
  format: 'date-time',
  description:
    'This parameter specifies the end boundary for filtering report data. It accepts ETC/UTC date and time in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601) and includes all matching records before this timestamp (exclusive).\n\nCombined with the `from` parameter, this determines the timeframe for the report, including all matching records between the two values.\n\nFor example, setting the `to` parameter to `2021-12-31T23:59:59Z` will include all matching records in the report up to, but not including, the last second of December 31, 2021, UTC.',
})

export type ReportRunTo = Static<typeof ReportRunToSchema>

export const ReportRunEntityTypesSchema = Type.Array(
  Type.Union([Type.Literal('payment'), Type.Literal('refund'), Type.Literal('dispute')]),
  {
    ref: 'Report-Run-Entity-Types',
    description:
      'Select source entity families to be included in the report.\n\n| Value | Description |\n| ----- | ----------- |\n| `payment` | Include rows originating from payment settlement activity. |\n| `refund` | Include rows originating from refund activity. |\n| `dispute` | Include rows originating from dispute and chargeback activity. |\n\n:::note\nThese values are filter input categories. They do not map 1:1 to the CSV `type` output column. For example, a settlement report filtered with `payment`, `refund`, and `dispute` can still return CSV `type` values such as `SETTLEMENT`, `REFUND`, `CHARGEBACK`, and `CHARGEBACK_REVERSAL`.\n:::',
  },
)

export type ReportRunEntityTypes = Static<typeof ReportRunEntityTypesSchema>

export const ReportRunEntityStatesSchema = Type.Array(
  Type.Union([
    Type.Literal('completed'),
    Type.Literal('processing'),
    Type.Literal('cancelled'),
    Type.Literal('reverted'),
  ]),
  {
    ref: 'Report-Run-Entity-States',
    description:
      'Select transactions by state to be included in the report.\n\n| Value | Description |\n| ----- | ----------- |\n| `completed` | Include transactions that reached their final successful state. |\n| `processing` | Include transactions that are still being processed. |\n| `cancelled` | Include transactions that were cancelled before final completion. |\n| `reverted` | Include transactions that were reversed after initial creation. |\n\nIf not provided, only `completed` transactions will be included in the report.',
  },
)

export type ReportRunEntityStates = Static<typeof ReportRunEntityStatesSchema>

export const ReportRunCurrencySchema = Type.String({
  ref: 'Report-Run-Currency',
  minLength: 3,
  maxLength: 3,
  description:
    'Select transactions with specific currencies to include in the report. Provide [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case.\n\n:::info\nFor more information about the supported currencies, see: [Help Center](https://help.revolut.com/business/help/merchant-accounts/payments/in-which-currencies-can-i-accept-payments/).\n:::',
  examples: ['GBP'],
})

export type ReportRunCurrency = Static<typeof ReportRunCurrencySchema>

export const ReportRunLocationIdSchema = Type.String({
  ref: 'Report-Run-Location-Id',
  format: 'uuid',
  description:
    'Select transactions by location ID to be included in the report.\n\n:::info\nFor more information, see: [Locations](https://developer.revolut.com/docs/api/merchant#tag-locations).\n:::        ',
})

export type ReportRunLocationId = Static<typeof ReportRunLocationIdSchema>

export const ReportRunFilterSchema = Type.Object(
  {
    from: ReportRunFromSchema,
    to: ReportRunToSchema,
    entity_types: Type.Optional(ReportRunEntityTypesSchema),
    entity_states: Type.Optional(ReportRunEntityStatesSchema),
    currency: Type.Optional(ReportRunCurrencySchema),
    location_id: Type.Optional(ReportRunLocationIdSchema),
  },
  {
    ref: 'Report-Run-Filter',
    description:
      'Filtering parameters to be applied to the report.\n\n:::note\nFor `settlement_report` and `custom_report`, `from` and `to` are evaluated against the transaction `created_date`, not the original payment-start timeframe or the `payment_created_date` and `payment_captured_date` columns.\n:::',
  },
)

export type ReportRunFilter = Static<typeof ReportRunFilterSchema>

export const ReportRunFormatSchema = Type.Literal('csv', {
  ref: 'Report-Run-Format',
  description: 'Format of the generated report file.',
  examples: ['csv'],
})

export type ReportRunFormat = Static<typeof ReportRunFormatSchema>

export const ReportRunTypeSchema = Type.Union(
  [
    Type.Literal('settlement_report'),
    Type.Literal('custom_report'),
    Type.Literal('payments_report'),
    Type.Literal('payout_statement_report'),
    Type.Literal('icpp_fee_breakdown_report'),
  ],
  {
    ref: 'Report-Run-Type',
    description:
      'Type of the report.\n\n  | Report type | Description |\n  | -------------- | ----------- |\n  | `settlement_report` | All settled transactions associated with a Merchant account, with a configurable set of columns. |\n  | `custom_report` | Settled and processing transactions associated with a Merchant account, with a configurable set of columns. |\n  | `payments_report` | Payments report provides details of all payments associated with a Merchant account, including failed and declined payments. Supports filtering by `from` and `to` creation timestamps, and optionally by `entity_states`. |\n  | `payout_statement_report`    | Payout statement Reports provide a detailed breakdown of all transactions contributing to a specific payout amount. It requires the additional parameter `filter.payout_id`, which should be obtained from the payout ID retrieved via the [payout list endpoint](https://developer.revolut.com/docs/api/merchant#retrieve-payout-list) or from [webhook events](https://developer.revolut.com/docs/api/merchant#webhook-webhook-event). |\n  | `icpp_fee_breakdown_report`  | IC++ fee breakdown reports provide a detailed breakdown of fees for each IC++ transaction related to a payout. It requires the additional parameter `filter.icpp_charge_id`, which should be obtained from the `related_icpp_charge_id` column in the Payout statement report. A separate report should be generated for each IC++ transaction. |',
    examples: ['settlement_report'],
  },
)

export type ReportRunType = Static<typeof ReportRunTypeSchema>

export const ReportRunTimezoneSchema = Type.String({
  ref: 'Report-Run-Timezone',
  description:
    'Defaults to `ETC/UTC`. Defines the output timezone for all timestamps displayed in the report.\n\nHas no effect on `from` or `to` parameters.',
  examples: ['Europe/London'],
})

export type ReportRunTimezone = Static<typeof ReportRunTimezoneSchema>

export const ReportRunSettlementOptionsSchema = Type.Object(
  {
    timezone: Type.Optional(ReportRunTimezoneSchema),
    columns: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('transaction_id'),
          Type.Literal('order_id'),
          Type.Literal('original_order_id'),
          Type.Literal('started_date'),
          Type.Literal('updated_date'),
          Type.Literal('completed_date'),
          Type.Literal('payment_created_date'),
          Type.Literal('payment_captured_date'),
          Type.Literal('type'),
          Type.Literal('state'),
          Type.Literal('description'),
          Type.Literal('merchant_order_ext_ref'),
          Type.Literal('customer_id'),
          Type.Literal('amount'),
          Type.Literal('currency'),
          Type.Literal('settlement_amount'),
          Type.Literal('settlement_currency'),
          Type.Literal('payment_method'),
          Type.Literal('fee_amount'),
          Type.Literal('fee_currency'),
          Type.Literal('processing_fee_amount'),
          Type.Literal('processing_fee_currency'),
          Type.Literal('browser_url'),
          Type.Literal('location_id'),
        ]),
        {
          description:
            "Names of the columns to be included in the report.\n\nIf the `columns` parameter is not defined in the request, all available columns will be included in the report. An empty array will return an error.\n\nAvailable columns:\n\n  | Column name | Description |\n  | ----------- | ----------- |\n  | `transaction_id` | Unique identifier of the ledger transaction related to an order. |\n  | `order_id` | Unique identifier of the order. |\n  | `original_order_id` | Unique identifier of the original order. For refunds and chargebacks, references the order being reversed. |\n  | `started_date` | Start timestamp shown on the row. For payment rows, this is the payment start timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction start timestamp. Separate from the report filter timeframe. |\n  | `updated_date` | Last update timestamp shown on the row. For payment rows, this is the payment update timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction update timestamp. Separate from the report filter timeframe. |\n  | `completed_date` | Completion timestamp shown on the row. For payment rows, this is the payment completion timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction completion timestamp. Separate from the report filter timeframe. |\n  | `payment_created_date` | Payment authorisation or creation timestamp for rows linked to a payment. Empty for refunds and non-payment-related rows where no payment timestamp applies. This is returned data, not the report filter key. |\n  | `payment_captured_date` | Payment capture timestamp for rows linked to a captured payment. Empty for refunds, non-payment-related rows, or payments not captured. This is returned data, not the report filter key. |\n  | `type` | Settlement report row type. A partial-settlement is represented by separate `SETTLEMENT` and `REFUND` rows, not a dedicated type. |\n  | `state` | State of the transaction. |\n  | `description` | Description of the order. |\n  | `merchant_order_ext_ref` | Merchant's order reference. The value of the `merchant_order_data.reference` field set when the order was created. |\n  | `customer_id` | Unique identifier of the customer. |\n  | `amount` | Total amount of the order. |\n  | `currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the order. |\n  | `settlement_amount` | Total amount settled on the merchant's account. |\n  | `settlement_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the settled amount. |\n  | `payment_method` | Type of the payment method the customer used to pay for the order. |\n  | `fee_amount` | Total fee amount applied to the order, aggregated across all fee components (acquiring markup + interchange + scheme fees). |\n  | `fee_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the total fee. |\n  | `processing_fee_amount` | Acquiring markup fee only — a subset of `fee_amount`. Represents Revolut's service fee, excluding interchange and scheme fees. |\n  | `processing_fee_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the acquiring markup fee. |\n  | `browser_url` | The URL where the customer initiated the payment. |\n  | `location_id` | Unique identifier of the location related to the transaction. |",
          examples: [
            [
              'transaction_id',
              'type',
              'amount',
              'currency',
              'settlement_amount',
              'settlement_currency',
            ],
          ],
        },
      ),
    ),
  },
  { ref: 'Report-Run-Settlement-Options', description: 'Further options to customise the report.' },
)

export type ReportRunSettlementOptions = Static<typeof ReportRunSettlementOptionsSchema>

export const ReportRunSettlementReportSchema = Type.Object(
  {
    filter: ReportRunFilterSchema,
    format: ReportRunFormatSchema,
    type: ReportRunTypeSchema,
    options: Type.Optional(ReportRunSettlementOptionsSchema),
  },
  {
    ref: 'Report-Run-Settlement-Report',
    description:
      'A settlement report contains all the query information for generating reports of settled transactions associated with a Merchant account.',
  },
)

export type ReportRunSettlementReport = Static<typeof ReportRunSettlementReportSchema>

export const ReportRunCustomOptionsSchema = Type.Object(
  {
    timezone: Type.Optional(ReportRunTimezoneSchema),
    columns: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('transaction_id'),
          Type.Literal('related_transaction_id'),
          Type.Literal('transaction_description'),
          Type.Literal('payout_id'),
          Type.Literal('dispute_id'),
          Type.Literal('account_id'),
          Type.Literal('account_balance'),
          Type.Literal('order_id'),
          Type.Literal('original_order_id'),
          Type.Literal('original_order_ext_ref'),
          Type.Literal('order_description'),
          Type.Literal('order_channel'),
          Type.Literal('order_customer_note'),
          Type.Literal('order_tip_amount'),
          Type.Literal('order_created_by'),
          Type.Literal('payment_initiated_by'),
          Type.Literal('order_line_items'),
          Type.Literal('payout_reference'),
          Type.Literal('invoice_reference'),
          Type.Literal('started_date'),
          Type.Literal('created_date'),
          Type.Literal('updated_date'),
          Type.Literal('completed_date'),
          Type.Literal('payment_created_date'),
          Type.Literal('payment_captured_date'),
          Type.Literal('type'),
          Type.Literal('legacy_type'),
          Type.Literal('state'),
          Type.Literal('description'),
          Type.Literal('merchant_order_ext_ref'),
          Type.Literal('customer_id'),
          Type.Literal('amount'),
          Type.Literal('currency'),
          Type.Literal('settlement_amount'),
          Type.Literal('settlement_currency'),
          Type.Literal('exchange_rate'),
          Type.Literal('refunded_amount'),
          Type.Literal('statement_descriptor'),
          Type.Literal('tip_amount'),
          Type.Literal('terminal_hardware_id'),
          Type.Literal('customer_name'),
          Type.Literal('customer_email'),
          Type.Literal('customer_card_number'),
          Type.Literal('customer_card_brand'),
          Type.Literal('customer_card_type'),
          Type.Literal('customer_card_category'),
          Type.Literal('payment_method'),
          Type.Literal('fee_amount'),
          Type.Literal('fee_currency'),
          Type.Literal('processing_fee_amount'),
          Type.Literal('processing_fee_currency'),
          Type.Literal('fx_fee_amount'),
          Type.Literal('fx_fee_currency'),
          Type.Literal('browser_url'),
          Type.Literal('beneficiary_name'),
          Type.Literal('beneficiary_account_number'),
          Type.Literal('location_id'),
          Type.Literal('location_name'),
          Type.Literal('surcharge_amount'),
          Type.Literal('order_surcharge_amount'),
          Type.Literal('order_custom_field_name'),
          Type.Literal('order_custom_field_value'),
          Type.Literal('offline_payment_state'),
          Type.Literal('order_authorisation_type'),
          Type.Literal('metadata.*'),
        ]),
        {
          description:
            "Names of the columns to include in the report.\n\nIf not specified, all available columns are included. An empty array returns an error.\n\nTo include custom order metadata, use `metadata.*` with the attribute name, for example `metadata.my_attribute`.\n\nAvailable columns:\n\n  | Column name | Description |\n  | ----------- | ----------- |\n  | `transaction_id` | Unique identifier of the ledger transaction. Matches `transaction_id` in the settlement and payout reports. Use `order_id` to cross-reference with the payments report. |\n  | `related_transaction_id` | For refund and chargeback transactions, the ledger transaction ID of the original payment. Corresponds to `original_transaction_id` in the payout report. |\n  | `transaction_description` | Description of the transaction. |\n  | `payout_id` | Unique identifier of the payout that this transaction contributed to. |\n  | `dispute_id` | Unique identifier of the dispute associated with this transaction, if applicable. |\n  | `account_id` | Unique identifier of the merchant account. |\n  | `account_balance` | Account balance at the time of the transaction. |\n  | `order_id` | Unique identifier of the order. Use to cross-reference with the payments or payout reports. |\n  | `original_order_id` | For refunds and chargebacks, the order ID of the original payment. For settlement transactions, matches `order_id`. |\n  | `original_order_ext_ref` | Merchant's order identifier of the original order for external reference. |\n  | `order_description` | Description of the order. |\n  | `order_channel` | Channel through which the order was created. |\n  | `order_customer_note` | Note added by the customer at the time of the order. |\n  | `order_tip_amount` | Tip amount set at the order level. |\n  | `order_created_by` | Identifier of the user who created the order. |\n  | `payment_initiated_by` | Identifier of who initiated the payment. |\n  | `order_line_items` | Line items included in the order, if any. |\n  | `payout_reference` | Reference of the payout transfer associated with the transaction. |\n  | `invoice_reference` | Invoice reference associated with the order, if any. |\n  | `started_date` | Start timestamp shown on the row. For payment rows, this is the payment start timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction start timestamp. Separate from the report filter timeframe. |\n  | `created_date` | Date and time the order was created. |\n  | `updated_date` | Last update timestamp shown on the row. For payment rows, this is the payment update timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction update timestamp. Separate from the report filter timeframe. |\n  | `completed_date` | Completion timestamp shown on the row. For payment rows, this is the payment completion timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction completion timestamp. Separate from the report filter timeframe. |\n  | `payment_created_date` | Payment authorisation or creation timestamp for rows linked to a payment. Empty for refunds and non-payment-related rows where no payment timestamp applies. This is returned data, not the report filter key. |\n  | `payment_captured_date` | Payment capture timestamp for rows linked to a captured payment. Empty for refunds, non-payment-related rows, or payments not captured. This is returned data, not the report filter key. |\n  | `type` | Category of the reported transaction row, indicating what kind of balance-affecting event the row represents. For the full list of returned values, see [Download report file](https://developer.revolut.com/docs/api/merchant#download-report-file). |\n  | `legacy_type` | Legacy type value for backwards compatibility. |\n  | `state` | State of the transaction. |\n  | `description` | Description of the transaction. |\n  | `merchant_order_ext_ref` | Merchant's order reference. The value of the `merchant_order_data.reference` field set when the order was created. |\n  | `customer_id` | Unique identifier of the customer. |\n  | `amount` | Total amount of the order. |\n  | `currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the order. |\n  | `settlement_amount` | Total amount settled on the merchant's account. |\n  | `settlement_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the settled amount. |\n  | `exchange_rate` | Exchange rate applied if currency conversion occurred. |\n  | `refunded_amount` | Amount refunded for the order. |\n  | `statement_descriptor` | Statement descriptor shown on the customer's bank statement. |\n  | `tip_amount` | Tip amount included in the transaction. |\n  | `terminal_hardware_id` | Identifier of the card reader hardware used, for in-person payments. |\n  | `customer_name` | Name of the customer. |\n  | `customer_email` | Email address of the customer. |\n  | `customer_card_number` | Masked card number used for the payment. |\n  | `customer_card_brand` | Card brand used for the payment. Derived from BIN data. Example values: `VISA`, `MASTERCARD`, `MASTERCARD_DEBIT`, `MAESTRO`, `AMEX`, `DINERS`, `DISCOVER`, `JCB`. |\n  | `customer_card_type` | Card funding type of the card used for the payment, for example debit, credit, prepaid, deferred debit, or charge. For the full list of returned values, see [Download report file](https://developer.revolut.com/docs/api/merchant#download-report-file). |\n  | `customer_card_category` | Card commercial category. Values: `consumer` (personal card) and `commercial` (business or corporate card). |\n  | `payment_method` | Payment method the customer used to pay for the order. |\n  | `fee_amount` | Total fee amount applied to the order, aggregated across all fee components (acquiring markup + interchange + scheme fees). |\n  | `fee_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the total fee. |\n  | `processing_fee_amount` | Acquiring markup fee only — a subset of `fee_amount`. Represents Revolut's service fee, excluding interchange and scheme fees. |\n  | `processing_fee_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the acquiring markup fee. |\n  | `fx_fee_amount` | Foreign exchange fee amount, if applicable. |\n  | `fx_fee_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the FX fee. |\n  | `browser_url` | The URL where the customer initiated the payment. |\n  | `beneficiary_name` | Name of the beneficiary, for bank transfer payments. |\n  | `beneficiary_account_number` | Account number of the beneficiary, for bank transfer payments. |\n  | `location_id` | Unique identifier of the location related to the transaction. |\n  | `location_name` | Name of the location related to the transaction. |\n  | `surcharge_amount` | Surcharge amount applied to the transaction. Omitted when no surcharge applies. |\n  | `order_surcharge_amount` | Surcharge amount set at the order level. |\n  | `order_custom_field_name` | Name of a custom field set on the order. |\n  | `order_custom_field_value` | Value of a custom field set on the order. |\n  | `offline_payment_state` | State of an offline payment, if applicable. |\n  | `order_authorisation_type` | Authorisation type of the order, for example `FULL` or `PRE_AUTH`. |\n  | `metadata.*` | Custom order metadata. Replace `*` with the attribute name, for example `metadata.my_attribute`. |",
          examples: [['transaction_id', 'amount', 'currency', 'metadata.my_attribute']],
        },
      ),
    ),
  },
  { ref: 'Report-Run-Custom-Options', description: 'Further options to customise the report.' },
)

export type ReportRunCustomOptions = Static<typeof ReportRunCustomOptionsSchema>

export const ReportRunCustomReportSchema = Type.Object(
  {
    filter: ReportRunFilterSchema,
    format: ReportRunFormatSchema,
    type: ReportRunTypeSchema,
    options: Type.Optional(ReportRunCustomOptionsSchema),
  },
  {
    ref: 'Report-Run-Custom-Report',
    description:
      'A custom report contains all the query information for generating reports of selected transactions associated with a Merchant account.',
  },
)

export type ReportRunCustomReport = Static<typeof ReportRunCustomReportSchema>

export const ReportRunPaymentsEntityStatesSchema = Type.Array(
  Type.Union([
    Type.Literal('completed'),
    Type.Literal('failed'),
    Type.Literal('declined'),
    Type.Literal('cancelled'),
  ]),
  {
    ref: 'Report-Run-Payments-Entity-States',
    description:
      'Select payments by state to be included in the report.\n\n| Value | Description |\n| ----- | ----------- |\n| `completed` | Include payments that completed successfully. |\n| `failed` | Include payments that failed during processing. |\n| `declined` | Include payments rejected by the issuer or payment flow. |\n| `cancelled` | Include payments cancelled before completion. |\n\nIf not provided, payments in all states will be included in the report.',
  },
)

export type ReportRunPaymentsEntityStates = Static<typeof ReportRunPaymentsEntityStatesSchema>

export const ReportRunPaymentsFilterSchema = Type.Object(
  {
    from: ReportRunFromSchema,
    to: ReportRunToSchema,
    entity_states: Type.Optional(ReportRunPaymentsEntityStatesSchema),
  },
  {
    ref: 'Report-Run-Payments-Filter',
    description:
      'Filtering parameters to be applied to the report.\n\n:::note\nFor `payments_report`, `from` and `to` are evaluated against the payment `created_date`. The `captured_date` column is returned data and does not change the filter key.\n:::',
  },
)

export type ReportRunPaymentsFilter = Static<typeof ReportRunPaymentsFilterSchema>

export const ReportRunPaymentsOptionsSchema = Type.Object(
  {
    timezone: Type.Optional(ReportRunTimezoneSchema),
    columns: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('payment_id'),
          Type.Literal('type'),
          Type.Literal('description'),
          Type.Literal('original_payment_id'),
          Type.Literal('order_id'),
          Type.Literal('state'),
          Type.Literal('reason'),
          Type.Literal('amount'),
          Type.Literal('currency'),
          Type.Literal('surcharge_amount'),
          Type.Literal('tip_amount'),
          Type.Literal('refunded_amount'),
          Type.Literal('created_date'),
          Type.Literal('captured_date'),
          Type.Literal('merchant_order_ext_ref'),
          Type.Literal('payment_method'),
          Type.Literal('location_id'),
          Type.Literal('customer_id'),
          Type.Literal('customer_card_number'),
          Type.Literal('customer_card_country'),
          Type.Literal('customer_card_brand'),
          Type.Literal('customer_card_type'),
          Type.Literal('customer_card_category'),
          Type.Literal('customer_email'),
          Type.Literal('fee_amount'),
          Type.Literal('fee_currency'),
        ]),
        {
          description:
            "Names of the columns to be included in the report.\n\nIf the `columns` parameter is not defined in the request, all available columns will be included in the report. An empty array will return an error.\n\nAvailable columns:\n\n  | Column name | Description |\n  | ----------- | ----------- |\n  | `payment_id` | Unique identifier of the payment. |\n  | `type` | Category of the payment row, indicating whether the row represents a payment attempt or a refund. For the full list of returned values, see [Download report file](https://developer.revolut.com/docs/api/merchant#download-report-file). |\n  | `description` | Description of the payment. |\n  | `original_payment_id` | For refunds, the unique identifier of the original payment. |\n  | `order_id` | Unique identifier of the order associated with the payment. |\n  | `state` | Lifecycle state of the payment. For the full list of returned values, see [Download report file](https://developer.revolut.com/docs/api/merchant#download-report-file). |\n  | `reason` | Reason for a failed or declined payment, for example: `Insufficient Funds`. |\n  | `amount` | Total amount of the payment. |\n  | `currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the payment. |\n  | `surcharge_amount` | Surcharge amount applied to the payment, if any. |\n  | `tip_amount` | Tip amount included in the payment, if any. |\n  | `refunded_amount` | Amount refunded for the payment. |\n  | `created_date` | Date and time the payment was created. |\n  | `captured_date` | Date and time the payment was captured. Empty when the payment has not been captured. |\n  | `merchant_order_ext_ref` | Merchant's order reference. The value of the `merchant_order_data.reference` field set when the order was created. |\n  | `payment_method` | Payment method used, for example: `CARD` or `PAY_WITH_REVOLUT`. |\n  | `location_id` | Unique identifier of the location where the payment was made. |\n  | `customer_id` | Unique identifier of the customer. |\n  | `customer_card_number` | Masked card number used for the payment. |\n  | `customer_card_country` | Country of the card used for the payment, as an [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code. |\n  | `customer_card_brand` | Card brand used for the payment, for example: `VISA` or `MASTERCARD_DEBIT`. |\n  | `customer_card_type` | Card funding type of the card used for the payment. For the full list of returned values, see [Download report file](https://developer.revolut.com/docs/api/merchant#download-report-file). |\n  | `customer_card_category` | Card commercial category. Values: `consumer` (personal card) and `commercial` (business or corporate card). |\n  | `customer_email` | Email address of the customer. |\n  | `fee_amount` | Total fee amount charged for the payment. |\n  | `fee_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the fee. |",
          examples: [['payment_id', 'type', 'state', 'amount', 'currency']],
        },
      ),
    ),
  },
  { ref: 'Report-Run-Payments-Options', description: 'Further options to customise the report.' },
)

export type ReportRunPaymentsOptions = Static<typeof ReportRunPaymentsOptionsSchema>

export const ReportRunPaymentsReportSchema = Type.Object(
  {
    filter: ReportRunPaymentsFilterSchema,
    format: ReportRunFormatSchema,
    type: ReportRunTypeSchema,
    options: Type.Optional(ReportRunPaymentsOptionsSchema),
  },
  {
    ref: 'Report-Run-Payments-Report',
    description:
      'A payments report contains all the query information for generating reports of payments associated with a Merchant account, including failed and declined payments.',
  },
)

export type ReportRunPaymentsReport = Static<typeof ReportRunPaymentsReportSchema>

export const ReportRunPayoutFilterSchema = Type.Object(
  { payout_id: PayoutIdSchema },
  {
    ref: 'Report-Run-Payout-Filter',
    description: 'Filtering parameters to be applied to the report.',
  },
)

export type ReportRunPayoutFilter = Static<typeof ReportRunPayoutFilterSchema>

export const ReportRunPayoutOptionsSchema = Type.Object(
  {
    timezone: Type.Optional(ReportRunTimezoneSchema),
    columns: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('created_date'),
          Type.Literal('completed_date'),
          Type.Literal('payout_affected_date'),
          Type.Literal('affected_payout_amount'),
          Type.Literal('transaction_id'),
          Type.Literal('order_id'),
          Type.Literal('dispute_id'),
          Type.Literal('merchant_order_reference'),
          Type.Literal('type'),
          Type.Literal('related_icpp_charge_id'),
          Type.Literal('transaction_amount'),
          Type.Literal('transaction_currency'),
          Type.Literal('billing_amount'),
          Type.Literal('billing_currency'),
          Type.Literal('state'),
          Type.Literal('original_transaction_id'),
          Type.Literal('original_transaction_amount'),
          Type.Literal('original_transaction_currency'),
          Type.Literal('original_order_id'),
          Type.Literal('original_order_channel'),
          Type.Literal('original_merchant_order_reference'),
          Type.Literal('fee_amount'),
          Type.Literal('fee_currency'),
          Type.Literal('settlement_amount'),
          Type.Literal('settlement_currency'),
          Type.Literal('location_id'),
          Type.Literal('location_name'),
          Type.Literal('submerchant_id'),
          Type.Literal('payout_transfer_reference'),
          Type.Literal('payout_total_amount'),
          Type.Literal('payout_date'),
        ]),
        {
          description:
            "Names of the columns to be included in the report.\n\nIf the `columns` parameter is not defined in the request, all available columns will be included in the report. An empty array will return an error.\n\nAvailable columns:\n\n  | Column name | Description |\n  | ----------- | ----------- |\n  | `created_date` | Date and time the transaction was created. |\n  | `completed_date` | Date and time the transaction was completed. |\n  | `payout_affected_date` | Date and time the payout was affected by this transaction. |\n  | `affected_payout_amount` | Boolean flag indicating whether this transaction contributed to the payout amount (`true`) or not (`false`). Despite the name, this is not a monetary value. |\n  | `transaction_id` | Unique identifier of the transaction. |\n  | `order_id` | Unique identifier of the order associated with the transaction. |\n  | `dispute_id` | Unique identifier of the dispute associated with a chargeback or chargeback reversal transaction. Empty for rows not related to a dispute. |\n  | `merchant_order_reference` | Merchant's order reference. The value of the `merchant_order_data.reference` field set when the order was created. |\n  | `type` | Type of the payout-related ledger event the row represents. For the full list of returned values, see [Download report file](https://developer.revolut.com/docs/api/merchant#download-report-file). |\n  | `related_icpp_charge_id` | Unique identifier of the IC++ charge related to the transaction, if applicable. |\n  | `transaction_amount` | Amount of the transaction in the transaction currency. |\n  | `transaction_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the transaction. |\n  | `billing_amount` | Amount of the transaction in the billing currency. |\n  | `billing_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the billing amount. |\n  | `state` | State of the transaction. Possible values: `COMPLETED`, `PENDING`, `REVERTED`, `DECLINED`, `FAILED`. For `Irreducible balance hold` type transactions, only `PENDING` and `REVERTED` are possible. |\n  | `original_transaction_id` | Unique identifier of the original transaction. For refunds, references the transaction being refunded. |\n  | `original_transaction_amount` | Amount of the original transaction. |\n  | `original_transaction_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the original transaction. |\n  | `original_order_id` | Unique identifier of the original order. For refunds, references the order being refunded. |\n  | `original_order_channel` | Channel through which the original order was created. |\n  | `original_merchant_order_reference` | Merchant's order reference for the original order. The value of the `merchant_order_data.reference` field set when the original order was created. |\n  | `fee_amount` | Total fee amount charged for the transaction. |\n  | `fee_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the fee. |\n  | `settlement_amount` | Total amount settled on the merchant's account. |\n  | `settlement_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the settled amount. |\n  | `location_id` | Unique identifier of the location associated with the transaction. |\n  | `location_name` | Name of the location associated with the transaction. |\n  | `submerchant_id` | Unique identifier of the submerchant associated with the transaction. |\n  | `payout_transfer_reference` | Reference of the bank transfer for this payout. This value is the same across all rows in the report, as each report covers a single payout. |\n  | `payout_total_amount` | Total amount of this payout. This value is the same across all rows in the report, as each report covers a single payout. |\n  | `payout_date` | Date and time the payout covered by this report was created. This value is the same across all rows in the report, as each report covers a single payout. |",
          examples: [['transaction_id', 'type', 'transaction_amount', 'transaction_currency']],
        },
      ),
    ),
  },
  { ref: 'Report-Run-Payout-Options', description: 'Further options to customise the report.' },
)

export type ReportRunPayoutOptions = Static<typeof ReportRunPayoutOptionsSchema>

export const ReportRunPayoutReportSchema = Type.Object(
  {
    filter: ReportRunPayoutFilterSchema,
    format: ReportRunFormatSchema,
    type: ReportRunTypeSchema,
    options: Type.Optional(ReportRunPayoutOptionsSchema),
  },
  {
    ref: 'Report-Run-Payout-Report',
    description:
      'A payout statement report contains all the query information for generating reports of a selected payout associated with a Merchant account.',
  },
)

export type ReportRunPayoutReport = Static<typeof ReportRunPayoutReportSchema>

export const IcppChargeIdSchema = Type.String({
  ref: 'Icpp-Charge-Id',
  format: 'uuid',
  description:
    'Permanent ID of of the IC++ fee related to a payout transaction.\n\nThis ID can be obtained from the `related_icpp_charge_id` column of a payout statement report.',
})

export type IcppChargeId = Static<typeof IcppChargeIdSchema>

export const ReportRunIcppFilterSchema = Type.Object(
  { icpp_charge_id: IcppChargeIdSchema },
  {
    ref: 'Report-Run-Icpp-Filter',
    description: 'Filtering parameters to be applied to the report.',
  },
)

export type ReportRunIcppFilter = Static<typeof ReportRunIcppFilterSchema>

export const ReportRunIcppOptionsSchema = Type.Object(
  {
    timezone: Type.Optional(ReportRunTimezoneSchema),
    columns: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('id'),
          Type.Literal('created_at'),
          Type.Literal('operation'),
          Type.Literal('amount'),
          Type.Literal('currency'),
          Type.Literal('settlement_amount'),
          Type.Literal('settlement_currency'),
          Type.Literal('payment_method'),
          Type.Literal('card_scheme'),
          Type.Literal('card_funding'),
          Type.Literal('order_description'),
          Type.Literal('order_merchant_external_ref'),
          Type.Literal('original_operation_id'),
          Type.Literal('acquiring_fee_amount'),
          Type.Literal('card_interchange_fee_amount'),
          Type.Literal('card_scheme_fee_amount'),
          Type.Literal('card_type'),
          Type.Literal('order_channel'),
          Type.Literal('card_country'),
        ]),
        {
          description:
            "Names of the columns to be included in the report.\n\nIf the `columns` parameter is not defined in the request, all available columns will be included in the report. An empty array will return an error.\n\nAvailable columns:\n\n  | Column name | Description |\n  | ----------- | ----------- |\n  | `id` | Unique identifier of the payment. |\n  | `created_at` | Date and time the payment was created. |\n  | `operation` | IC++ transaction type. Values: `SALE` (payment sale), `REFUND` (refund), and `DISPUTE` (dispute-related transaction). |\n  | `amount` | Transaction amount. |\n  | `currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the transaction. |\n  | `settlement_amount` | Amount settled on the merchant's account. |\n  | `settlement_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the settled amount. |\n  | `payment_method` | Payment method used for the transaction. Returns `REVOLUT_PAY` for Revolut Pay payments, or the card scheme name for card payments. |\n  | `card_scheme` | Card BIN scheme. |\n  | `card_funding` | Card funding type, for example: `DEBIT` or `PREPAID`. |\n  | `order_description` | Description of the order. |\n  | `order_merchant_external_ref` | Merchant's order reference. The value of the `merchant_order_data.reference` field set when the order was created. |\n  | `original_operation_id` | Unique identifier of the related original transaction. |\n  | `acquiring_fee_amount` | IC++ acquiring markup fee component. |\n  | `card_interchange_fee_amount` | Interchange fee component. Omitted for Revolut Pay transactions. |\n  | `card_scheme_fee_amount` | Card scheme fee component. Omitted for Revolut Pay transactions. |\n  | `card_type` | Card commercial category. Values: `COMMERCIAL` (business or corporate card) and `CONSUMER` (personal card). |\n  | `order_channel` | Channel through which the order was created. |\n  | `card_country` | Country of the card, as an [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code. |",
          examples: [
            [
              'id',
              'operation',
              'acquiring_fee_amount',
              'card_interchange_fee_amount',
              'card_scheme_fee_amount',
            ],
          ],
        },
      ),
    ),
  },
  { ref: 'Report-Run-Icpp-Options', description: 'Further options to customise the report.' },
)

export type ReportRunIcppOptions = Static<typeof ReportRunIcppOptionsSchema>

export const ReportRunIcppReportSchema = Type.Object(
  {
    filter: ReportRunIcppFilterSchema,
    format: ReportRunFormatSchema,
    type: ReportRunTypeSchema,
    options: Type.Optional(ReportRunIcppOptionsSchema),
  },
  {
    ref: 'Report-Run-Icpp-Report',
    description:
      'A IC++ fee breakdown report contains all the query information for generating reports of fees for each IC++ transaction related to a payout.',
  },
)

export type ReportRunIcppReport = Static<typeof ReportRunIcppReportSchema>

export const ReportRunSchema = Type.Object(
  {
    report_run_id: Type.String({
      format: 'uuid',
      description:
        'Unique ID used for accessing report details. Use this to check report generation status.',
    }),
    status: Type.Union(
      [
        Type.Literal('processing'),
        Type.Literal('completed'),
        Type.Literal('failed'),
        Type.Literal('expired'),
      ],
      {
        description:
          'Current status of the report run.\n\n| Value | Description |\n| ----- | ----------- |\n| `processing` | Report generation is still in progress. |\n| `completed` | Report generation finished successfully and the file is available to download for 24 hours via `file_url`. |\n| `failed` | Report generation failed and no report file is available. |\n| `expired` | Report generation previously completed, but the 24-hour file availability window has elapsed and the file can no longer be downloaded. |',
      },
    ),
    file_url: Type.Optional(
      Type.String({
        description:
          'Use this link to download the report file. Available only when `status` is `completed`, and only for 24 hours after report generation finishes.',
      }),
    ),
  },
  {
    ref: 'Report-Run',
    description:
      'The `ReportRunDetails` object contains all information associated with a specific report run, identified by the `report_run_id`.',
  },
)

export type ReportRun = Static<typeof ReportRunSchema>

export const ReportRunCsvSettlementSchema = Type.Object(
  {
    transaction_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Unique identifier of the ledger transaction in the core settlement system. Matches `transaction_id` in the payout statement report for the same event. Not the same as `payment_id` in the payments report — a payment and its resulting ledger transaction have different UUIDs. Use `order_id` to cross-reference with the payments report.',
      }),
    ),
    order_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Unique identifier of the order. An order is the top-level entity that groups one or more payment attempts against it. `order_id` is consistent across all report types and can be used to cross-reference between the payments report and the settlement or payout reports.',
      }),
    ),
    original_order_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          "For refunds and chargebacks, the order ID of the original payment that this transaction reverses. Refunds and chargebacks create their own order in the system, so `order_id` refers to the refund or chargeback order while `original_order_id` points back to the original payment's order. For settlement transactions, matches `order_id`.",
      }),
    ),
    started_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "Date and time the row's source record was started. For payment rows, this is the payment start timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction start timestamp. This displayed value is separate from the report filter timeframe.",
      }),
    ),
    updated_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "Date and time the row's source record was last updated. For payment rows, this is the payment update timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction update timestamp. This displayed value is separate from the report filter timeframe.",
      }),
    ),
    completed_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "Date and time the row's source record was completed. For payment rows, this is the payment completion timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction completion timestamp. This displayed value is separate from the report filter timeframe.",
      }),
    ),
    payment_created_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Payment authorisation or creation timestamp for rows linked to a payment, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) UTC date-time format. Empty for refunds and non-payment-related rows where no payment timestamp applies. This displayed value is separate from the report filter timeframe.',
      }),
    ),
    payment_captured_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Payment capture timestamp for rows linked to a captured payment, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) UTC date-time format. Empty for refunds, non-payment-related rows, or payments not captured. This displayed value is separate from the report filter timeframe.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('SETTLEMENT'),
          Type.Literal('REFUND'),
          Type.Literal('CHARGEBACK'),
          Type.Literal('CHARGEBACK_REVERSAL'),
        ],
        {
          description:
            'Type of the settlement report row.\n\nA partial-settlement is represented by separate `SETTLEMENT` and `REFUND` rows instead of a dedicated type.\n\n| Value | Description |\n| ----- | ----------- |\n| `SETTLEMENT` | Settlement of a payment into the merchant balance. |\n| `REFUND` | Refund entry reducing the merchant balance. |\n| `CHARGEBACK` | Dispute withdrawal entry reducing the merchant balance. |\n| `CHARGEBACK_REVERSAL` | Reversal of a previous chargeback, restoring funds to the merchant balance. |',
        },
      ),
    ),
    state: Type.Optional(Type.String({ description: 'State of the transaction.' })),
    description: Type.Optional(Type.String({ description: 'Description of the order.' })),
    merchant_order_ext_ref: Type.Optional(
      Type.String({
        description:
          "Merchant's order reference. The value of the `merchant_order_data.reference` field set when the order was created.",
      }),
    ),
    customer_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique identifier of the customer related to an order.',
      }),
    ),
    amount: Type.Optional(Type.Number({ description: 'Total amount of the order.' })),
    currency: Type.Optional(
      Type.String({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code that represents the currency of the order.',
        examples: ['GBP'],
      }),
    ),
    settlement_amount: Type.Optional(
      Type.Number({ description: "Total amount settled on the merchant's account." }),
    ),
    settlement_currency: Type.Optional(
      Type.String({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code that represents the currency of the settled amount.',
        examples: ['GBP'],
      }),
    ),
    payment_method: Type.Optional(
      Type.String({
        description: 'Type of the payment method the customer used to pay for the order.',
        examples: ['CARD'],
      }),
    ),
    fee_amount: Type.Optional(
      Type.Number({
        description:
          'Total fee amount applied to the order, aggregated across all fee components (acquiring markup + interchange + scheme fees).',
      }),
    ),
    fee_currency: Type.Optional(
      Type.String({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code that represents the currency of the total fee.',
        examples: ['GBP'],
      }),
    ),
    processing_fee_amount: Type.Optional(
      Type.Number({
        description:
          "Acquiring markup fee only — a subset of `fee_amount`. Represents Revolut's service fee, excluding interchange and scheme fees.",
      }),
    ),
    processing_fee_currency: Type.Optional(
      Type.String({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code that represents the currency of the acquiring markup fee.',
        examples: ['GBP'],
      }),
    ),
    browser_url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The URL where the customer initiated the payment.',
      }),
    ),
    location_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique identifier of the location related to the transaction.',
      }),
    ),
  },
  {
    ref: 'Report-Run-Csv-Settlement',
    description:
      "CSV output for `settlement_report`. Contains settled transactions associated with a Merchant account.\n\nThe first row is a header row with column names. Subsequent rows contain transaction data, one row per transaction.\n\nA partial-settlement is represented by separate `SETTLEMENT` and `REFUND` rows instead of a dedicated type.\n\n:::note\nThe actual response is a raw `text/csv` string. The object schema below is a documentation convention only: OpenAPI's schema language (JSON Schema) describes JSON data shapes and has no native construct for typed CSV columns, so each property here corresponds to a CSV column header rather than a JSON field.\n:::",
  },
)

export type ReportRunCsvSettlement = Static<typeof ReportRunCsvSettlementSchema>

export const ReportRunCsvCustomSchema = Type.Object(
  {
    transaction_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Unique identifier of the ledger transaction in the core settlement system. Matches `transaction_id` in the settlement and payout reports for the same event. Not the same as `payment_id` in the payments report — a payment and its resulting ledger transaction have different UUIDs. Use `order_id` to cross-reference with the payments report.',
      }),
    ),
    related_transaction_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'For refund and chargeback transactions, the ledger transaction ID of the original payment that this transaction reverses. Corresponds to `original_transaction_id` in the payout statement report.',
      }),
    ),
    transaction_description: Type.Optional(
      Type.String({ description: 'Description of the transaction.' }),
    ),
    order_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Unique identifier of the order. An order is the top-level entity that groups one or more payment attempts against it. `order_id` is consistent across all report types and can be used to cross-reference between the payments report and the settlement or payout reports.',
      }),
    ),
    original_order_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          "For refunds and chargebacks, the order ID of the original payment that this transaction reverses. Refunds and chargebacks create their own order in the system, so `order_id` refers to the refund or chargeback order while `original_order_id` points back to the original payment's order. For settlement transactions, matches `order_id`.",
      }),
    ),
    original_order_ext_ref: Type.Optional(
      Type.String({
        description: "Merchant's order identifier of the original order for external reference.",
      }),
    ),
    order_description: Type.Optional(Type.String({ description: 'Description of the order.' })),
    order_channel: Type.Optional(
      Type.String({
        description:
          'Channel through which the order was created.\n\nThe value depends on the order source and integration. It may reflect platform-specific or externally provided values, so the set of returned values should not be treated as a fixed enum.',
      }),
    ),
    order_customer_note: Type.Optional(
      Type.String({ description: 'Note added by the customer at the time of the order.' }),
    ),
    order_tip_amount: Type.Optional(
      Type.Number({ description: 'Tip amount set at the order level.' }),
    ),
    order_created_by: Type.Optional(
      Type.String({ description: 'Identifier of the user who created the order.' }),
    ),
    payment_initiated_by: Type.Optional(
      Type.String({ description: 'Identifier of who initiated the payment.' }),
    ),
    order_line_items: Type.Optional(
      Type.String({ description: 'Line items included in the order, if any.' }),
    ),
    payout_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Unique identifier of the payout that this transaction contributed to. Use to cross-reference with the payout statement report.',
      }),
    ),
    payout_reference: Type.Optional(
      Type.String({
        description: 'Reference of the payout transfer associated with the transaction.',
      }),
    ),
    invoice_reference: Type.Optional(
      Type.String({ description: 'Invoice reference associated with the order, if any.' }),
    ),
    dispute_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique identifier of the dispute, if applicable.',
      }),
    ),
    account_id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Unique identifier of the merchant account.' }),
    ),
    account_balance: Type.Optional(
      Type.Number({ description: 'Account balance at the time of the transaction.' }),
    ),
    started_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "Date and time the row's source record was started. For payment rows, this is the payment start timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction start timestamp. This displayed value is separate from the report filter timeframe.",
      }),
    ),
    created_date: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date and time the order was created.' }),
    ),
    updated_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "Date and time the row's source record was last updated. For payment rows, this is the payment update timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction update timestamp. This displayed value is separate from the report filter timeframe.",
      }),
    ),
    completed_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "Date and time the row's source record was completed. For payment rows, this is the payment completion timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction completion timestamp. This displayed value is separate from the report filter timeframe.",
      }),
    ),
    payment_created_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Payment authorisation or creation timestamp for rows linked to a payment, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) UTC date-time format. Empty for refunds and non-payment-related rows where no payment timestamp applies. This displayed value is separate from the report filter timeframe.',
      }),
    ),
    payment_captured_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Payment capture timestamp for rows linked to a captured payment, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) UTC date-time format. Empty for refunds, non-payment-related rows, or payments not captured. This displayed value is separate from the report filter timeframe.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('SETTLEMENT'),
          Type.Literal('RESERVE'),
          Type.Literal('REFUND'),
          Type.Literal('TOPUP'),
          Type.Literal('TOPUP_RETURN'),
          Type.Literal('CHARGEBACK'),
          Type.Literal('CHARGEBACK_REVERSAL'),
          Type.Literal('CREDIT_REIMBURSEMENT'),
          Type.Literal('FEE'),
          Type.Literal('PAYOUT'),
          Type.Literal('TRANSFER'),
          Type.Literal('REVOLUT_REFUND'),
          Type.Literal('REVOLUT_FEE'),
          Type.Literal('WRITE_OFF'),
          Type.Literal('CHARGE'),
        ],
        {
          description:
            'Type of the transaction.\n\n| Value | Description |\n| ----- | ----------- |\n| `SETTLEMENT` | Settlement of a payment into the merchant balance. |\n| `RESERVE` | Reserve entry holding funds on the merchant balance. |\n| `REFUND` | Refund entry reducing the merchant balance. |\n| `TOPUP` | Balance top-up entry. |\n| `TOPUP_RETURN` | Reversal of a top-up entry. |\n| `CHARGEBACK` | Dispute withdrawal from the merchant balance. |\n| `CHARGEBACK_REVERSAL` | Reversal of a previous chargeback. |\n| `CREDIT_REIMBURSEMENT` | Credit reimbursement entry. |\n| `FEE` | Fee charged against the merchant balance. |\n| `PAYOUT` | Payout-related ledger entry. |\n| `TRANSFER` | Balance transfer entry. |\n| `REVOLUT_REFUND` | Refund-related entry specific to Revolut internal flows. |\n| `REVOLUT_FEE` | Fee-related entry specific to Revolut internal flows. |\n| `WRITE_OFF` | Write-off entry. |\n| `CHARGE` | Charge entry posted to the merchant balance. |',
        },
      ),
    ),
    legacy_type: Type.Optional(
      Type.String({ description: 'Legacy type value for backwards compatibility.' }),
    ),
    state: Type.Optional(Type.String({ description: 'State of the transaction.' })),
    description: Type.Optional(Type.String({ description: 'Description of the transaction.' })),
    merchant_order_ext_ref: Type.Optional(
      Type.String({
        description:
          "Merchant's order reference. The value of the `merchant_order_data.reference` field set when the order was created.",
      }),
    ),
    customer_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique identifier of the customer related to the order.',
      }),
    ),
    amount: Type.Optional(Type.Number({ description: 'Total amount of the order.' })),
    currency: Type.Optional(
      Type.String({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the order.',
        examples: ['GBP'],
      }),
    ),
    settlement_amount: Type.Optional(
      Type.Number({ description: "Total amount settled on the merchant's account." }),
    ),
    settlement_currency: Type.Optional(
      Type.String({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the settled amount.',
        examples: ['GBP'],
      }),
    ),
    exchange_rate: Type.Optional(
      Type.Number({ description: 'Exchange rate applied if currency conversion occurred.' }),
    ),
    refunded_amount: Type.Optional(Type.Number({ description: 'Amount refunded for the order.' })),
    statement_descriptor: Type.Optional(
      Type.String({ description: "Statement descriptor shown on the customer's bank statement." }),
    ),
    tip_amount: Type.Optional(
      Type.Number({ description: 'Tip amount included in the transaction.' }),
    ),
    surcharge_amount: Type.Optional(
      Type.Number({
        description:
          'Surcharge amount applied to the transaction. Omitted when no surcharge applies.',
      }),
    ),
    order_surcharge_amount: Type.Optional(
      Type.Number({ description: 'Surcharge amount set at the order level.' }),
    ),
    terminal_hardware_id: Type.Optional(
      Type.String({
        description: 'Identifier of the card reader hardware used, for in-person payments.',
      }),
    ),
    customer_name: Type.Optional(Type.String({ description: 'Name of the customer.' })),
    customer_email: Type.Optional(
      Type.String({ format: 'email', description: 'Email address of the customer.' }),
    ),
    customer_card_number: Type.Optional(
      Type.String({
        description: 'Masked card number used for the payment.',
        examples: ['492942******5709'],
      }),
    ),
    customer_card_brand: Type.Optional(
      Type.String({
        description:
          'Card brand used for the payment. Derived from BIN data. Example values include `VISA`, `MASTERCARD`, `MASTERCARD_DEBIT`, `MAESTRO`, `AMEX`, `DINERS`, `DISCOVER`, `JCB`.',
        examples: ['VISA'],
      }),
    ),
    customer_card_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEBIT'),
          Type.Literal('CREDIT'),
          Type.Literal('PREPAID'),
          Type.Literal('DEFERRED_DEBIT'),
          Type.Literal('CHARGE'),
        ],
        {
          description:
            'Card funding type.\n\n| Value | Description |\n| ----- | ----------- |\n| `DEBIT` | Debit card. |\n| `CREDIT` | Credit card. |\n| `PREPAID` | Prepaid card. |\n| `DEFERRED_DEBIT` | Deferred debit card. |\n| `CHARGE` | Charge card. |',
        },
      ),
    ),
    customer_card_category: Type.Optional(
      Type.Union([Type.Literal('consumer'), Type.Literal('commercial')], {
        description:
          'Card commercial category.\n\n| Value | Description |\n| ----- | ----------- |\n| `consumer` | Personal card. |\n| `commercial` | Business or corporate card. |',
      }),
    ),
    payment_method: Type.Optional(
      Type.String({
        description: 'Payment method the customer used to pay for the order.',
        examples: ['CARD'],
      }),
    ),
    fee_amount: Type.Optional(
      Type.Number({
        description:
          'Total fee amount applied to the order, aggregated across all fee components (acquiring markup + interchange + scheme fees).',
      }),
    ),
    fee_currency: Type.Optional(
      Type.String({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the total fee.',
        examples: ['GBP'],
      }),
    ),
    processing_fee_amount: Type.Optional(
      Type.Number({
        description:
          "Acquiring markup fee only — a subset of `fee_amount`. Represents Revolut's service fee, excluding interchange and scheme fees.",
      }),
    ),
    processing_fee_currency: Type.Optional(
      Type.String({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the acquiring markup fee.',
        examples: ['GBP'],
      }),
    ),
    fx_fee_amount: Type.Optional(
      Type.Number({ description: 'Foreign exchange fee amount, if applicable.' }),
    ),
    fx_fee_currency: Type.Optional(
      Type.String({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the FX fee.',
        examples: ['GBP'],
      }),
    ),
    browser_url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The URL where the customer initiated the payment.',
      }),
    ),
    beneficiary_name: Type.Optional(
      Type.String({ description: 'Name of the beneficiary, for bank transfer payments.' }),
    ),
    beneficiary_account_number: Type.Optional(
      Type.String({
        description: 'Account number of the beneficiary, for bank transfer payments.',
      }),
    ),
    location_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique identifier of the location related to the transaction.',
      }),
    ),
    location_name: Type.Optional(
      Type.String({ description: 'Name of the location related to the transaction.' }),
    ),
    order_custom_field_name: Type.Optional(
      Type.String({ description: 'Name of a custom field set on the order.' }),
    ),
    order_custom_field_value: Type.Optional(
      Type.String({ description: 'Value of a custom field set on the order.' }),
    ),
    offline_payment_state: Type.Optional(
      Type.String({ description: 'State of an offline payment, if applicable.' }),
    ),
    order_authorisation_type: Type.Optional(
      Type.String({
        description: 'Authorisation type of the order, for example `FULL` or `PRE_AUTH`.',
      }),
    ),
  },
  {
    ref: 'Report-Run-Csv-Custom',
    description:
      "CSV output for `custom_report` report type. Contains settled and processing transactions with a configurable set of columns.\n\nThe first row is a header row with column names. Subsequent rows contain transaction data, one row per transaction.\n\nThe columns included in the response depend on the `options.columns` list specified in the request. If no columns list was provided, all available columns are included.\n\nCustom metadata columns can also be requested using the `metadata.` prefix, for example `metadata.custom_attribute`.\n\n:::note\nThe actual response is a raw `text/csv` string. The object schema below is a documentation convention only: OpenAPI's schema language (JSON Schema) describes JSON data shapes and has no native construct for typed CSV columns, so each property here corresponds to a CSV column header rather than a JSON field.\n:::",
  },
)

export type ReportRunCsvCustom = Static<typeof ReportRunCsvCustomSchema>

export const ReportRunCsvPaymentsSchema = Type.Object(
  {
    payment_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Unique identifier of the payment attempt in the acquiring system. Corresponds to `id` in the IC++ fee breakdown report for the same payment. Not the same as `transaction_id` in the settlement or payout reports — a payment and its resulting ledger transaction have different UUIDs. Use `order_id` to cross-reference with the settlement or payout reports.',
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('PAYMENT'), Type.Literal('REFUND')], {
        description:
          'Type of the payment.\n\n| Value | Description |\n| ----- | ----------- |\n| `PAYMENT` | A payment attempt made against the order. |\n| `REFUND` | A refund record reversing a previously completed payment. |',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Description of the payment.' })),
    original_payment_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'For refunds, the acquiring ID of the original payment that this record reverses. Corresponds to `payment_id` on the original payment row. Populated only when `type` is `REFUND`.',
      }),
    ),
    order_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Unique identifier of the order associated with this payment. An order can have multiple payment attempts — for example, a retry after a declined payment. Use `order_id` to cross-reference with the settlement or payout reports.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMPLETED'),
          Type.Literal('FAILED'),
          Type.Literal('DECLINED'),
          Type.Literal('CANCELLED'),
          Type.Literal('PROCESSING'),
        ],
        {
          description:
            'State of the payment.\n\n| Value | Description |\n| ----- | ----------- |\n| `COMPLETED` | The payment completed successfully. |\n| `FAILED` | The payment failed during processing. |\n| `DECLINED` | The payment was rejected by the issuer or payment flow. |\n| `CANCELLED` | The payment was cancelled before completion. |\n| `PROCESSING` | The payment is still being processed. |',
        },
      ),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'Reason code for a failed or declined payment. Present only when `state` is `FAILED` or `DECLINED`.\n\nExample values: `INSUFFICIENT_FUNDS`, `DO_NOT_HONOUR`, `EXPIRED_CARD`, `INVALID_CVV`, `THREE_DS_CHALLENGE_FAILED`, `SUSPECTED_FRAUD`, `LOST_CARD`, `STOLEN_CARD`, `TECHNICAL_ERROR`.',
      }),
    ),
    amount: Type.Optional(Type.Number({ description: 'Total amount of the payment.' })),
    currency: Type.Optional(
      Type.String({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the payment.',
        examples: ['GBP'],
      }),
    ),
    surcharge_amount: Type.Optional(
      Type.Number({
        description:
          'Surcharge amount applied to the payment. Empty when no surcharge applies — this field is empty, not set to `0`.',
      }),
    ),
    tip_amount: Type.Optional(
      Type.Number({ description: 'Tip amount included in the payment, if any.' }),
    ),
    refunded_amount: Type.Optional(
      Type.Number({ description: 'Amount refunded for the payment.' }),
    ),
    created_date: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date and time the payment was created.' }),
    ),
    captured_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Date and time the payment was captured, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) UTC date-time format. Empty when the payment has not been captured.',
      }),
    ),
    merchant_order_ext_ref: Type.Optional(
      Type.String({
        description:
          "Merchant's order reference. The value of the `merchant_order_data.reference` field set when the order was created.",
      }),
    ),
    payment_method: Type.Optional(
      Type.String({ description: 'Payment method used.', examples: ['CARD'] }),
    ),
    location_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique identifier of the location where the payment was made.',
      }),
    ),
    customer_id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Unique identifier of the customer.' }),
    ),
    customer_card_number: Type.Optional(
      Type.String({
        description: 'Masked card number used for the payment.',
        examples: ['492942******5709'],
      }),
    ),
    customer_card_country: Type.Optional(
      Type.String({
        description:
          'Country of the card used for the payment, as an [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.',
        examples: ['GB'],
      }),
    ),
    customer_card_brand: Type.Optional(
      Type.String({
        description:
          'Card brand used for the payment. Derived from BIN data. Example values include `VISA`, `MASTERCARD`, `MASTERCARD_DEBIT`, `MAESTRO`, `AMEX`, `DINERS`, `DISCOVER`, `JCB`.',
        examples: ['VISA'],
      }),
    ),
    customer_card_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEBIT'),
          Type.Literal('CREDIT'),
          Type.Literal('PREPAID'),
          Type.Literal('DEFERRED_DEBIT'),
          Type.Literal('CHARGE'),
        ],
        {
          description:
            'Card funding type.\n\n| Value | Description |\n| ----- | ----------- |\n| `DEBIT` | Debit card. |\n| `CREDIT` | Credit card. |\n| `PREPAID` | Prepaid card. |\n| `DEFERRED_DEBIT` | Deferred debit card. |\n| `CHARGE` | Charge card. |',
        },
      ),
    ),
    customer_card_category: Type.Optional(
      Type.Union([Type.Literal('consumer'), Type.Literal('commercial')], {
        description:
          'Card commercial category.\n\n| Value | Description |\n| ----- | ----------- |\n| `consumer` | Personal card. |\n| `commercial` | Business or corporate card. |',
      }),
    ),
    customer_email: Type.Optional(
      Type.String({ format: 'email', description: 'Email address of the customer.' }),
    ),
    fee_amount: Type.Optional(
      Type.Number({
        description:
          'Total fee amount charged for the payment. Omitted for failed and declined payments.',
      }),
    ),
    fee_currency: Type.Optional(
      Type.String({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the fee. Omitted for failed and declined payments.',
        examples: ['GBP'],
      }),
    ),
  },
  {
    ref: 'Report-Run-Csv-Payments',
    description:
      "CSV output for `payments_report` report type. Contains all payments including failed and declined ones.\n\nThe first row is a header row with column names. Subsequent rows contain payment data, one row per payment.\n\nFor failed and declined payments, `fee_amount` and `fee_currency` are omitted. For payments made without a card, card-related columns are omitted.\n\n:::note\nThe actual response is a raw `text/csv` string. The object schema below is a documentation convention only: OpenAPI's schema language (JSON Schema) describes JSON data shapes and has no native construct for typed CSV columns, so each property here corresponds to a CSV column header rather than a JSON field.\n:::",
  },
)

export type ReportRunCsvPayments = Static<typeof ReportRunCsvPaymentsSchema>

export const ReportRunCsvPayoutSchema = Type.Object(
  {
    created_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date and time the transaction was created.',
      }),
    ),
    completed_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date and time the transaction was completed.',
      }),
    ),
    payout_affected_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date and time the payout was affected by this transaction.',
      }),
    ),
    affected_payout_amount: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether this transaction contributed to the payout amount (`true`) or not (`false`).\n\n:::note\nDespite the name implying a monetary amount, this field is a boolean flag. The payout statement report only includes transactions where `affected_payout_amount` is `true` - transactions that did not affect the payout amount are excluded from the report.\n:::',
      }),
    ),
    transaction_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Unique identifier of the ledger transaction in the core settlement system. Matches `transaction_id` in the settlement report for the same event. Use `order_id` to cross-reference with the payments report.',
      }),
    ),
    order_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Unique identifier of the order associated with this transaction. Use `order_id` to cross-reference with the payments report or settlement report.',
      }),
    ),
    dispute_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Unique identifier of the dispute associated with a chargeback or chargeback reversal transaction. Empty for rows not related to a dispute.',
      }),
    ),
    merchant_order_reference: Type.Optional(
      Type.String({
        description:
          "Merchant's order reference. The value of the `merchant_order_data.reference` field set when the order was created.",
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('Settlement'),
          Type.Literal('Refund'),
          Type.Literal('External transfer money return'),
          Type.Literal('Topup'),
          Type.Literal('Topup Return'),
          Type.Literal('Customer dispute - withdrawal'),
          Type.Literal('Customer dispute - won'),
          Type.Literal('Transfer from linked pocket'),
          Type.Literal('Automatic negative balance recovery'),
          Type.Literal('Payout'),
          Type.Literal('Payout to an external account'),
          Type.Literal('Transfer from linked pocket with FX'),
          Type.Literal('Payout with FX'),
          Type.Literal('Money reserve block'),
          Type.Literal('Money reserve unblock'),
          Type.Literal('IC++ post-billing fee'),
          Type.Literal('Fee refund'),
          Type.Literal('Unrecognised transaction'),
          Type.Literal('Irreducible balance hold'),
        ],
        {
          description:
            'Type of the transaction.\n\n| Value | Description |\n| ----- | ----------- |\n| `Settlement` | Settlement of a payment into the merchant balance. |\n| `Refund` | Refund entry reducing the merchant balance. |\n| `External transfer money return` | Return of an external transfer entry. |\n| `Topup` | Balance top-up entry. |\n| `Topup Return` | Reversal of a top-up entry. |\n| `Customer dispute - withdrawal` | Chargeback or dispute withdrawal from the merchant balance. |\n| `Customer dispute - won` | Reversal of a previous dispute withdrawal. |\n| `Transfer from linked pocket` | Transfer from a linked balance pocket. |\n| `Automatic negative balance recovery` | Automatic recovery entry for a negative balance. |\n| `Payout` | Payout-related ledger entry. |\n| `Payout to an external account` | Transfer of payout funds to an external account. |\n| `Transfer from linked pocket with FX` | Transfer from a linked pocket involving FX conversion. |\n| `Payout with FX` | Payout-related entry involving FX conversion. |\n| `Money reserve block` | Reserve block entry withholding funds. |\n| `Money reserve unblock` | Release of previously blocked reserve funds. |\n| `IC++ post-billing fee` | IC++ fee charged after billing. |\n| `Fee refund` | Reversal of a previously charged fee. |\n| `Unrecognised transaction` | Transaction that does not map to a more specific category. |\n| `Irreducible balance hold` | Temporary hold on the irreducible balance amount during payout processing. Only `PENDING` and `REVERTED` states are possible - this transaction never reaches `COMPLETED` state because it represents a temporary hold, not an actual transfer. |\n\n:::note [Irreducible balance hold lifecycle]\nThese transactions appear in pairs across consecutive payouts:\n\n- A `PENDING` row at payout time represents the current hold. Its `transaction_amount` is negative (funds held).\n- A `REVERTED` row at payout time represents the release of a hold placed at the previous payout. Its `transaction_amount` is positive (funds released).\n\nBoth rows have `affected_payout_amount` set to `true` - the hold directly reduces the payout amount by the irreducible balance amount.\n\nIf the merchant has not configured an irreducible balance, no rows of this type will appear in the report.\n:::',
        },
      ),
    ),
    related_icpp_charge_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Unique identifier of the IC++ charge related to the transaction, if applicable.',
      }),
    ),
    transaction_amount: Type.Optional(
      Type.Number({ description: 'Amount of the transaction in the transaction currency.' }),
    ),
    transaction_currency: Type.Optional(
      Type.String({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the transaction.',
        examples: ['GBP'],
      }),
    ),
    billing_amount: Type.Optional(
      Type.Number({ description: 'Amount of the transaction in the billing currency.' }),
    ),
    billing_currency: Type.Optional(
      Type.String({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the billing amount.',
        examples: ['GBP'],
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMPLETED'),
          Type.Literal('PENDING'),
          Type.Literal('REVERTED'),
          Type.Literal('DECLINED'),
          Type.Literal('FAILED'),
        ],
        {
          description:
            'State of the transaction.\n\n| Value | Description |\n| ----- | ----------- |\n| `COMPLETED` | The transaction has completed successfully. |\n| `PENDING` | The transaction is pending. |\n| `REVERTED` | The transaction has been reverted. Only applicable to `Irreducible balance hold` type transactions - the hold from a previous payout is released. |\n| `DECLINED` | The transaction was declined. Rare - only appears if a declined transaction affected the payout balance. |\n| `FAILED` | The transaction failed. Rare - only appears if a failed transaction affected the payout balance. |\n\n:::note\n`Irreducible balance hold` transactions can only have `PENDING` or `REVERTED` states. They never reach `COMPLETED` state because they represent a temporary hold on funds during the payout process, not an actual transfer.\n:::',
          examples: ['COMPLETED'],
        },
      ),
    ),
    original_transaction_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'For refunds and chargebacks, the ledger transaction ID of the original payment that this transaction reverses. Corresponds to `transaction_id` on the original settlement row. \n\n:::note\nPopulated only for reversal-type rows - for example, when `type` is `Refund` or `Customer dispute - withdrawal`.\n:::',
      }),
    ),
    original_transaction_amount: Type.Optional(
      Type.Number({ description: 'Amount of the original transaction.' }),
    ),
    original_transaction_currency: Type.Optional(
      Type.String({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the original transaction.',
        examples: ['GBP'],
      }),
    ),
    original_order_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          "For refunds and chargebacks, the order ID of the original payment that this transaction reverses. Refunds and chargebacks create their own order in the system, so `order_id` refers to the refund or chargeback order while `original_order_id` points back to the original payment's order. For settlement transactions, matches `order_id`.",
      }),
    ),
    original_order_channel: Type.Optional(
      Type.String({
        description:
          'Channel through which the original order was created.\n\nThe value depends on the original order source and integration. It may reflect platform-specific or externally provided values, so the set of returned values should not be treated as a fixed enum.',
        examples: ['API'],
      }),
    ),
    original_merchant_order_reference: Type.Optional(
      Type.String({
        description:
          "Merchant's order reference for the original order. The value of the `merchant_order_data.reference` field set when the original order was created.",
      }),
    ),
    fee_amount: Type.Optional(
      Type.Number({ description: 'Total fee amount charged for the transaction.' }),
    ),
    fee_currency: Type.Optional(
      Type.String({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the fee.',
        examples: ['GBP'],
      }),
    ),
    settlement_amount: Type.Optional(
      Type.Number({ description: "Total amount settled on the merchant's account." }),
    ),
    settlement_currency: Type.Optional(
      Type.String({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the settled amount.',
        examples: ['GBP'],
      }),
    ),
    location_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique identifier of the location associated with the transaction.',
      }),
    ),
    location_name: Type.Optional(
      Type.String({ description: 'Name of the location associated with the transaction.' }),
    ),
    submerchant_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique identifier of the submerchant associated with the transaction.',
      }),
    ),
    payout_transfer_reference: Type.Optional(
      Type.String({
        description:
          'Reference of the bank transfer for this payout. This value is the same across all rows in the report, as each report covers a single payout.',
      }),
    ),
    payout_total_amount: Type.Optional(
      Type.Number({
        description:
          'Total amount of this payout. This value is the same across all rows in the report, as each report covers a single payout.',
      }),
    ),
    payout_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Date and time the payout covered by this report was created, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) UTC date-time format. This value is the same across all rows in the report, as each report covers a single payout.',
      }),
    ),
  },
  {
    ref: 'Report-Run-Csv-Payout',
    description:
      "CSV output for `payout_statement_report` report type. Contains all transactions that contributed to a specific payout.\n\nThe first row is a header row with column names. Subsequent rows contain transaction data, one row per transaction.\n\n:::note\nThe actual response is a raw `text/csv` string. The object schema below is a documentation convention only: OpenAPI's schema language (JSON Schema) describes JSON data shapes and has no native construct for typed CSV columns, so each property here corresponds to a CSV column header rather than a JSON field.\n:::",
  },
)

export type ReportRunCsvPayout = Static<typeof ReportRunCsvPayoutSchema>

export const ReportRunCsvIcppSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Unique identifier of the payment in the acquiring system. Corresponds to `payment_id` in the payments report for the same payment.',
      }),
    ),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date and time the payment was created.' }),
    ),
    operation: Type.Optional(
      Type.Union([Type.Literal('SALE'), Type.Literal('REFUND'), Type.Literal('DISPUTE')], {
        description:
          'Type of the IC++ transaction.\n\n| Value | Description |\n| ----- | ----------- |\n| `SALE` | Fee breakdown for a payment sale. |\n| `REFUND` | Fee breakdown for a refund. |\n| `DISPUTE` | Fee breakdown for a dispute-related transaction. |',
      }),
    ),
    amount: Type.Optional(Type.Number({ description: 'Transaction amount.' })),
    currency: Type.Optional(
      Type.String({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the transaction.',
        examples: ['GBP'],
      }),
    ),
    settlement_amount: Type.Optional(
      Type.Number({ description: "Amount settled on the merchant's account." }),
    ),
    settlement_currency: Type.Optional(
      Type.String({
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the settled amount.',
        examples: ['GBP'],
      }),
    ),
    payment_method: Type.Optional(
      Type.String({
        description:
          'Payment method used. Returns `REVOLUT_PAY` for Revolut Pay, or the card scheme name for card payments.',
        examples: ['REVOLUT_PAY'],
      }),
    ),
    card_scheme: Type.Optional(
      Type.String({ description: 'Card BIN scheme.', examples: ['VISA'] }),
    ),
    card_funding: Type.Optional(
      Type.String({ description: 'Card funding type.', examples: ['DEBIT'] }),
    ),
    order_description: Type.Optional(Type.String({ description: 'Description of the order.' })),
    order_merchant_external_ref: Type.Optional(
      Type.String({
        description:
          "Merchant's order reference. The value of the `merchant_order_data.reference` field set when the order was created.",
      }),
    ),
    original_operation_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'For refunds and disputes, the acquiring ID of the original payment. Corresponds to `original_payment_id` in the payments report.',
      }),
    ),
    acquiring_fee_amount: Type.Optional(
      Type.Number({ description: 'IC++ acquiring markup fee component.' }),
    ),
    card_interchange_fee_amount: Type.Optional(
      Type.Number({
        description: 'Interchange fee component. Omitted for Revolut Pay transactions.',
      }),
    ),
    card_scheme_fee_amount: Type.Optional(
      Type.Number({
        description: 'Card scheme fee component. Omitted for Revolut Pay transactions.',
      }),
    ),
    card_type: Type.Optional(
      Type.Union([Type.Literal('COMMERCIAL'), Type.Literal('CONSUMER')], {
        description:
          'Card commercial category.\n\n| Value | Description |\n| ----- | ----------- |\n| `COMMERCIAL` | Business or corporate card. |\n| `CONSUMER` | Personal card. |',
      }),
    ),
    order_channel: Type.Optional(
      Type.String({
        description: 'Channel through which the order was created.',
        examples: ['API'],
      }),
    ),
    card_country: Type.Optional(
      Type.String({
        description:
          'Country of the card, as an [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.',
        examples: ['GB'],
      }),
    ),
  },
  {
    ref: 'Report-Run-Csv-Icpp',
    description:
      "CSV output for `icpp_fee_breakdown_report` report type. Contains IC++ fee components broken down per transaction for a specific IC++ charge.\n\nThe first row is a header row with column names. Subsequent rows contain one row per transaction.\n\n`card_interchange_fee_amount` and `card_scheme_fee_amount` are omitted for Revolut Pay transactions.\n\n:::note\nThe actual response is a raw `text/csv` string. The object schema below is a documentation convention only: OpenAPI's schema language (JSON Schema) describes JSON data shapes and has no native construct for typed CSV columns, so each property here corresponds to a CSV column header rather than a JSON field.\n\n`payment_method` in this report returns `REVOLUT_PAY` for Revolut Pay transactions. Other reports use `PAY_WITH_REVOLUT` for the same payment method.\n:::",
  },
)

export type ReportRunCsvIcpp = Static<typeof ReportRunCsvIcppSchema>

export const WebhookIdSchema = Type.String({
  ref: 'Webhook-Id',
  format: 'uuid',
  description: 'The ID of the webhook.',
})

export type WebhookId = Static<typeof WebhookIdSchema>

export const WebhookUrlSchema = Type.String({
  ref: 'Webhook-Url',
  format: 'uri',
  pattern: '^https?:\\/{2}.+',
  maxLength: 2000,
  description:
    "Your webhook's URL to which event notifications will be sent. \n\nMust be a valid HTTP or HTTPS URL, capable of receiving `POST` requests.\n\n:::warning\nRestrictions:\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be either `http` or `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::",
})

export type WebhookUrl = Static<typeof WebhookUrlSchema>

export const WebhookEventsSchema = Type.Array(
  Type.Union(
    [
      Type.Literal('ORDER_COMPLETED'),
      Type.Literal('ORDER_AUTHORISED'),
      Type.Literal('ORDER_CANCELLED'),
      Type.Literal('ORDER_FAILED'),
      Type.Literal('ORDER_INCREMENTAL_AUTHORISATION_AUTHORISED'),
      Type.Literal('ORDER_INCREMENTAL_AUTHORISATION_DECLINED'),
      Type.Literal('ORDER_INCREMENTAL_AUTHORISATION_FAILED'),
      Type.Literal('ORDER_PAYMENT_AUTHENTICATION_CHALLENGED'),
      Type.Literal('ORDER_PAYMENT_AUTHENTICATED'),
      Type.Literal('ORDER_PAYMENT_AUTHORISATION_STARTED'),
      Type.Literal('ORDER_PAYMENT_DECLINED'),
      Type.Literal('ORDER_PAYMENT_FAILED'),
      Type.Literal('SUBSCRIPTION_INITIATED'),
      Type.Literal('SUBSCRIPTION_FINISHED'),
      Type.Literal('SUBSCRIPTION_CANCELLED'),
      Type.Literal('SUBSCRIPTION_OVERDUE'),
      Type.Literal('PAYOUT_INITIATED'),
      Type.Literal('PAYOUT_COMPLETED'),
      Type.Literal('PAYOUT_FAILED'),
      Type.Literal('DISPUTE_ACTION_REQUIRED'),
      Type.Literal('DISPUTE_UNDER_REVIEW'),
      Type.Literal('DISPUTE_WON'),
      Type.Literal('DISPUTE_LOST'),
      Type.Literal('DISBURSEMENT_COMPLETED'),
      Type.Literal('DISBURSEMENT_DECLINED'),
      Type.Literal('DISBURSEMENT_REFUND_COMPLETED'),
    ],
    { description: 'The available event types your can listen to.' },
  ),
  {
    ref: 'Webhook-Events',
    minItems: 1,
    description:
      'List of event types that the webhook is configured to listen to.\n\nEach event is related to status changes of a specific object in the Merchant API:\n\n  | Object | Event types |\n  | --------- | ----------- |\n  | `Order`   | <ul> <li>`ORDER_COMPLETED`</li> <li>`ORDER_AUTHORISED`</li> <li>`ORDER_CANCELLED`</li> <li>`ORDER_FAILED`</li> <li>`ORDER_INCREMENTAL_AUTHORISATION_AUTHORISED`</li> <li>`ORDER_INCREMENTAL_AUTHORISATION_DECLINED`</li> <li>`ORDER_INCREMENTAL_AUTHORISATION_FAILED`</li> </ul> |\n  | `Payment` | <ul> <li>`ORDER_PAYMENT_AUTHENTICATION_CHALLENGED`</li> <li>`ORDER_PAYMENT_AUTHENTICATED`</li> <li>`ORDER_PAYMENT_AUTHORISATION_STARTED`</li> <li>`ORDER_PAYMENT_DECLINED`</li> <li>`ORDER_PAYMENT_FAILED`</li> </ul> |\n  | `Subscription`  | <ul> <li>`SUBSCRIPTION_INITIATED`</li> <li>`SUBSCRIPTION_FINISHED`</li> <li>`SUBSCRIPTION_CANCELLED`</li> <li>`SUBSCRIPTION_OVERDUE`</li></ul> |\n  | `Payout`  | <ul> <li>`PAYOUT_INITIATED`</li> <li>`PAYOUT_COMPLETED`</li> <li>`PAYOUT_FAILED`</li> </ul> |\n  | `Dispute`  | <ul> <li>`DISPUTE_ACTION_REQUIRED`</li> <li>`DISPUTE_UNDER_REVIEW`</li> <li>`DISPUTE_WON`</li> <li>`DISPUTE_LOST`</li></ul> |\n  | `Disbursement`  | <ul> <li>`DISBURSEMENT_COMPLETED`</li> <li>`DISBURSEMENT_DECLINED`</li> </ul> |\n  | `Disbursement refund`  | <ul> <li>`DISBURSEMENT_REFUND_COMPLETED`</li> </ul> |',
  },
)

export type WebhookEvents = Static<typeof WebhookEventsSchema>

export const WebhookSigningSecretSchema = Type.String({
  ref: 'Webhook-Signing-Secret',
  description:
    "The signing secret for the webhook. Use it to verify the signature for the webhook request's payload.",
})

export type WebhookSigningSecret = Static<typeof WebhookSigningSecretSchema>

export const WebhookV2Schema = Type.Object(
  {
    id: WebhookIdSchema,
    url: WebhookUrlSchema,
    events: WebhookEventsSchema,
    signing_secret: WebhookSigningSecretSchema,
  },
  {
    ref: 'Webhook-v2',
    description:
      'A webhook object.\n\nUnlike the legacy API, `signing_secret` is included in all webhook responses, not only on creation.',
  },
)

export type WebhookV2 = Static<typeof WebhookV2Schema>

export const WebhooksSchema = Type.Object(
  { webhooks: Type.Array(WebhookV2Schema, { maxItems: 10, description: 'List of webhooks.' }) },
  { ref: 'Webhooks', description: 'A list of configured webhooks for the merchant.' },
)

export type Webhooks = Static<typeof WebhooksSchema>

export const WebhookCreationSchema = Type.Object(
  { url: WebhookUrlSchema, events: WebhookEventsSchema },
  {
    ref: 'Webhook-Creation',
    description:
      'Request body for creating or updating a webhook, including the endpoint URL and subscribed events.',
  },
)

export type WebhookCreation = Static<typeof WebhookCreationSchema>

export const WebhookUpdateSchema = Type.Object(
  { url: Type.Optional(WebhookUrlSchema), events: Type.Optional(WebhookEventsSchema) },
  {
    ref: 'Webhook-Update',
    description:
      'The request body for updating a webhook.\n\nAll fields are optional. Only the fields provided in the request will be updated.',
  },
)

export type WebhookUpdate = Static<typeof WebhookUpdateSchema>

export const SynchronousWebhookSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'The ID of the synchronous webhook object.' }),
    signing_key: Type.String({
      pattern: '^swsk_[a-zA-Z0-9]{32}$',
      description:
        'A randomly generated signing key, which can be used by merchants to authenticate requests from Revolut by verifying the signature. For more information, see: [Payload Signature](https://developer.revolut.com/docs/api/merchant#authentication).',
    }),
    url: Type.String({
      format: 'uri',
      pattern: '^https:\\/{2}.+',
      maxLength: 2000,
      description:
        'The valid URL of the endpoint, that uses HTTPS URL schema. Revolut sends the shipping address of the customer to this URL for validation.\n\n:::warning\nRestrictions:\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::',
    }),
    event_type: Type.Literal('fast_checkout.validate_address', {
      description:
        'Type of event this synchronous webhook is configured for.\n\n:::note\nAt the moment, synchronous webhooks only support address validation events. \n:::',
    }),
    location_id: Type.Optional(LocationIdSchema),
  },
  {
    ref: 'Synchronous-Webhook',
    description:
      'A synchronous webhook configuration for real-time address validation during fast checkout.',
  },
)

export type SynchronousWebhook = Static<typeof SynchronousWebhookSchema>

export const SynchronousWebhookCreationSchema = Type.Object(
  {
    event_type: Type.Literal('fast_checkout.validate_address', {
      description:
        'Type of event this synchronous webhook is configured for.\n\n:::note\nAt the moment, synchronous webhooks only support address validation events. \n:::',
    }),
    url: Type.String({
      format: 'uri',
      pattern: '^https:\\/{2}.+',
      maxLength: 2000,
      description:
        'The valid URL of the endpoint, that uses HTTPS URL schema. Revolut sends the shipping address of the customer to this URL for validation.\n\n:::warning\nRestrictions:\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::',
    }),
    location_id: Type.Optional(LocationIdSchema),
  },
  {
    ref: 'Synchronous-Webhook-Creation',
    description:
      'The `SynchronousWebhook` object allows merchants to register endpoints on their backend for receiving predefined event types. Currently, only address validation events are available.\n\nIn addition, merchants can specify locations representing their online stores, enabling them to set up different webhooks for different stores.',
  },
)

export type SynchronousWebhookCreation = Static<typeof SynchronousWebhookCreationSchema>

export const LocationNameSchema = Type.String({
  ref: 'Location-Name',
  description:
    "Name of the location. \n\n:::warning\nThe `name` parameter's value must be unique across all locations.\n:::",
})

export type LocationName = Static<typeof LocationNameSchema>

export const LocationTypeSchema = Type.Union([Type.Literal('online'), Type.Literal('physical')], {
  ref: 'Location-Type',
  description:
    'Type of the location.\n\n| Value | Description |\n| ----- | ----------- |\n| `online` | Represents an online store. |\n| `physical` | Represents a physical point of sale. |',
})

export type LocationType = Static<typeof LocationTypeSchema>

export const LocationOnlineDetailsSchema = Type.Object(
  {
    domain: Type.String({
      description: 'Domain address of the location. Required for online locations.',
    }),
  },
  { ref: 'Location-Online-Details', description: 'Additional details of the location.' },
)

export type LocationOnlineDetails = Static<typeof LocationOnlineDetailsSchema>

export const LocationOnlineSchema = Type.Object(
  {
    id: LocationIdSchema,
    name: LocationNameSchema,
    type: LocationTypeSchema,
    details: LocationOnlineDetailsSchema,
  },
  {
    ref: 'Location-Online',
    description: 'An online merchant location, including its ID, name, type, and details.',
  },
)

export type LocationOnline = Static<typeof LocationOnlineSchema>

export const GeoLocationSchema = Type.Object(
  {
    lat: Type.Number({
      minimum: -90,
      maximum: 90,
      description: 'The latitude of the location, in decimal degrees.',
    }),
    lon: Type.Number({
      minimum: -180,
      maximum: 180,
      description: 'The longitude of the location, in decimal degrees.',
    }),
  },
  { ref: 'Geo-Location', description: 'Coordinates of the location.' },
)

export type GeoLocation = Static<typeof GeoLocationSchema>

export const DayOpeningHoursSchema = Type.Array(
  Type.Object({
    from: Type.String({
      format: 'time',
      description:
        'The local time when the interval begins.\n\n:::note\nThe format is `hh:mm[:ss]`; seconds are optional and must be `00` if provided.\n:::',
      examples: ['09:00:00'],
    }),
    to: Type.String({
      format: 'time',
      description:
        'The local time when the interval ends.\n\n:::note\nThe format is `hh:mm[:ss]`; seconds are optional and must be `00` if provided.\n:::',
      examples: ['18:00:00'],
    }),
  }),
  {
    ref: 'Day-Opening-Hours',
    description:
      'A list of one or more time intervals for a single day. \n\nA day can have multiple intervals (e.g., closing for a lunch break).',
  },
)

export type DayOpeningHours = Static<typeof DayOpeningHoursSchema>

export const OpeningHoursSchema = Type.Object(
  {
    monday: Type.Optional(DayOpeningHoursSchema),
    tuesday: Type.Optional(DayOpeningHoursSchema),
    wednesday: Type.Optional(DayOpeningHoursSchema),
    thursday: Type.Optional(DayOpeningHoursSchema),
    friday: Type.Optional(DayOpeningHoursSchema),
    saturday: Type.Optional(DayOpeningHoursSchema),
    sunday: Type.Optional(DayOpeningHoursSchema),
  },
  {
    ref: 'Opening-Hours',
    description:
      'An object containing the opening hours for each day of the week.\n\nA day can have multiple intervals (e.g., closing for a lunch break).',
  },
)

export type OpeningHours = Static<typeof OpeningHoursSchema>

export const LocationPhysicalDetailsSchema = Type.Object(
  {
    address: AddressV3Schema,
    geo_location: Type.Optional(GeoLocationSchema),
    opening_hours: OpeningHoursSchema,
  },
  {
    ref: 'Location-Physical-Details',
    description:
      'Additional details of a physical location, as returned in API responses.\n\n:::note\nThe `geo_location` field may be absent for locations created outside the API, for example in the Revolut Dashboard.\n:::',
  },
)

export type LocationPhysicalDetails = Static<typeof LocationPhysicalDetailsSchema>

export const LocationPhysicalSchema = Type.Object(
  {
    id: LocationIdSchema,
    name: LocationNameSchema,
    type: LocationTypeSchema,
    details: LocationPhysicalDetailsSchema,
  },
  {
    ref: 'Location-Physical',
    description: 'A physical merchant location, including its ID, name, type, and details.',
  },
)

export type LocationPhysical = Static<typeof LocationPhysicalSchema>

export const LocationSchema = Type.Union(
  [
    Type.Intersect([LocationOnlineSchema, Type.Object({ type: Type.Literal('online') })]),
    Type.Intersect([LocationPhysicalSchema, Type.Object({ type: Type.Literal('physical') })]),
  ],
  {
    ref: 'Location',
    description: 'Location object represents merchant locations depending on type.',
  },
)

export type Location = Static<typeof LocationSchema>

export const LocationCreationOnlineSchema = Type.Object(
  { name: LocationNameSchema, type: LocationTypeSchema, details: LocationOnlineDetailsSchema },
  {
    ref: 'Location-Creation-Online',
    description: 'Request body for creating an online merchant location.',
  },
)

export type LocationCreationOnline = Static<typeof LocationCreationOnlineSchema>

export const LocationCreationPhysicalDetailsSchema = Type.Object(
  { address: AddressV3Schema, geo_location: GeoLocationSchema, opening_hours: OpeningHoursSchema },
  {
    ref: 'Location-Creation-Physical-Details',
    description: 'Additional details of the physical location to create. All fields are required.',
  },
)

export type LocationCreationPhysicalDetails = Static<typeof LocationCreationPhysicalDetailsSchema>

export const LocationCreationPhysicalSchema = Type.Object(
  {
    name: LocationNameSchema,
    type: LocationTypeSchema,
    details: LocationCreationPhysicalDetailsSchema,
  },
  {
    ref: 'Location-Creation-Physical',
    description: 'Request body for creating a physical merchant location.',
  },
)

export type LocationCreationPhysical = Static<typeof LocationCreationPhysicalSchema>

export const LocationCreationSchema = Type.Union(
  [
    Type.Intersect([LocationCreationOnlineSchema, Type.Object({ type: Type.Literal('online') })]),
    Type.Intersect([
      LocationCreationPhysicalSchema,
      Type.Object({ type: Type.Literal('physical') }),
    ]),
  ],
  {
    ref: 'Location-Creation',
    description:
      'Request body for creating a location. The structure of the `details` object depends on the `type` of the location.',
  },
)

export type LocationCreation = Static<typeof LocationCreationSchema>

export const LocationUpdateOnlineDetailsSchema = Type.Object(
  { domain: Type.Optional(Type.String({ description: 'Domain address of the location.' })) },
  {
    ref: 'Location-Update-Online-Details',
    description:
      'Additional details of the online location to update. Only the fields provided in the request are updated; any omitted fields retain their current values.',
  },
)

export type LocationUpdateOnlineDetails = Static<typeof LocationUpdateOnlineDetailsSchema>

export const LocationUpdateOnlineSchema = Type.Object(
  {
    name: Type.Optional(LocationNameSchema),
    type: Type.Literal('online', { description: 'Type of the location to update.' }),
    details: Type.Optional(LocationUpdateOnlineDetailsSchema),
  },
  {
    ref: 'Location-Update-Online',
    description: 'Request body for updating an online merchant location.',
  },
)

export type LocationUpdateOnline = Static<typeof LocationUpdateOnlineSchema>

export const LocationUpdatePhysicalDetailsSchema = Type.Object(
  {
    address: Type.Optional(AddressV3Schema),
    geo_location: Type.Optional(GeoLocationSchema),
    opening_hours: Type.Optional(OpeningHoursSchema),
  },
  {
    ref: 'Location-Update-Physical-Details',
    description:
      'Additional details of the physical location to update. Only the fields provided in the request are updated; any omitted fields retain their current values.\n\nEach provided object replaces the stored value in full. For example, an `opening_hours` update replaces the complete weekly schedule; days not included in the request are removed.',
  },
)

export type LocationUpdatePhysicalDetails = Static<typeof LocationUpdatePhysicalDetailsSchema>

export const LocationUpdatePhysicalSchema = Type.Object(
  {
    name: Type.Optional(LocationNameSchema),
    type: Type.Literal('physical', { description: 'Type of the location to update.' }),
    details: Type.Optional(LocationUpdatePhysicalDetailsSchema),
  },
  {
    ref: 'Location-Update-Physical',
    description: 'Request body for updating a physical merchant location.',
  },
)

export type LocationUpdatePhysical = Static<typeof LocationUpdatePhysicalSchema>

export const LocationUpdateSchema = Type.Union(
  [
    Type.Intersect([LocationUpdateOnlineSchema, Type.Object({ type: Type.Literal('online') })]),
    Type.Intersect([LocationUpdatePhysicalSchema, Type.Object({ type: Type.Literal('physical') })]),
  ],
  {
    ref: 'Location-Update',
    description:
      'Request body for updating a location. The structure of the `details` object depends on the `type` of the location.',
  },
)

export type LocationUpdate = Static<typeof LocationUpdateSchema>

export const TerminalOperationModeSchema = Type.Union(
  [Type.Literal('pos'), Type.Literal('payment_acceptance')],
  {
    ref: 'Terminal-Operation-Mode',
    description:
      'The operation mode of the terminal.\n\n  | Value | Description |\n|-------|-------------|\n| `pos` | Returns only terminals in Pay at Counter mode |\n| `payment_acceptance` | Returns only terminals in standard checkout mode |',
  },
)

export type TerminalOperationMode = Static<typeof TerminalOperationModeSchema>

export const TerminalIdSchema = Type.String({
  ref: 'Terminal-Id',
  format: 'uuid',
  description: 'The unique identifier of the terminal.',
})

export type TerminalId = Static<typeof TerminalIdSchema>

export const TerminalNameSchema = Type.String({
  ref: 'Terminal-Name',
  description: 'The name of the terminal device.',
})

export type TerminalName = Static<typeof TerminalNameSchema>

export const TerminalTypeSchema = Type.Union(
  [
    Type.Literal('youtransactor_ucube_touch'),
    Type.Literal('newland_n950'),
    Type.Literal('newland_n750'),
    Type.Literal('newland_r25p'),
  ],
  { ref: 'Terminal-Type', description: 'The hardware type/model of the terminal device.' },
)

export type TerminalType = Static<typeof TerminalTypeSchema>

export const TerminalSerialNumberSchema = Type.String({
  ref: 'Terminal-Serial-Number',
  description: 'The serial number of the terminal device.',
  examples: ['RT-00123456'],
})

export type TerminalSerialNumber = Static<typeof TerminalSerialNumberSchema>

export const TerminalBatteryLevelSchema = Type.Integer({
  ref: 'Terminal-Battery-Level',
  minimum: 0,
  maximum: 100,
  description: 'The current battery level of the terminal as a percentage (0-100).',
})

export type TerminalBatteryLevel = Static<typeof TerminalBatteryLevelSchema>

export const TerminalOnlineSchema = Type.Boolean({
  ref: 'Terminal-Online',
  description:
    'Indicates whether the terminal is currently online and connected.\n\n| Value | Description |\n|-------|-------------|\n| `true` | Terminal is online and available |\n| `false` | Terminal is offline |',
})

export type TerminalOnline = Static<typeof TerminalOnlineSchema>

export const TerminalLastOnlineAtSchema = Type.String({
  ref: 'Terminal-Last-Online-At',
  format: 'date-time',
  description: 'The date and time when the terminal was last seen online.',
})

export type TerminalLastOnlineAt = Static<typeof TerminalLastOnlineAtSchema>

export const TerminalDeviceIdSchema = Type.String({
  ref: 'Terminal-Device-Id',
  format: 'uuid',
  description:
    'The unique identifier of the Revolut app installed on the terminal, assigned during device pairing. Only returned for Newland terminal types.',
})

export type TerminalDeviceId = Static<typeof TerminalDeviceIdSchema>

export const TerminalSchema = Type.Object(
  {
    id: TerminalIdSchema,
    name: Type.Optional(TerminalNameSchema),
    type: TerminalTypeSchema,
    serial_number: TerminalSerialNumberSchema,
    battery_level: Type.Optional(TerminalBatteryLevelSchema),
    online: TerminalOnlineSchema,
    last_online_at: Type.Optional(TerminalLastOnlineAtSchema),
    device_id: Type.Optional(TerminalDeviceIdSchema),
  },
  { ref: 'Terminal', description: 'Represents a Revolut Terminal device.' },
)

export type Terminal = Static<typeof TerminalSchema>

export const TerminalsSchema = Type.Array(TerminalSchema, {
  ref: 'Terminals',
  description: 'List of terminal devices.',
})

export type Terminals = Static<typeof TerminalsSchema>

export const TerminalsResponseSchema = Type.Object(
  { terminals: TerminalsSchema },
  { ref: 'Terminals-Response', description: 'Response containing a list of terminals.' },
)

export type TerminalsResponse = Static<typeof TerminalsResponseSchema>

export const PaymentIntentAmountSchema = Type.Integer({
  ref: 'Payment-Intent-Amount',
  description:
    'The payment amount expressed in minor currency units, according to the [ISO 4217 standard](https://en.wikipedia.org/wiki/ISO_4217). For example, `7034` in `EUR` corresponds to €70.34.\n\n:::info\nConversion between major and minor units varies by currency. For instance, `100` minor units equal £1.00 in `GBP`, whereas in `ISK` they represent 100 units. For more details, see the [ISO 4217 standard](https://en.wikipedia.org/wiki/ISO_4217).\n:::',
})

export type PaymentIntentAmount = Static<typeof PaymentIntentAmountSchema>

export const PaymentIntentCreationSchema = Type.Object(
  { amount: PaymentIntentAmountSchema, terminal_id: TerminalIdSchema },
  {
    ref: 'Payment-Intent-Creation',
    description: 'Request body for creating a payment intent to push to a terminal.',
  },
)

export type PaymentIntentCreation = Static<typeof PaymentIntentCreationSchema>

export const PaymentIntentIdSchema = Type.String({
  ref: 'Payment-Intent-Id',
  format: 'uuid',
  description: 'The unique identifier of the payment intent.',
})

export type PaymentIntentId = Static<typeof PaymentIntentIdSchema>

export const PaymentIntentStateSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('processing'),
    Type.Literal('completed'),
    Type.Literal('cancelled'),
    Type.Literal('failed'),
  ],
  {
    ref: 'Payment-Intent-State',
    description:
      'The current state of the payment intent.\n\n| State | Description |\n|-------|-------------|\n| `pending` | Payment intent created and sent to terminal, customer has not yet started interacting |\n| `processing` | Customer is actively interacting with the terminal (e.g., inserting card, entering PIN) |\n| `completed` | Payment authorization is complete, includes a `payment_id` in the response |\n| `cancelled` | Payment intent was cancelled (by system or customer) |\n| `failed` | Payment intent failed due to technical issues (timeout, terminal unavailable, network error) |',
  },
)

export type PaymentIntentState = Static<typeof PaymentIntentStateSchema>

export const PaymentIntentSchema = Type.Object(
  {
    id: PaymentIntentIdSchema,
    state: PaymentIntentStateSchema,
    terminal_id: TerminalIdSchema,
    order_id: OrderIdSchema,
    payment_id: Type.Optional(PaymentIdSchema),
    amount: PaymentIntentAmountSchema,
    currency: CurrencySchema,
    created_at: Type.String({
      format: 'date-time',
      description: 'The date and time the payment intent was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date and time the payment intent was last updated.',
    }),
  },
  {
    ref: 'Payment-Intent',
    description:
      'Represents a payment intent that has been pushed to a Revolut Terminal device.\n\nWhen the payment intent reaches `completed` state, it includes a `payment_id` that can be used to [retrieve the final payment status](https://developer.revolut.com/docs/api/merchant#retrieve-payment-details).',
  },
)

export type PaymentIntent = Static<typeof PaymentIntentSchema>

export const WebhookCallbackEventSchema = Type.Union(
  [
    Type.Literal('ORDER_COMPLETED'),
    Type.Literal('ORDER_AUTHORISED'),
    Type.Literal('ORDER_CANCELLED'),
    Type.Literal('ORDER_FAILED'),
    Type.Literal('ORDER_INCREMENTAL_AUTHORISATION_AUTHORISED'),
    Type.Literal('ORDER_INCREMENTAL_AUTHORISATION_DECLINED'),
    Type.Literal('ORDER_INCREMENTAL_AUTHORISATION_FAILED'),
    Type.Literal('ORDER_PAYMENT_AUTHENTICATION_CHALLENGED'),
    Type.Literal('ORDER_PAYMENT_AUTHENTICATED'),
    Type.Literal('ORDER_PAYMENT_AUTHORISATION_STARTED'),
    Type.Literal('ORDER_PAYMENT_DECLINED'),
    Type.Literal('ORDER_PAYMENT_FAILED'),
    Type.Literal('SUBSCRIPTION_INITIATED'),
    Type.Literal('SUBSCRIPTION_FINISHED'),
    Type.Literal('SUBSCRIPTION_CANCELLED'),
    Type.Literal('SUBSCRIPTION_OVERDUE'),
    Type.Literal('PAYOUT_INITIATED'),
    Type.Literal('PAYOUT_COMPLETED'),
    Type.Literal('PAYOUT_FAILED'),
    Type.Literal('DISPUTE_ACTION_REQUIRED'),
    Type.Literal('DISPUTE_UNDER_REVIEW'),
    Type.Literal('DISPUTE_WON'),
    Type.Literal('DISPUTE_LOST'),
    Type.Literal('DISBURSEMENT_COMPLETED'),
    Type.Literal('DISBURSEMENT_DECLINED'),
    Type.Literal('DISBURSEMENT_REFUND_COMPLETED'),
  ],
  {
    ref: 'Webhook-Callback-Event',
    description:
      "The event type of the webhook notification that's sent by Revolut to your webhook URL.\n\nEach event is related to status changes of a specific object in the Merchant API:\n\n  | Object | Event types |\n  | --------- | ----------- |\n  | `Order`   | <ul> <li>`ORDER_COMPLETED`</li> <li>`ORDER_AUTHORISED`</li> <li>`ORDER_CANCELLED`</li> <li>`ORDER_FAILED`</li> <li>`ORDER_INCREMENTAL_AUTHORISATION_AUTHORISED`</li> <li>`ORDER_INCREMENTAL_AUTHORISATION_DECLINED`</li> <li>`ORDER_INCREMENTAL_AUTHORISATION_FAILED`</li> </ul> |\n  | `Payment` | <ul> <li>`ORDER_PAYMENT_AUTHENTICATION_CHALLENGED`</li> <li>`ORDER_PAYMENT_AUTHENTICATED`</li> <li>`ORDER_PAYMENT_AUTHORISATION_STARTED`</li> <li>`ORDER_PAYMENT_DECLINED`</li> <li>`ORDER_PAYMENT_FAILED`</li> </ul> |\n  | `Subscription`  | <ul> <li>`SUBSCRIPTION_INITIATED`</li> <li>`SUBSCRIPTION_FINISHED`</li> <li>`SUBSCRIPTION_CANCELLED`</li> <li>`SUBSCRIPTION_OVERDUE`</li></ul> |\n  | `Payout`  | <ul> <li>`PAYOUT_INITIATED`</li> <li>`PAYOUT_COMPLETED`</li> <li>`PAYOUT_FAILED`</li> </ul> |\n  | `Dispute`  | <ul> <li>`DISPUTE_ACTION_REQUIRED`</li> <li>`DISPUTE_UNDER_REVIEW`</li> <li>`DISPUTE_WON`</li> <li>`DISPUTE_LOST`</li></ul> |\n  | `Disbursement`  | <ul> <li>`DISBURSEMENT_COMPLETED`</li> <li>`DISBURSEMENT_DECLINED`</li> </ul> |\n  | `Disbursement refund`  | <ul> <li>`DISBURSEMENT_REFUND_COMPLETED`</li> </ul> |",
  },
)

export type WebhookCallbackEvent = Static<typeof WebhookCallbackEventSchema>

export const WebhookOrderEventSchema = Type.Object(
  {
    event: WebhookCallbackEventSchema,
    order_id: Type.String({
      format: 'uuid',
      description: 'The ID of the order the event is related to.',
    }),
    merchant_order_ext_ref: Type.Optional(
      Type.String({
        description:
          'The information sent during order creation in the\n`merchant_order_data.reference` field.',
      }),
    ),
    incremental_authorisation_ext_reference: Type.Optional(
      Type.String({
        description:
          'The reference sent in the `reference` field of the [Increment authorisation](https://developer.revolut.com/docs/api/merchant#increment-authorisation) request. Only present for incremental authorisation events.',
      }),
    ),
  },
  {
    ref: 'Webhook-Order-Event',
    description:
      'A webhook event payload for order-related events, including the order ID and optional reference fields.',
  },
)

export type WebhookOrderEvent = Static<typeof WebhookOrderEventSchema>

export const WebhookSubscriptionEventSchema = Type.Object(
  {
    event: WebhookCallbackEventSchema,
    subscription_id: Type.String({
      format: 'uuid',
      description: 'The ID of the subscription the event is related to.',
    }),
    external_reference: Type.Optional(
      Type.String({
        description:
          'The information sent in the `external_reference` field of the [Create a subscription](https://developer.revolut.com/docs/api/merchant#create-subscription) request.',
      }),
    ),
  },
  {
    ref: 'Webhook-Subscription-Event',
    description:
      'A webhook event payload for subscription-related events, including the subscription ID and external reference.',
  },
)

export type WebhookSubscriptionEvent = Static<typeof WebhookSubscriptionEventSchema>

export const WebhookPayoutEventSchema = Type.Object(
  {
    event: WebhookCallbackEventSchema,
    payout_id: Type.String({
      format: 'uuid',
      description: 'The ID of the payout the event is related to.',
    }),
  },
  {
    ref: 'Webhook-Payout-Event',
    description: 'A webhook event payload for payout-related events, including the payout ID.',
  },
)

export type WebhookPayoutEvent = Static<typeof WebhookPayoutEventSchema>

export const WebhookDisputeEventSchema = Type.Object(
  {
    event: WebhookCallbackEventSchema,
    dispute_id: Type.String({
      format: 'uuid',
      description: 'The ID of the dispute the event is related to.',
    }),
  },
  {
    ref: 'Webhook-Dispute-Event',
    description: 'A webhook event payload for dispute-related events, including the dispute ID.',
  },
)

export type WebhookDisputeEvent = Static<typeof WebhookDisputeEventSchema>

export const DisbursementReferenceSchema = Type.String({
  ref: 'Disbursement-Reference',
  maxLength: 200,
  description:
    'A custom reference for the disbursement, useful for reconciliation. For example, a withdrawal ID from your system.',
})

export type DisbursementReference = Static<typeof DisbursementReferenceSchema>

export const WebhookDisbursementEventSchema = Type.Object(
  {
    event: WebhookCallbackEventSchema,
    id: Type.String({
      format: 'uuid',
      description: 'The ID of the disbursement the event is related to.',
    }),
    reference: Type.Optional(DisbursementReferenceSchema),
  },
  {
    ref: 'Webhook-Disbursement-Event',
    description:
      'A webhook event payload for disbursement-related events, including the disbursement ID.',
  },
)

export type WebhookDisbursementEvent = Static<typeof WebhookDisbursementEventSchema>

export const WebhookDisbursementRefundEventSchema = Type.Object(
  {
    event: WebhookCallbackEventSchema,
    id: Type.String({
      format: 'uuid',
      description: 'The ID of the disbursement refund the event is related to.',
    }),
    original_disbursement_id: Type.String({
      format: 'uuid',
      description: 'The ID of the disbursement that was refunded.',
    }),
    original_reference: Type.Optional(DisbursementReferenceSchema),
  },
  {
    ref: 'Webhook-Disbursement-Refund-Event',
    description:
      'A webhook event payload for disbursement-refund-related events, including the disbursement refund ID.',
  },
)

export type WebhookDisbursementRefundEvent = Static<typeof WebhookDisbursementRefundEventSchema>

export const AuthorizationParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      examples: ['Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq'],
    }),
  ),
)
export const RevolutApiTimestampParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['1783616701644'] })),
)
export const RevolutApiSignatureParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      examples: [
        'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      ],
    }),
  ),
)
export const RevolutApiVersionParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [
        Type.Literal('2023-09-01'),
        Type.Literal('2024-05-01'),
        Type.Literal('2024-09-01'),
        Type.Literal('2025-10-16'),
        Type.Literal('2025-12-04'),
        Type.Literal('2026-03-12'),
        Type.Literal('2026-04-20'),
        Type.Literal('2026-08-17'),
        Type.Literal('2026-09-22'),
        Type.Literal('2026-10-06'),
      ],
      { examples: ['2026-10-06'] },
    ),
  ),
)
export const LimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 500,
          () => 'must be <= 500',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const FromParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'date-time' })))
export const ToParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'date-time' })))
export const CustomerIdQueryParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const MerchantOrderDataReferenceParamsSchema = resolver(
  toStandardSchemaV1(MerchantOrderExternalReferenceSchema),
)
export const OrderStateQueryParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(OrderStateSchema)),
)
export const LocationIdQueryParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  ),
)
export const OrderIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  ),
)
export const RevolutApiVersionOptionalParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [
        Type.Literal('2023-09-01'),
        Type.Literal('2024-05-01'),
        Type.Literal('2024-09-01'),
        Type.Literal('2025-10-16'),
        Type.Literal('2025-12-04'),
        Type.Literal('2026-03-12'),
        Type.Literal('2026-04-20'),
        Type.Literal('2026-08-17'),
        Type.Literal('2026-09-22'),
        Type.Literal('2026-10-06'),
      ],
      { examples: ['2026-10-06'] },
    ),
  ),
)
export const IdempotencyKeyParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ maxLength: 50 })),
)
export const RevolutApiVersion20240901MinParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [
        Type.Literal('2024-09-01'),
        Type.Literal('2025-10-16'),
        Type.Literal('2025-12-04'),
        Type.Literal('2026-03-12'),
        Type.Literal('2026-04-20'),
        Type.Literal('2026-08-17'),
        Type.Literal('2026-09-22'),
        Type.Literal('2026-10-06'),
      ],
      { examples: ['2026-10-06'] },
    ),
  ),
)
export const PageTokenParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'uuid' })))
export const CustomerIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  ),
)
export const OnlyMerchantParamsSchema = resolver(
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
export const PaymentMethodIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  ),
)
export const FromCreatedDateParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const ToCreatedDateParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const DisputeStateQueryParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('needs_response'),
        Type.Literal('under_review'),
        Type.Literal('won'),
        Type.Literal('lost'),
      ]),
    ),
  ),
)
export const PaymentIdQueryParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String({ format: 'uuid' }))),
)
export const DisputeIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  ),
)
export const ContentTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PaymentIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  ),
)
export const SubscriptionPlanIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  ),
)
export const SubscriptionIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  ),
)
export const CycleIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  ),
)
export const FromUsageDateParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const ToUsageDateParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const SubscriptionIdQueryParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const SubscriptionCycleIdQueryParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const IdempotencyKeyRequiredParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UsageIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  ),
)
export const PayoutStateQueryParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(PayoutStateSchema)),
)
export const PayoutIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  ),
)
export const ReportRunIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  ),
)
export const WebhookIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  ),
)
export const SynchronousWebhookIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  ),
)
export const LocationTypeParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('online'), Type.Literal('physical')])),
)
export const LocationIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      format: 'uuid',
      description: 'A UUID string, typically used to identify resources.',
    }),
  ),
)
export const OperationModeParamsSchema = resolver(toStandardSchemaV1(TerminalOperationModeSchema))
export const PaymentIntentIdParamsSchema = resolver(toStandardSchemaV1(PaymentIntentIdSchema))
export const RevolutRequestTimestampParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const RevolutSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'string',
  description:
    "Each Merchant API request must contain an authorization header in the following format:\n\n```\n'Authorization: Bearer <yourSecretApiKey>'\n```\n\nTo use this API, you need to generate API keys in the API Console. The Secret key is used in the authorization header for all server calls, while the Public key is provided with payment methods at checkout.\n\n:::info\nFor detailed instructions on generating your API keys, see: [Generate API keys](https://developer.revolut.com/docs/guides/merchant/get-started#generate-api-keys).\n:::\n\n:::info\nEvery operation requires your API key to have the matching resource permission (Read or Write) assigned in the API Console. Write access also grants Read access to the resource. For the full list of products, resources, and their permissions, see [Signing requirements](https://developer.revolut.com/docs/guides/api-console/signing-requirements).\n:::",
}
export const SSLSecurityScheme = {
  type: 'http',
  scheme: 'SSL',
  description:
    ":::info\nThis authentication protocol is used exclusively when using [Fast checkout](https://developer.revolut.com/docs/guides/merchant/optimise-checkout/fast-checkout).\n:::\n\nConnection over HTTPS is using SSL authentication. For successful authentication, your system's certificate should be issued by a Public Certificate Authority (PCA) and your system should trust Revolut's public certificate.",
}
export const PayloadSignatureSecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'Revolut-Pay-Payload-Signature',
  description:
    ':::info\nThis authentication protocol is used exclusively when using [Fast checkout](https://developer.revolut.com/docs/guides/merchant/optimise-checkout/fast-checkout).\n:::\n\nData integrity and authorship will be verified using a payload-based signature. The response of a successful URL registration for address validation (see: [Register address validation for Fast checkout](https://developer.revolut.com/docs/api/merchant#register-address-validation-endpoint)) will contain a secret signing key.\n\nThe signing key will be used by Revolut to compute a Hash-based Message Authentication Code (HMAC) payload signature whenever the registered URL is called, which should be verified by your backend.',
}

export const ResOrdersListV2Example = {
  summary: 'List of orders',
  value: {
    orders: [
      {
        id: 'a1b2c3d4-0001-0000-0000-000000000001',
        token: 'b2c3d4e5-0001-0000-0000-000000000001',
        type: 'payment',
        state: 'completed',
        created_at: '2025-03-10T08:30:00Z',
        updated_at: '2025-03-10T08:32:15Z',
        amount: 4999,
        currency: 'GBP',
        outstanding_amount: 0,
        capture_mode: 'automatic',
        enforce_challenge: 'automatic',
        description: 'Premium subscription',
        customer: {
          id: 'c3d4e5f6-0001-0000-0000-000000000001',
          email: 'jane.doe@example.com',
          full_name: 'Jane Doe',
          phone: '+441234567890',
        },
      },
      {
        id: 'a1b2c3d4-0002-0000-0000-000000000002',
        token: 'b2c3d4e5-0002-0000-0000-000000000002',
        type: 'payment',
        state: 'completed',
        created_at: '2025-03-11T09:00:00Z',
        updated_at: '2025-03-11T09:01:45Z',
        amount: 12500,
        currency: 'EUR',
        outstanding_amount: 0,
        capture_mode: 'automatic',
        enforce_challenge: 'automatic',
        description: 'Shopping cart',
        customer: {
          id: 'c3d4e5f6-0002-0000-0000-000000000002',
          email: 'john.smith@example.com',
          full_name: 'John Smith',
        },
        line_items: [
          { name: 'Wireless headphones', quantity: 1, unit_price: 9900, total_amount: 9900 },
          { name: 'Phone case', quantity: 2, unit_price: 1300, total_amount: 2600 },
        ],
      },
      {
        id: 'a1b2c3d4-0003-0000-0000-000000000003',
        type: 'refund',
        state: 'completed',
        created_at: '2025-03-12T11:15:00Z',
        updated_at: '2025-03-12T11:16:30Z',
        amount: 4999,
        currency: 'GBP',
        outstanding_amount: 0,
        capture_mode: 'automatic',
        enforce_challenge: 'automatic',
        related_order_id: 'a1b2c3d4-0001-0000-0000-000000000001',
        merchant_order_data: { reference: 'ORD-2025-001' },
      },
      {
        id: 'a1b2c3d4-0004-0000-0000-000000000004',
        token: 'b2c3d4e5-0004-0000-0000-000000000004',
        type: 'payment',
        state: 'authorised',
        created_at: '2025-03-13T14:00:00Z',
        updated_at: '2025-03-13T14:00:30Z',
        amount: 35000,
        currency: 'USD',
        outstanding_amount: 35000,
        capture_mode: 'manual',
        enforce_challenge: 'automatic',
        description: 'Enterprise software licence',
        cancel_authorised_after: '2025-03-20T14:00:00Z',
        customer: {
          id: 'c3d4e5f6-0003-0000-0000-000000000003',
          email: 'alex.johnson@example.com',
          full_name: 'Alex Johnson',
        },
      },
      {
        id: 'a1b2c3d4-0005-0000-0000-000000000005',
        token: 'b2c3d4e5-0005-0000-0000-000000000005',
        type: 'payment',
        state: 'completed',
        created_at: '2025-03-14T16:45:00Z',
        updated_at: '2025-03-14T16:46:00Z',
        amount: 799,
        currency: 'GBP',
        outstanding_amount: 0,
        capture_mode: 'automatic',
        enforce_challenge: 'automatic',
        description: 'Coffee and pastry',
        location_id: 'd4e5f6a7-0001-0000-0000-000000000001',
      },
      {
        id: 'a1b2c3d4-0006-0000-0000-000000000006',
        token: 'b2c3d4e5-0006-0000-0000-000000000006',
        type: 'payment',
        state: 'completed',
        created_at: '2025-03-15T09:00:00Z',
        updated_at: '2025-03-15T09:01:00Z',
        amount: 1999,
        currency: 'GBP',
        outstanding_amount: 0,
        capture_mode: 'automatic',
        enforce_challenge: 'automatic',
        subscription_data: {
          subscription_id: 'e2862e0e-66e8-4623-bdd6-7da59b85365d',
          active_cycle_id: 'a1b2c3d4-5678-9012-abcd-ef1234567890',
          billing_reason: 'cycle_billing',
        },
      },
    ],
  },
}
export const ReqOrderMinExample = {
  summary: 'Example order with minimal required parameters',
  value: { amount: 500, currency: 'GBP' },
}
export const ReqOrderAdditionalV2Example = {
  summary: 'Example order with additional parameters',
  value: {
    amount: 500,
    currency: 'GBP',
    capture_mode: 'manual',
    cancel_authorised_after: 'PT30M',
    expire_pending_after: 'PT15M',
    customer: { email: 'example@example.com', date_of_birth: '1990-01-01' },
    description: 'Example product',
    shipping: {
      address: {
        street_line_1: '7 Westferry Circus',
        city: 'London',
        country_code: 'GB',
        postcode: 'E14 4HD',
      },
    },
    enforce_challenge: 'forced',
    metadata: { product_type: 'Example' },
    merchant_order_data: { url: 'https://www.example.com/orders/12345' },
    redirect_url: 'https://www.example.com/redirect',
    statement_descriptor_suffix: '12345',
  },
}
export const ReqOrderPreAuthExample = {
  summary: 'Example order with pre-authorisation',
  value: {
    amount: 5000,
    currency: 'GBP',
    capture_mode: 'manual',
    authorisation_type: 'pre_authorisation',
    description: 'Hotel reservation deposit',
    cancel_authorised_after: 'PT72H',
  },
}
export const ReqOrderLineItemsExample = {
  summary: 'Example order with line items',
  value: {
    amount: 770,
    currency: 'GBP',
    line_items: [
      {
        name: 'Example item 1',
        type: 'physical',
        quantity: { value: 2, unit: 'kg' },
        unit_price_amount: 100,
        total_amount: 170,
        external_id: 'external_id_123',
        discounts: [{ name: 'Discount 1', amount: 50 }],
        taxes: [{ name: '10% VAT', amount: 20 }],
        image_urls: [
          'https://www.example.com/line-item-image1',
          'https://www.example.com/line-item-image2',
        ],
        description: 'First line item',
        url: 'https://www.example.com',
      },
      {
        name: 'Example item 2',
        type: 'service',
        quantity: { value: 10, unit: 'pieces' },
        unit_price_amount: 100,
        total_amount: 600,
        external_id: 'external_id_456',
        discounts: [{ name: 'Discount 2', amount: 500 }],
        taxes: [{ name: '10% VAT', amount: 100 }],
        image_urls: [
          'https://www.example.com/line-item-image3',
          'https://www.example.com/line-item-image4',
        ],
        description: 'Second line item',
        url: 'https://www.example.com',
      },
    ],
  },
}
export const ReqOrderShippingExample = {
  summary: 'Example order with shipping details',
  value: {
    amount: 500,
    currency: 'GBP',
    shipping: {
      address: {
        street_line_1: 'Example Street 123',
        street_line_2: 'II/123',
        region: 'London',
        city: 'London',
        country_code: 'GB',
        postcode: '123456',
      },
      contact: {
        name: 'Example Contact',
        email: 'example.contact@example.com',
        phone: '+441234567890',
      },
      shipments: [
        {
          shipping_company_name: 'Example Shipping Co.',
          tracking_number: '123456789',
          estimated_delivery_date: '2024-12-03T10:15:30+02:00[Europe/Paris]',
          tracking_url: 'https://www.example.com/tracking/123456789',
        },
      ],
    },
  },
}
export const ReqOrderAirlineExample = {
  summary: 'Example order with additional airline data',
  value: {
    amount: 500,
    currency: 'GBP',
    settlement_currency: 'EUR',
    description: 'Example order description',
    customer: {
      full_name: 'Example Customer',
      phone: '+441234567890',
      email: 'example@example.com',
    },
    enforce_challenge: 'forced',
    capture_mode: 'manual',
    cancel_authorised_after: 'PT30M',
    industry_data: {
      type: 'airline',
      booking_id: 'unique-booking-id-12345',
      fulfillment_date: '2023-07-10T14:00:00.069624Z',
      ticket_type: 'flexible',
      crs_code: 'DATS',
      ticket_change_indicator: 'new',
      refundability: 'refundable',
      passengers: [
        { first_name: 'Example', last_name: 'Customer' },
        { first_name: 'John', last_name: 'Doe' },
      ],
      journey_legs: [
        {
          sequence: 1,
          departure_airport_code: 'FRA',
          arrival_airport_code: 'LHR',
          flight_number: '670',
          fare_base_code: 'J',
          travel_date: '2023-07-10T10:00:00.069624Z',
          airline_name: 'AerLingus',
          airline_code: 'EI',
        },
        {
          sequence: 2,
          departure_airport_code: 'LHR',
          arrival_airport_code: 'DUB',
          flight_number: '678',
          fare_base_code: 'J',
          travel_date: '2023-07-10T15:00:00.069624Z',
          airline_name: 'AerLingus',
          airline_code: 'EI',
        },
        {
          sequence: 3,
          departure_airport_code: 'DUB',
          arrival_airport_code: 'LHR',
          flight_number: '679',
          fare_base_code: 'F',
          travel_date: '2023-07-15T10:00:00.069624Z',
          airline_name: 'AerLingus',
          airline_code: 'EI',
        },
        {
          sequence: 4,
          departure_airport_code: 'LHR',
          arrival_airport_code: 'FRA',
          flight_number: '671',
          fare_base_code: 'F',
          travel_date: '2023-07-10T14:00:00.069624Z',
          airline_name: 'AerLingus',
          airline_code: 'EI',
        },
      ],
      booking_url: 'https://example.com/bookings/1234',
    },
    merchant_order_data: {
      url: 'https://www.example.com/ticketnumber-12345',
      reference: 'example_airline_reference',
    },
    redirect_url: 'https://www.example.com/redirect',
  },
}
export const ReqOrderCarRentalExample = {
  summary: 'Example order with additional car rental data',
  value: {
    amount: 500,
    currency: 'GBP',
    settlement_currency: 'GBP',
    description: 'Example car rental order',
    customer: {
      full_name: 'Example Customer',
      phone: '+447700900000',
      email: 'example@example.com',
    },
    enforce_challenge: 'forced',
    capture_mode: 'manual',
    cancel_authorised_after: 'PT30M',
    industry_data: {
      type: 'car_rental',
      booking_id: 'example_booking_id',
      pick_up_date: '2026-03-01T11:00:00Z',
      drop_off_date: '2026-03-05T16:30:00Z',
      refundability: 'partially_refundable',
      pick_up_location: {
        street_line_1: '1 Example Street',
        city: 'London',
        country_code: 'GB',
        postcode: 'SW1A 1AA',
      },
      drop_off_location: {
        street_line_1: '10 Another Road',
        city: 'Manchester',
        country_code: 'GB',
        postcode: 'M1 1AA',
      },
      distance_limit: {
        limit: 500,
        unit: 'miles',
        additional_distance_cost: { amount: 150, currency: 'GBP' },
      },
    },
    merchant_order_data: {
      url: 'https://www.example.com/rental/example_booking_id',
      reference: 'example_car_rental_reference',
    },
    redirect_url: 'https://www.example.com/redirect',
  },
}
export const ReqOrderCryptoExample = {
  summary: 'Example order with additional crypto transaction data',
  value: {
    amount: 26100,
    currency: 'EUR',
    settlement_currency: 'EUR',
    description: 'Customer wants to buy 0.01 BTC',
    customer: { id: 'db186257-3031-4726-98ea-f2260ea115f0' },
    capture_mode: 'manual',
    cancel_authorised_after: 'PT30M',
    industry_data: {
      type: 'crypto',
      transactions: [
        {
          id: '7b2a8ed4-5889-4c0c-a8cc-299aff1c881b',
          status: 'pending',
          recipient_wallet_id: '64a6f159-0a60-a446-880e-e449a1f62f7c',
        },
      ],
      subseller_mcc: '1234',
      subseller_url: 'https://example.com',
    },
    merchant_order_data: {
      url: 'https://www.example.com/cryptotransactionnumber-12345',
      reference: 'example_crypto_reference',
    },
    redirect_url: 'https://www.example.com/redirect',
  },
}
export const ReqOrderMarketplaceExample = {
  summary: 'Example order with additional marketplace data',
  value: {
    amount: 10000,
    currency: 'EUR',
    industry_data: {
      type: 'marketplace',
      subseller: {
        id: '123-45-67',
        name: 'Example Subseller',
        website: 'https://example.com/123-45-67',
        phone: '+441234567890',
        address: {
          street_line_1: '1 Canada Square',
          street_line_2: 'Revolut LTD, Level 39',
          postcode: 'E14 4HD',
          country_code: 'GB',
          country_subdivision_code: 'GB-LND',
          city: 'London',
          region: 'Greater London',
        },
      },
    },
  },
}
export const ReqOrderEventExample = {
  summary: 'Example order with additional event data',
  value: {
    amount: 100,
    currency: 'GBP',
    industry_data: {
      type: 'event',
      booking_id: 'example_booking_123',
      events: [
        {
          start_date: '2025-03-04T14:00:00Z',
          end_date: '2025-03-04T17:00:00Z',
          supplier: 'Example Supplier',
          supplier_payment_date: '2025-03-03T14:00:15Z',
          name: 'Example Event',
          location: {
            street_line_1: 'Example Street 123',
            street_line_2: 'II/123',
            region: 'London',
            city: 'London',
            country_code: 'GB',
            postcode: '123456',
          },
          category: 'exhibition',
          market: 'primary',
          tickets: [
            { id: 'example_ticket_1', transferable: false, refundability: 'partially_refundable' },
            { id: 'example_ticket_2', transferable: true, refundability: 'non_refundable' },
            { id: 'example_ticket_3' },
          ],
        },
      ],
    },
  },
}
export const ReqOrderLodgingExample = {
  summary: 'Example order with additional lodging data',
  value: {
    amount: 100,
    currency: 'GBP',
    industry_data: {
      type: 'lodging',
      booking_id: 'example_booking_123',
      check_in_date: '2025-05-01T15:00:00Z',
      check_out_date: '2025-05-05T11:00:00Z',
      supplier_payment_date: '2025-05-05T11:00:00Z',
      category: 'bed_and_breakfast',
      booking_type: 'flexible',
      refundability: 'partially_refundable',
      location: {
        street_line_1: 'Example Street 123',
        street_line_2: 'II/123',
        region: 'London',
        city: 'London',
        country_code: 'GB',
        postcode: '123456',
      },
      guests: [
        { first_name: 'First', last_name: 'Guest' },
        { first_name: 'Second', last_name: 'Guest' },
      ],
    },
  },
}
export const ResOrderMinExample = {
  summary: 'Example order response with minimal required parameters',
  value: {
    id: '6516e61c-d279-a454-a837-bc52ce55ed49',
    token: '0adc0e3c-ab44-4f33-bcc0-534ded7354ce',
    type: 'payment',
    state: 'pending',
    created_at: '2023-09-29T14:58:36.079398Z',
    updated_at: '2023-09-29T14:58:36.079398Z',
    amount: 500,
    currency: 'GBP',
    outstanding_amount: 500,
    capture_mode: 'automatic',
    authorisation_type: 'final',
    checkout_url: 'https://checkout.revolut.com/payment-link/0adc0e3c-ab44-4f33-bcc0-534ded7354ce',
    enforce_challenge: 'automatic',
  },
}
export const ResOrderAdditionalV2Example = {
  summary: 'Example order response with additional parameters',
  value: {
    id: '6516e6ec-c7f7-a0fb-a6d3-add05fa46d2f',
    token: '1058031d-1e71-4d07-9f97-5ad388a1346c',
    type: 'payment',
    state: 'pending',
    created_at: '2023-09-29T15:02:04.083787Z',
    updated_at: '2023-09-29T15:02:04.083787Z',
    amount: 500,
    currency: 'GBP',
    outstanding_amount: 500,
    capture_mode: 'manual',
    authorisation_type: 'final',
    cancel_authorised_after: 'PT30M',
    description: 'Example product',
    checkout_url: 'https://checkout.revolut.com/payment-link/1058031d-1e71-4d07-9f97-5ad388a1346c',
    redirect_url: 'https://www.example.com/redirect',
    shipping: {
      address: {
        street_line_1: '7 Westferry Circus',
        city: 'London',
        country_code: 'GB',
        postcode: 'E14 4HD',
      },
    },
    metadata: { product_type: 'Example' },
    enforce_challenge: 'forced',
    customer: {
      id: '467646d6-e452-4d1e-a401-703f09cd3818',
      email: 'example@example.com',
      date_of_birth: '1990-01-01',
    },
    merchant_order_data: { url: 'https://example.com/orders/12345' },
    statement_descriptor_suffix: '12345',
  },
}
export const ResOrderPreAuthExample = {
  summary: 'Example order response with pre-authorisation and card payment',
  value: {
    id: '6516e61c-d279-a454-a837-bc52ce55ed49',
    token: '0adc0e3c-ab44-4f33-bcc0-534ded7354ce',
    type: 'payment',
    state: 'authorised',
    created_at: '2023-09-29T14:58:36.079398Z',
    updated_at: '2023-09-29T14:58:36.079398Z',
    amount: 5000,
    currency: 'GBP',
    outstanding_amount: 5000,
    capture_mode: 'manual',
    authorisation_type: 'pre_authorisation',
    cancel_authorised_after: 'PT72H',
    description: 'Hotel reservation deposit',
    checkout_url: 'https://checkout.revolut.com/payment-link/0adc0e3c-ab44-4f33-bcc0-534ded7354ce',
    enforce_challenge: 'automatic',
    payments: [
      {
        id: '6516f38a-a12b-aca3-83f2-6ed16d6ed246',
        state: 'authorised',
        created_at: '2023-09-29T14:55:54.579311Z',
        updated_at: '2023-09-29T14:56:38.403232Z',
        amount: 5000,
        currency: 'GBP',
        settled_amount: 5000,
        settled_currency: 'GBP',
        billing_address: { country_code: 'GB', postcode: 'SW1A 1AA' },
        risk_level: 'low',
        fees: [],
        payer: { email: 'example.payer@example.com', phone: '+447911123456' },
        payment_method: {
          type: 'card',
          card_brand: 'visa',
          funding: 'credit',
          commercial: false,
          card_country_code: 'GB',
          card_bin: '411111',
          card_last_four: '1111',
          card_expiry: '12/25',
          cardholder_name: 'Example Holder',
          capture_deadline: '2023-10-06T14:55:54.579311Z',
          fingerprint: '1JAllfQY4POhBV8DaddAQ4LC5RbMP8LMLvUdJW4s5JY=',
          network_transaction_id: '1234567890123456',
        },
      },
    ],
  },
}
export const ResOrderLineItemsExample = {
  description: 'Example order response with line items',
  value: {
    id: '66bcc998-4209-ac6e-96fe-2910b949c516',
    token: '0bcfcc1d-9ee9-4476-b36c-cf4abba2e45a',
    type: 'payment',
    state: 'pending',
    created_at: '2024-08-14T15:13:28.814729Z',
    updated_at: '2024-08-14T15:13:28.814729Z',
    amount: 770,
    currency: 'GBP',
    outstanding_amount: 770,
    capture_mode: 'automatic',
    authorisation_type: 'final',
    checkout_url: 'https://checkout.revolut.com/payment-link/0bcfcc1d-9ee9-4476-b36c-cf4abba2e45a',
    enforce_challenge: 'automatic',
    line_items: [
      {
        name: 'Example item 1',
        unit_price_amount: 100,
        quantity: { value: 2, unit: 'kg' },
        type: 'physical',
        discounts: [{ name: 'Discount 1', amount: 50 }],
        taxes: [{ name: '10% VAT', amount: 20 }],
        total_amount: 170,
        image_urls: [
          'https://www.example.com/line-item-image1',
          'https://www.example.com/line-item-image2',
        ],
        description: 'First line item',
        external_id: 'external_id_123',
        url: 'https://www.example.com',
      },
      {
        name: 'Example item 2',
        unit_price_amount: 100,
        quantity: { value: 10, unit: 'pieces' },
        type: 'service',
        discounts: [{ name: 'Discount 2', amount: 500 }],
        taxes: [{ name: '10% VAT', amount: 100 }],
        total_amount: 600,
        image_urls: [
          'https://www.example.com/line_item_image3',
          'https://www.example.com/line_item_image4',
        ],
        description: 'Second line item',
        external_id: 'external_id_456',
        url: 'https://www.example.com',
      },
    ],
  },
}
export const ResOrderShippingExample = {
  summary: 'Example order response with shipping details',
  value: {
    id: '66c5e449-36d3-af78-a832-328150ddc6a3',
    token: 'b1145e3e-30c7-4dd6-b84c-680dccd39dde',
    type: 'payment',
    state: 'pending',
    created_at: '2024-08-21T12:57:45.793605Z',
    updated_at: '2024-08-21T12:57:45.793605Z',
    amount: 770,
    currency: 'GBP',
    outstanding_amount: 770,
    capture_mode: 'automatic',
    authorisation_type: 'final',
    checkout_url: 'https://checkout.revolut.com/payment-link/b1145e3e-30c7-4dd6-b84c-680dccd39dde',
    shipping: {
      address: {
        street_line_1: 'Example Street 123',
        street_line_2: 'II/123',
        region: 'London',
        city: 'London',
        country_code: 'GB',
        postcode: '123456',
      },
      contact: {
        name: 'Example Contact',
        email: 'example.contact@example.com',
        phone: '+441234567890',
      },
      shipments: [
        {
          shipping_company_name: 'Example Shipping Co.',
          tracking_number: '123456789',
          estimated_delivery_date: '2024-12-03T10:15:30+02:00[Europe/Paris]',
          tracking_url: 'https://www.example.com/tracking/123456789',
        },
      ],
    },
    enforce_challenge: 'automatic',
  },
}
export const ResOrderAirlineExample = {
  summary: 'Example order response with additional airline data',
  value: {
    id: '6516ed0c-098f-aa19-80e5-9d92f52b35e0',
    token: '061f2c63-e36b-421e-9ece-5adfcd580886',
    type: 'payment',
    state: 'pending',
    created_at: '2023-09-29T15:28:12.114992Z',
    updated_at: '2023-09-29T15:28:12.114992Z',
    amount: 500,
    currency: 'GBP',
    outstanding_amount: 500,
    settlement_currency: 'EUR',
    capture_mode: 'manual',
    authorisation_type: 'final',
    description: 'Example order description',
    checkout_url: 'https://checkout.revolut.com/payment-link/061f2c63-e36b-421e-9ece-5adfcd580886',
    redirect_url: 'https://www.example.com/redirect',
    cancel_authorised_after: 'PT30M',
    industry_data: {
      type: 'airline',
      booking_id: 'unique-booking-id-12345',
      fulfillment_date: '2023-07-10T14:00:00.069624Z',
      ticket_type: 'flexible',
      crs_code: 'DATS',
      ticket_change_indicator: 'new',
      refundability: 'refundable',
      passengers: [
        { first_name: 'Example', last_name: 'Customer' },
        { first_name: 'John', last_name: 'Doe' },
      ],
      journey_legs: [
        {
          sequence: 1,
          departure_airport_code: 'FRA',
          arrival_airport_code: 'LHR',
          flight_number: '670',
          fare_base_code: 'J',
          travel_date: '2023-07-10T10:00:00.069624Z',
          airline_name: 'AerLingus',
          airline_code: 'EI',
        },
        {
          sequence: 2,
          departure_airport_code: 'LHR',
          arrival_airport_code: 'DUB',
          flight_number: '678',
          fare_base_code: 'J',
          travel_date: '2023-07-10T15:00:00.069624Z',
          airline_name: 'AerLingus',
          airline_code: 'EI',
        },
        {
          sequence: 3,
          departure_airport_code: 'DUB',
          arrival_airport_code: 'LHR',
          flight_number: '679',
          fare_base_code: 'F',
          travel_date: '2023-07-15T10:00:00.069624Z',
          airline_name: 'AerLingus',
          airline_code: 'EI',
        },
        {
          sequence: 4,
          departure_airport_code: 'LHR',
          arrival_airport_code: 'FRA',
          flight_number: '671',
          fare_base_code: 'F',
          travel_date: '2023-07-10T14:00:00.069624Z',
          airline_name: 'AerLingus',
          airline_code: 'EI',
        },
      ],
      booking_url: 'https://example.com/bookings/1234',
    },
    enforce_challenge: 'forced',
    customer: {
      id: 'db186257-3031-4726-98ea-f2260ea115f0',
      email: 'example@example.com',
      phone: '+441234567890',
      full_name: 'Example Customer',
    },
    merchant_order_data: {
      url: 'https://www.example.com/ticketnumber-12345',
      reference: 'example_airline_reference',
    },
  },
}
export const ResOrderCarRentalExample = {
  summary: 'Example order response with additional car rental data',
  value: {
    id: '6516ed0c-098f-aa19-80e5-9d92f52b35e0',
    token: '061f2c63-e36b-421e-9ece-5adfcd580886',
    type: 'payment',
    state: 'pending',
    created_at: '2025-01-29T15:28:12.114992Z',
    updated_at: '2025-01-29T15:28:12.114992Z',
    amount: 500,
    currency: 'GBP',
    outstanding_amount: 500,
    settlement_currency: 'GBP',
    capture_mode: 'manual',
    authorisation_type: 'final',
    description: 'Example car rental order',
    checkout_url: 'https://checkout.revolut.com/payment-link/061f2c63-e36b-421e-9ece-5adfcd580886',
    redirect_url: 'https://www.example.com/redirect',
    cancel_authorised_after: 'PT30M',
    industry_data: {
      type: 'car_rental',
      booking_id: 'example_booking_id',
      pick_up_date: '2026-03-01T11:00:00Z',
      drop_off_date: '2026-03-05T16:30:00Z',
      refundability: 'partially_refundable',
      pick_up_location: {
        street_line_1: '1 Example Street',
        city: 'London',
        country_code: 'GB',
        postcode: 'SW1A 1AA',
      },
      drop_off_location: {
        street_line_1: '10 Another Road',
        city: 'Manchester',
        country_code: 'GB',
        postcode: 'M1 1AA',
      },
      distance_limit: {
        limit: 500,
        unit: 'miles',
        additional_distance_cost: { amount: 150, currency: 'GBP' },
      },
    },
    enforce_challenge: 'forced',
    customer: {
      id: 'db186257-3031-4726-98ea-f2260ea115f0',
      email: 'example@example.com',
      phone: '+447700900000',
      full_name: 'Example Customer',
    },
    merchant_order_data: {
      url: 'https://www.example.com/rental/example_booking_id',
      reference: 'example_car_rental_reference',
    },
  },
}
export const ResOrderCryptoExample = {
  summary: 'Example order response with additional crypto transaction data',
  value: {
    id: '6516edb9-74af-ae47-829b-1475e807a8d7',
    token: '1e619c26-d954-4d45-94ab-aba1e407fcee',
    type: 'payment',
    state: 'pending',
    created_at: '2023-09-29T15:31:05.746826Z',
    updated_at: '2023-09-29T15:31:05.746826Z',
    amount: 26100,
    currency: 'EUR',
    outstanding_amount: 26100,
    settlement_currency: 'EUR',
    capture_mode: 'manual',
    authorisation_type: 'final',
    description: 'Customer wants to buy 0.01 BTC',
    checkout_url: 'https://checkout.revolut.com/payment-link/1e619c26-d954-4d45-94ab-aba1e407fcee',
    redirect_url: 'https://www.example.com/redirect',
    industry_data: {
      type: 'crypto',
      transactions: [
        {
          id: '7b2a8ed4-5889-4c0c-a8cc-299aff1c881b',
          status: 'pending',
          recipient_wallet_id: '64a6f159-0a60-a446-880e-e449a1f62f7c',
        },
      ],
      subseller_mcc: '1234',
      subseller_url: 'https://example.com',
    },
    enforce_challenge: 'automatic',
    customer: {
      id: 'db186257-3031-4726-98ea-f2260ea115f0',
      email: 'example@example.com',
      phone: '+44123456789',
      full_name: 'Example Customer',
    },
    merchant_order_data: {
      url: 'https://www.example.com/cryptotransactionnumber-12345',
      reference: 'example_crypto_reference',
    },
  },
}
export const ResOrderMarketplaceExample = {
  summary: 'Example order response with additional marketplace data',
  value: {
    id: '670920dc-d343-abf8-963a-68ae1bc8ae58',
    token: '41aabe45-b444-45e6-8363-f0433452e138',
    type: 'payment',
    state: 'pending',
    created_at: '2024-10-11T12:58:04.826974Z',
    updated_at: '2024-10-11T12:58:04.826974Z',
    amount: 10000,
    currency: 'EUR',
    outstanding_amount: 10000,
    capture_mode: 'automatic',
    authorisation_type: 'final',
    checkout_url: 'https://checkout.revolut.com/payment-link/41aabe45-b444-45e6-8363-f0433452e138',
    industry_data: {
      type: 'marketplace',
      subseller: {
        id: '123-45-67',
        name: 'Example Subseller',
        address: {
          street_line_1: '1 Canada Square',
          street_line_2: 'Revolut LTD, Level 39',
          region: 'Greater London',
          city: 'London',
          country_code: 'GB',
          country_subdivision_code: 'GB-LND',
          postcode: 'E14 4HD',
        },
        website: 'https://example.com/123-45-67',
        phone: '+441234567890',
      },
    },
    enforce_challenge: 'automatic',
  },
}
export const ResOrderEventExample = {
  summary: 'Example order response with additional event data',
  value: {
    id: '67bf20c4-59a5-a7a9-81ad-052fda5f80eb',
    token: '8737a497-9bae-4647-90bf-1abe2fd9162a',
    type: 'payment',
    state: 'pending',
    created_at: '2025-02-26T14:10:12.804901Z',
    updated_at: '2025-02-26T14:10:12.804901Z',
    amount: 100,
    currency: 'GBP',
    outstanding_amount: 100,
    capture_mode: 'automatic',
    authorisation_type: 'final',
    checkout_url: 'https://checkout.revolut.com/payment-link/8737a497-9bae-4647-90bf-1abe2fd9162a',
    industry_data: {
      type: 'event',
      booking_id: 'example_booking_123',
      events: [
        {
          start_date: '2025-03-04T14:00:00Z',
          end_date: '2025-03-04T17:00:00Z',
          supplier: 'Example Supplier',
          supplier_payment_date: '2025-03-03T14:00:15Z',
          name: 'Example Event',
          location: {
            street_line_1: 'Example Street 123',
            street_line_2: 'II/123',
            region: 'London',
            city: 'London',
            country_code: 'GB',
            postcode: '123456',
          },
          category: 'exhibition',
          market: 'primary',
          tickets: [
            { id: 'example_ticket_1', transferable: false, refundability: 'partially_refundable' },
            { id: 'example_ticket_2', transferable: true, refundability: 'non_refundable' },
            { id: 'example_ticket_3' },
          ],
        },
      ],
    },
    enforce_challenge: 'automatic',
  },
}
export const ResOrderLodgingExample = {
  summary: 'Example order response with additional lodging data',
  value: {
    id: '67c70d42-1545-a73d-a4a5-35b7ac49e1da',
    token: '9effe2b6-8907-4954-9e9b-696f763f7e08',
    type: 'payment',
    state: 'pending',
    created_at: '2025-03-04T14:25:06.099782Z',
    updated_at: '2025-03-04T14:25:06.099782Z',
    amount: 100,
    currency: 'GBP',
    outstanding_amount: 100,
    capture_mode: 'automatic',
    authorisation_type: 'final',
    checkout_url: 'https://checkout.revolut.com/payment-link/9effe2b6-8907-4954-9e9b-696f763f7e08',
    industry_data: {
      type: 'lodging',
      booking_id: 'example_booking_123',
      check_out_date: '2025-05-05T11:00:00Z',
      booking_type: 'flexible',
      refundability: 'partially_refundable',
      location: {
        street_line_1: 'Example Street 123',
        street_line_2: 'II/123',
        region: 'London',
        city: 'London',
        country_code: 'GB',
        postcode: '123456',
      },
      guests: [
        { first_name: 'First', last_name: 'Guest' },
        { first_name: 'Second', last_name: 'Guest' },
      ],
      check_in_date: '2025-05-01T15:00:00Z',
      supplier_payment_date: '2025-05-05T11:00:00Z',
      category: 'bed_and_breakfast',
    },
    enforce_challenge: 'automatic',
  },
}
export const ResOrderSubscriptionExample = {
  summary: 'Example order response with subscription data (cycle billing, no usage-based items)',
  value: {
    id: '7a1b2c3d-4e5f-6789-abcd-e1234567890a',
    token: '9f8e7d6c-5b4a-3210-fedc-ba0987654321',
    type: 'payment',
    state: 'completed',
    created_at: '2025-06-15T10:30:00.000000Z',
    updated_at: '2025-06-15T10:31:00.000000Z',
    amount: 1999,
    currency: 'GBP',
    outstanding_amount: 0,
    capture_mode: 'automatic',
    authorisation_type: 'final',
    checkout_url: 'https://checkout.revolut.com/payment-link/9f8e7d6c-5b4a-3210-fedc-ba0987654321',
    enforce_challenge: 'automatic',
    subscription_data: {
      subscription_id: 'e2862e0e-66e8-4623-bdd6-7da59b85365d',
      active_cycle_id: 'a1b2c3d4-5678-9012-abcd-ef1234567890',
      billing_reason: 'cycle_billing',
    },
  },
}
export const ReqOrderUpdateExample = {
  summary: 'Example order update',
  value: {
    amount: 1000,
    currency: 'EUR',
    settlement_currency: 'GBP',
    capture_mode: 'manual',
    cancel_authorised_after: 'P3D',
    metadata: { example_key: 'example_value' },
    merchant_order_data: { url: 'https://example.com/orders/12345' },
    statement_descriptor_suffix: '12345',
  },
}
export const ResOrderUpdateExample = {
  summary: 'Example order update response',
  value: {
    id: '651a941a-02ef-af6f-9b6c-458c652e2c6a',
    token: '0aa685ee-8d86-441d-bedd-3f7fbf41731b',
    type: 'payment',
    state: 'pending',
    created_at: '2023-10-02T09:57:46.498026Z',
    updated_at: '2023-10-02T11:54:46.648414Z',
    amount: 1000,
    currency: 'EUR',
    outstanding_amount: 1000,
    settlement_currency: 'GBP',
    capture_mode: 'manual',
    cancel_authorised_after: 'P3D',
    checkout_url: 'https://checkout.revolut.com/payment-link/0aa685ee-8d86-441d-bedd-3f7fbf41731b',
    metadata: { example_key: 'example_value' },
    enforce_challenge: 'automatic',
    merchant_order_data: { url: 'https://example.com/orders/12345' },
    statement_descriptor_suffix: '12345',
  },
}
export const ReqOrderIncrementAuthBasicExample = {
  summary: 'Example increment with minimal required parameters',
  value: { amount: 600 },
}
export const ReqOrderIncrementAuthAdditionalExample = {
  summary: 'Example increment with additional parameters',
  value: {
    amount: 6000,
    reference: 'CHG-67890',
    line_items: [
      {
        name: 'Minibar',
        type: 'physical',
        quantity: { value: 1 },
        unit_price_amount: 2500,
        total_amount: 2500,
      },
      {
        name: 'Room service',
        type: 'physical',
        quantity: { value: 1 },
        unit_price_amount: 3500,
        total_amount: 3500,
      },
    ],
  },
}
export const ResOrderIncrementProcessingExample = {
  summary: 'Increment in progress',
  value: {
    id: '6920869a-8d8d-aefd-a3c3-8fe4690e4323',
    token: '0823794d-28e9-4fdd-a130-3293ff9dd57b',
    type: 'payment',
    state: 'processing',
    created_at: '2025-11-21T15:34:50.351537Z',
    updated_at: '2025-11-21T15:35:12.123456Z',
    amount: 500,
    currency: 'EUR',
    outstanding_amount: 500,
    capture_mode: 'manual',
    authorisation_type: 'pre_authorisation',
    incremental_authorisations: [
      { new_amount: 600, old_amount: 500, state: 'processing', reference: '1263738' },
    ],
    payments: [
      {
        id: '696a4ce4-2aaf-a008-9f26-f47cf8ab1678',
        state: 'authorisation_started',
        created_at: '2025-11-21T15:34:50.474085Z',
        updated_at: '2025-11-21T15:35:12.300608Z',
        token: '928f25b1-121c-4669-ab9f-d0b7a5804576',
        amount: 600,
        authorised_amount: 500,
        currency: 'EUR',
        settled_amount: 500,
        settled_currency: 'EUR',
        billing_address: { country_code: 'US', postcode: '94102' },
        risk_level: 'low',
        fees: [],
        payer: { email: 'example.payer@example.com', phone: '+447911123456' },
        payment_method: {
          type: 'card',
          card_brand: 'visa',
          funding: 'debit',
          commercial: false,
          card_country_code: 'US',
          card_bin: '424242',
          card_last_four: '4242',
          card_expiry: '12/35',
          cardholder_name: 'Example Customer',
          checks: {
            three_ds: { eci: '05', state: 'verified', version: 2 },
            cvv_verification: 'not_processed',
            address: 'n_a',
            postcode: 'n_a',
            cardholder: 'n_a',
          },
          fingerprint: 'aadDmPDArelhtk5QK3zqccaPi39zEDp6/uKuUsA9LHE=',
          network_transaction_id: '1234567890123456',
          authorisation_code: '100000',
          arn: '12345678912345678912345',
          capture_deadline: '2025-11-28T15:34:50.513Z',
        },
      },
    ],
    checkout_url: 'https://checkout.revolut.com/payment-link/0823794d-28e9-4fdd-a130-3293ff9dd57b',
    enforce_challenge: 'automatic',
  },
}
export const ResOrderIncrementAuthorisedExample = {
  summary: 'Increment authorised successfully',
  value: {
    id: '6920869a-8d8d-aefd-a3c3-8fe4690e4323',
    token: '0823794d-28e9-4fdd-a130-3293ff9dd57b',
    type: 'payment',
    state: 'authorised',
    created_at: '2025-11-21T15:34:50.351537Z',
    updated_at: '2025-11-21T15:35:15.789012Z',
    amount: 600,
    currency: 'EUR',
    outstanding_amount: 600,
    capture_mode: 'manual',
    authorisation_type: 'pre_authorisation',
    incremental_authorisations: [
      { new_amount: 600, old_amount: 500, state: 'authorised', reference: '1263738' },
    ],
    payments: [
      {
        id: '696a4ce4-2aaf-a008-9f26-f47cf8ab1678',
        state: 'authorised',
        created_at: '2025-11-21T15:34:50.474085Z',
        updated_at: '2025-11-21T15:35:15.789012Z',
        token: '928f25b1-121c-4669-ab9f-d0b7a5804576',
        amount: 600,
        authorised_amount: 600,
        currency: 'EUR',
        settled_amount: 600,
        settled_currency: 'EUR',
        billing_address: { country_code: 'US', postcode: '94102' },
        risk_level: 'low',
        fees: [],
        payer: { email: 'example.payer@example.com', phone: '+447911123456' },
        payment_method: {
          type: 'card',
          card_brand: 'visa',
          funding: 'debit',
          commercial: false,
          card_country_code: 'US',
          card_bin: '424242',
          card_last_four: '4242',
          card_expiry: '12/35',
          cardholder_name: 'Example Customer',
          checks: {
            three_ds: { eci: '05', state: 'verified', version: 2 },
            cvv_verification: 'not_processed',
            address: 'n_a',
            postcode: 'n_a',
            cardholder: 'n_a',
          },
          fingerprint: 'aadDmPDArelhtk5QK3zqccaPi39zEDp6/uKuUsA9LHE=',
          network_transaction_id: '1234567890123456',
          authorisation_code: '100000',
          arn: '12345678912345678912345',
          capture_deadline: '2025-11-28T15:34:50.513Z',
        },
      },
    ],
  },
}
export const ResOrderIncrementDeclinedExample = {
  summary: 'Increment declined',
  value: {
    id: '6920869a-8d8d-aefd-a3c3-8fe4690e4323',
    token: '0823794d-28e9-4fdd-a130-3293ff9dd57b',
    type: 'payment',
    state: 'authorised',
    created_at: '2025-11-21T15:34:50.351537Z',
    updated_at: '2025-11-21T15:35:15.789012Z',
    amount: 500,
    currency: 'EUR',
    outstanding_amount: 500,
    capture_mode: 'manual',
    authorisation_type: 'pre_authorisation',
    incremental_authorisations: [
      {
        new_amount: 600,
        old_amount: 500,
        state: 'declined',
        reference: '1263738',
        reason: 'insufficient_funds',
      },
    ],
    payments: [
      {
        id: '696a4ce4-2aaf-a008-9f26-f47cf8ab1678',
        state: 'authorised',
        created_at: '2025-11-21T15:34:50.474085Z',
        updated_at: '2025-11-21T15:35:15.789012Z',
        token: '928f25b1-121c-4669-ab9f-d0b7a5804576',
        amount: 500,
        authorised_amount: 500,
        currency: 'EUR',
        settled_amount: 500,
        settled_currency: 'EUR',
        billing_address: { country_code: 'US', postcode: '94102' },
        risk_level: 'low',
        fees: [],
        payer: { email: 'example.payer@example.com', phone: '+447911123456' },
        payment_method: {
          type: 'card',
          card_brand: 'visa',
          funding: 'debit',
          commercial: false,
          card_country_code: 'US',
          card_bin: '424242',
          card_last_four: '4242',
          card_expiry: '12/35',
          cardholder_name: 'Example Customer',
          checks: {
            three_ds: { eci: '05', state: 'verified', version: 2 },
            cvv_verification: 'not_processed',
            address: 'n_a',
            postcode: 'n_a',
            cardholder: 'n_a',
          },
          fingerprint: 'aadDmPDArelhtk5QK3zqccaPi39zEDp6/uKuUsA9LHE=',
          network_transaction_id: '1234567890123456',
          authorisation_code: '100000',
          arn: '12345678912345678912345',
          capture_deadline: '2025-11-28T15:34:50.513Z',
        },
      },
    ],
  },
}
export const ResErrorIncrementInvalidAmountExample = {
  summary: 'Invalid amount',
  value: {
    code: 'validation',
    message: 'New amount: 3 should be greater or equal to order amount: 500',
    timestamp: 1768397646286,
  },
}
export const ResErrorIncrementInvalidStateExample = {
  summary: 'Invalid state',
  value: {
    code: 'bad_state',
    message:
      'No authorised card not present payment found for order 69732536-0379-a2e2-8983-15e7184f8fc6.',
    timestamp: 1768397646286,
  },
}
export const ResErrorIncrementInvalidAuthTypeExample = {
  summary: 'Wrong authorisation type',
  value: {
    code: 'order_invalid_authorisation_type',
    message:
      'Operation cannot be performed for order 697325ca-a9a2-a922-8df5-c603664da5a5 because order authorisation type is final and expected is pre_authorisation',
    timestamp: 1768397646286,
  },
}
export const ReqOrderCaptureMinExample = {
  summary: 'Capture with amount only',
  value: { amount: 100 },
}
export const ReqOrderCaptureLineItemsExample = {
  summary: 'Capture with amount and line items',
  value: {
    amount: 770,
    line_items: [
      {
        name: 'Example item 1',
        type: 'physical',
        quantity: { value: 2, unit: 'kg' },
        unit_price_amount: 100,
        total_amount: 170,
        external_id: 'external_id_123',
        discounts: [{ name: 'Discount 1', amount: 50 }],
        taxes: [{ name: '10% VAT', amount: 20 }],
      },
      {
        name: 'Example item 2',
        type: 'service',
        quantity: { value: 10, unit: 'pieces' },
        unit_price_amount: 100,
        total_amount: 600,
        external_id: 'external_id_456',
        discounts: [{ name: 'Discount 2', amount: 500 }],
        taxes: [{ name: '10% VAT', amount: 100 }],
      },
    ],
  },
}
export const ResOrderCaptureMinExample = {
  summary: 'Captured order (minimal)',
  value: {
    id: '65c4c739-113d-a608-9128-47c7ca90cbe3',
    token: 'ebc06202-061e-4d0f-8063-99195fad31fb',
    type: 'payment',
    state: 'completed',
    created_at: '2024-02-08T12:21:13.022871Z',
    updated_at: '2024-02-08T12:21:52.194601Z',
    amount: 100,
    currency: 'GBP',
    refunded_amount: 0,
    outstanding_amount: 0,
    capture_mode: 'manual',
    payments: [
      {
        id: '65c4c748-bf0d-af8a-9d69-0fc92bc0ff94',
        state: 'captured',
        created_at: '2024-02-08T12:21:28.803165Z',
        updated_at: '2024-02-08T12:21:52.191352Z',
        token: '74af5a2b-6722-4353-aaf1-cd5926883b60',
        amount: 100,
        currency: 'GBP',
        settled_amount: 100,
        settled_currency: 'GBP',
        billing_address: { country_code: 'US', postcode: '12345' },
        risk_level: 'low',
        fees: [],
        payer: { email: 'example.payer@example.com', phone: '+447911123456' },
        payment_method: {
          type: 'revolut_pay_card',
          card_brand: 'visa',
          funding: 'debit',
          commercial: false,
          card_country_code: 'US',
          card_bin: '529999',
          card_last_four: '0368',
          card_expiry: '12/28',
          cardholder_name: 'Test Holder',
          checks: { three_ds: { state: 'verified', version: 2 } },
          enforce_challenge: 'automatic',
          fingerprint: '1JAllfQY4POhBV8DaddAQ4LC5RbMP8LMLvUdJW4s5JY=',
          network_transaction_id: '1234567890123456',
        },
      },
    ],
  },
}
export const ResOrderCaptureLineItemsExample = {
  summary: 'Captured order with line items',
  value: {
    id: '65c4c739-113d-a608-9128-47c7ca90cbe3',
    token: 'ebc06202-061e-4d0f-8063-99195fad31fb',
    type: 'payment',
    state: 'completed',
    created_at: '2024-02-08T12:21:13.022871Z',
    updated_at: '2024-02-08T12:21:52.194601Z',
    amount: 770,
    currency: 'GBP',
    refunded_amount: 0,
    outstanding_amount: 0,
    capture_mode: 'manual',
    line_items: [
      {
        name: 'Example item 1',
        type: 'physical',
        quantity: { value: 2, unit: 'kg' },
        unit_price_amount: 100,
        total_amount: 170,
        external_id: 'external_id_123',
        discounts: [{ name: 'Discount 1', amount: 50 }],
        taxes: [{ name: '10% VAT', amount: 20 }],
      },
      {
        name: 'Example item 2',
        type: 'service',
        quantity: { value: 10, unit: 'pieces' },
        unit_price_amount: 100,
        total_amount: 600,
        external_id: 'external_id_456',
        discounts: [{ name: 'Discount 2', amount: 500 }],
        taxes: [{ name: '10% VAT', amount: 100 }],
      },
    ],
    payments: [
      {
        id: '65c4c748-bf0d-af8a-9d69-0fc92bc0ff94',
        state: 'captured',
        created_at: '2024-02-08T12:21:28.803165Z',
        updated_at: '2024-02-08T12:21:52.191352Z',
        token: '74af5a2b-6722-4353-aaf1-cd5926883b60',
        amount: 770,
        currency: 'GBP',
        settled_amount: 770,
        settled_currency: 'GBP',
        billing_address: { country_code: 'US', postcode: '12345' },
        risk_level: 'low',
        fees: [],
        payer: { email: 'example.payer@example.com', phone: '+447911123456' },
        payment_method: {
          type: 'revolut_pay_card',
          card_brand: 'visa',
          funding: 'debit',
          commercial: false,
          card_country_code: 'US',
          card_bin: '529999',
          card_last_four: '0368',
          card_expiry: '12/28',
          cardholder_name: 'Test Holder',
          checks: { three_ds: { state: 'verified', version: 2 } },
          enforce_challenge: 'automatic',
          fingerprint: '1JAllfQY4POhBV8DaddAQ4LC5RbMP8LMLvUdJW4s5JY=',
          network_transaction_id: '1234567890123456',
        },
      },
    ],
  },
}
export const ResOrderCancelMinExample = {
  summary: 'Example order response with minimal required parameters',
  value: {
    id: '6516f565-c903-ae7d-8582-0bc70468ec29',
    token: '579462b3-da89-4a46-8690-572d3968573f',
    type: 'payment',
    state: 'cancelled',
    created_at: '2023-09-29T16:03:49.569437Z',
    updated_at: '2023-09-29T16:04:30.727004Z',
    amount: 500,
    currency: 'GBP',
    refunded_amount: 0,
    outstanding_amount: 0,
    capture_mode: 'automatic',
    authorisation_type: 'final',
    enforce_challenge: 'automatic',
  },
}
export const ResOrderCancelAdditionalV2Example = {
  summary: 'Example order response with additional parameters',
  value: {
    id: '6516f379-c03f-adf3-a2bf-24b328909731',
    token: '91533c29-47d1-4ae9-a73f-74225fd4b176',
    type: 'payment',
    state: 'cancelled',
    created_at: '2023-09-29T15:55:37.201407Z',
    updated_at: '2023-09-29T15:56:38.398961Z',
    amount: 500,
    currency: 'GBP',
    refunded_amount: 0,
    outstanding_amount: 500,
    capture_mode: 'manual',
    authorisation_type: 'final',
    cancel_authorised_after: 'PT30M',
    description: 'Example product',
    checkout_url: 'https://checkout.revolut.com/payment-link/91533c29-47d1-4ae9-a73f-74225fd4b176',
    redirect_url: 'https://www.example.com/redirect',
    shipping_address: {
      street_line_1: '7 Westferry Circus',
      city: 'London',
      country_code: 'GB',
      postcode: 'E14 4HD',
    },
    metadata: { product_type: 'Example' },
    payments: [
      {
        id: '6516f38a-a12b-aca3-83f2-6ed16d6ed246',
        state: 'authorised',
        created_at: '2023-09-29T15:55:54.579311Z',
        updated_at: '2023-09-29T15:56:38.403232Z',
        amount: 500,
        currency: 'GBP',
        settled_amount: 500,
        settled_currency: 'GBP',
        billing_address: {
          street_line_1: '26 Atkins Avenue',
          street_line_2: 'New York 42233',
          city: 'SentinelFraudLow',
          country_code: 'GB',
          postcode: 'PE3 9UP',
        },
        risk_level: 'low',
        fees: [],
        payer: { email: 'example.payer@example.com', phone: '+447911123456' },
        payment_method: {
          type: 'revolut_pay_account',
          commercial: false,
          fingerprint: '1JAllfQY4POhBV8DaddAQ4LC5RbMP8LMLvUdJW4s5JY=',
        },
      },
    ],
    enforce_challenge: 'forced',
    customer: {
      id: '3c131306-0a0a-4f54-99d7-3fb2e027c6f7',
      email: 'example@example.com',
      phone: '+441234567890',
      full_name: 'Example Customer',
    },
    merchant_order_data: { url: 'https://example.com/orders/12345' },
    statement_descriptor_suffix: '12345',
  },
}
export const ResOrderCancelLineItemsExample = {
  description: 'Example order response with line items',
  value: {
    id: '66bcc998-4209-ac6e-96fe-2910b949c516',
    token: '0bcfcc1d-9ee9-4476-b36c-cf4abba2e45a',
    type: 'payment',
    state: 'cancelled',
    created_at: '2024-08-14T15:13:28.814729Z',
    updated_at: '2024-08-14T15:13:28.814729Z',
    amount: 770,
    currency: 'GBP',
    outstanding_amount: 770,
    capture_mode: 'automatic',
    authorisation_type: 'final',
    checkout_url: 'https://checkout.revolut.com/payment-link/0bcfcc1d-9ee9-4476-b36c-cf4abba2e45a',
    enforce_challenge: 'automatic',
    line_items: [
      {
        name: 'Example item 1',
        unit_price_amount: 100,
        quantity: { value: 2, unit: 'kg' },
        type: 'physical',
        discounts: [{ name: 'Discount 1', amount: 50 }],
        taxes: [{ name: '10% VAT', amount: 20 }],
        total_amount: 170,
        image_urls: [
          'https://www.example.com/line-item-image1',
          'https://www.example.com/line-item-image2',
        ],
        description: 'First line item',
        external_id: 'external_id_123',
        url: 'https://www.example.com',
      },
      {
        name: 'Example item 2',
        unit_price_amount: 100,
        quantity: { value: 10, unit: 'pieces' },
        type: 'service',
        discounts: [{ name: 'Discount 2', amount: 500 }],
        taxes: [{ name: '10% VAT', amount: 100 }],
        total_amount: 600,
        image_urls: [
          'https://www.example.com/line_item_image3',
          'https://www.example.com/line_item_image4',
        ],
        description: 'Second line item',
        external_id: 'external_id_456',
        url: 'https://www.example.com',
      },
    ],
  },
}
export const ResOrderCancelShippingExample = {
  summary: 'Example order response with shipping details',
  value: {
    id: '66c5e449-36d3-af78-a832-328150ddc6a3',
    token: 'b1145e3e-30c7-4dd6-b84c-680dccd39dde',
    type: 'payment',
    state: 'cancelled',
    created_at: '2024-08-21T12:57:45.793605Z',
    updated_at: '2024-08-21T12:57:45.793605Z',
    amount: 770,
    currency: 'GBP',
    outstanding_amount: 770,
    capture_mode: 'automatic',
    authorisation_type: 'final',
    checkout_url: 'https://checkout.revolut.com/payment-link/b1145e3e-30c7-4dd6-b84c-680dccd39dde',
    shipping: {
      address: {
        street_line_1: 'Example Street 123',
        street_line_2: 'II/123',
        region: 'London',
        city: 'London',
        country_code: 'GB',
        postcode: '123456',
      },
      contact: {
        name: 'Example Contact',
        email: 'example.contact@example.com',
        phone: '+441234567890',
      },
      shipments: [
        {
          shipping_company_name: 'Example Shipping Co.',
          tracking_number: '123456789',
          estimated_delivery_date: '2024-12-03T10:15:30+02:00[Europe/Paris]',
          tracking_url: 'https://www.example.com/tracking/123456789',
        },
      ],
    },
    enforce_challenge: 'automatic',
  },
}
export const ResOrderCancelAirlineExample = {
  summary: 'Example order response with additional airline data',
  value: {
    id: '6516f2f3-fd2c-ac2c-9bf2-3e02711dd3fb',
    token: '245e63f3-1e44-40db-bcd4-4448263d3fa2',
    type: 'payment',
    state: 'cancelled',
    created_at: '2023-09-29T15:53:23.234913Z',
    updated_at: '2023-09-29T16:24:39.366956Z',
    amount: 500,
    currency: 'GBP',
    outstanding_amount: 500,
    settlement_currency: 'EUR',
    capture_mode: 'manual',
    authorisation_type: 'final',
    description: 'Example order description',
    checkout_url: 'https://checkout.revolut.com/payment-link/245e63f3-1e44-40db-bcd4-4448263d3fa2',
    redirect_url: 'https://www.example.com/redirect',
    cancel_authorised_after: 'PT30M',
    industry_data: {
      type: 'airline',
      booking_id: 'unique-booking-id-12345',
      fulfillment_date: '2023-07-10T14:00:00.069624Z',
      ticket_type: 'flexible',
      crs_code: 'DATS',
      ticket_change_indicator: 'new',
      refundability: 'refundable',
      passengers: [
        { first_name: 'Example', last_name: 'Customer' },
        { first_name: 'John', last_name: 'Doe' },
      ],
      journey_legs: [
        {
          sequence: 1,
          departure_airport_code: 'FRA',
          arrival_airport_code: 'LHR',
          flight_number: '670',
          fare_base_code: 'J',
          travel_date: '2023-07-10T10:00:00.069624Z',
          airline_name: 'AerLingus',
          airline_code: 'EI',
        },
        {
          sequence: 2,
          departure_airport_code: 'LHR',
          arrival_airport_code: 'DUB',
          flight_number: '678',
          fare_base_code: 'J',
          travel_date: '2023-07-10T15:00:00.069624Z',
          airline_name: 'AerLingus',
          airline_code: 'EI',
        },
        {
          sequence: 3,
          departure_airport_code: 'DUB',
          arrival_airport_code: 'LHR',
          flight_number: '679',
          fare_base_code: 'F',
          travel_date: '2023-07-15T10:00:00.069624Z',
          airline_name: 'AerLingus',
          airline_code: 'EI',
        },
        {
          sequence: 4,
          departure_airport_code: 'LHR',
          arrival_airport_code: 'FRA',
          flight_number: '671',
          fare_base_code: 'F',
          travel_date: '2023-07-10T14:00:00.069624Z',
          airline_name: 'AerLingus',
          airline_code: 'EI',
        },
      ],
      booking_url: 'https://example.com/bookings/1234',
    },
    payments: [
      {
        id: '6516f315-f713-a5fd-8299-f28820937409',
        state: 'failed',
        created_at: '2023-09-29T15:53:57.268142Z',
        updated_at: '2023-09-29T16:24:39.374460Z',
        amount: 500,
        currency: 'GBP',
        settled_amount: 576,
        settled_currency: 'EUR',
        risk_level: 'low',
        fees: [],
        payer: { email: 'example.payer@example.com', phone: '+447911123456' },
        payment_method: {
          type: 'card',
          fingerprint: '1JAllfQY4POhBV8DaddAQ4LC5RbMP8LMLvUdJW4s5JY=',
          network_transaction_id: '1234567890123456',
          card_brand: 'mastercard',
          funding: 'credit',
          commercial: false,
          card_country_code: 'MT',
          card_bin: '542071',
          card_last_four: '0016',
          card_expiry: '12/28',
          cardholder_name: 'Example Holder',
          checks: { three_ds: { state: 'verified', version: 2 }, cvv_verification: 'match' },
        },
      },
    ],
    enforce_challenge: 'forced',
    customer: {
      id: 'db186257-3031-4726-98ea-f2260ea115f0',
      email: 'example@example.com',
      phone: '+441234567890',
      full_name: 'Example Customer',
    },
    merchant_order_data: {
      url: 'https://www.airline.com/ticketnumber-12345',
      reference: 'example_airline_reference',
    },
  },
}
export const ResOrderCancelCryptoExample = {
  summary: 'Example order response with additional crypto transaction data',
  value: {
    id: '6516f11e-5eb1-a223-858d-2c9a7f2a7189',
    token: '74dce962-2f86-4d86-98b3-a0c590bccc56',
    type: 'payment',
    state: 'cancelled',
    created_at: '2023-09-29T15:45:34.922508Z',
    updated_at: '2023-09-29T15:50:37.989334Z',
    amount: 26100,
    currency: 'EUR',
    refunded_amount: 0,
    outstanding_amount: 26100,
    settlement_currency: 'EUR',
    capture_mode: 'manual',
    authorisation_type: 'final',
    cancel_authorised_after: 'PT30M',
    description: 'Customer wants to buy 0.01 BTC',
    checkout_url: 'https://checkout.revolut.com/payment-link/74dce962-2f86-4d86-98b3-a0c590bccc56',
    redirect_url: 'https://www.example.com/redirect',
    industry_data: {
      type: 'crypto',
      transactions: [
        {
          id: '7b2a8ed4-5889-4c0c-a8cc-299aff1c881b',
          status: 'pending',
          recipient_wallet_id: '64a6f159-0a60-a446-880e-e449a1f62f7c',
        },
      ],
      subseller_mcc: '1234',
      subseller_url: 'https://example.com',
    },
    payments: [
      {
        id: '6516f139-a0ad-aaf9-a3a5-0f6ee8c9fde5',
        state: 'failed',
        decline_reason: 'technical_error',
        created_at: '2023-09-29T15:46:01.823402Z',
        updated_at: '2023-09-29T15:46:03.199834Z',
        amount: 26100,
        currency: 'EUR',
        settled_amount: 26100,
        settled_currency: 'EUR',
        risk_level: 'low',
        fees: [],
        payer: { email: 'example.payer@example.com', phone: '+447911123456' },
        payment_method: {
          type: 'card',
          fingerprint: '1JAllfQY4POhBV8DaddAQ4LC5RbMP8LMLvUdJW4s5JY=',
          network_transaction_id: '1234567890123456',
          card_brand: 'mastercard',
          funding: 'credit',
          commercial: false,
          card_country_code: 'MT',
          card_bin: '542071',
          card_last_four: '0016',
          card_expiry: '12/28',
          cardholder_name: 'Test Holder',
          checks: { three_ds: { state: 'failed', version: 2 } },
        },
      },
      {
        id: '6516f186-0cf3-aefe-b6da-af1a5dad1630',
        state: 'authorised',
        created_at: '2023-09-29T15:47:18.050227Z',
        updated_at: '2023-09-29T15:50:37.993217Z',
        amount: 26100,
        currency: 'EUR',
        settled_amount: 26100,
        settled_currency: 'EUR',
        billing_address: {
          street_line_1: '26 Atkins Avenue',
          street_line_2: 'New York 42233',
          city: 'SentinelFraudLow',
          country_code: 'GB',
          postcode: 'PE3 9UP',
        },
        risk_level: 'low',
        fees: [],
        payer: { email: 'example.payer@example.com', phone: '+447911123456' },
        payment_method: {
          type: 'revolut_pay_account',
          commercial: false,
          fingerprint: '1JAllfQY4POhBV8DaddAQ4LC5RbMP8LMLvUdJW4s5JY=',
        },
      },
    ],
    enforce_challenge: 'automatic',
    customer: {
      id: '3c131306-0a0a-4f54-99d7-3fb2e027c6f7',
      email: 'example@example.com',
      phone: '+441234567890',
      full_name: 'Example Customer',
    },
    merchant_order_data: {
      url: 'https://www.example.com/cryptotransactionnumber-12345',
      reference: 'example_crypto_reference',
    },
  },
}
export const ResOrderCancelMarketplaceExample = {
  summary: 'Example order response with additional marketplace data',
  value: {
    id: '670920dc-d343-abf8-963a-68ae1bc8ae58',
    token: '41aabe45-b444-45e6-8363-f0433452e138',
    type: 'payment',
    state: 'cancelled',
    created_at: '2024-10-11T12:58:04.826974Z',
    updated_at: '2024-10-11T12:58:04.826974Z',
    amount: 10000,
    currency: 'EUR',
    outstanding_amount: 10000,
    capture_mode: 'automatic',
    authorisation_type: 'final',
    checkout_url: 'https://checkout.revolut.com/payment-link/41aabe45-b444-45e6-8363-f0433452e138',
    industry_data: {
      type: 'marketplace',
      subseller: {
        id: '123-45-67',
        name: 'Example Subseller',
        address: {
          street_line_1: '1 Canada Square',
          street_line_2: 'Revolut LTD, Level 39',
          region: 'Greater London',
          city: 'London',
          country_code: 'GB',
          country_subdivision_code: 'GB-LND',
          postcode: 'E14 4HD',
        },
        website: 'https://example.com/123-45-67',
        phone: '+441234567890',
      },
    },
    enforce_challenge: 'automatic',
  },
}
export const ResOrderCancelEventExample = {
  summary: 'Example order response with additional event data',
  value: {
    id: '67bf20c4-59a5-a7a9-81ad-052fda5f80eb',
    token: '8737a497-9bae-4647-90bf-1abe2fd9162a',
    type: 'payment',
    state: 'cancelled',
    created_at: '2025-02-26T14:10:12.804901Z',
    updated_at: '2025-02-26T14:10:12.804901Z',
    amount: 100,
    currency: 'GBP',
    outstanding_amount: 100,
    capture_mode: 'automatic',
    authorisation_type: 'final',
    checkout_url: 'https://checkout.revolut.com/payment-link/8737a497-9bae-4647-90bf-1abe2fd9162a',
    industry_data: {
      type: 'event',
      booking_id: 'example_booking_123',
      events: [
        {
          start_date: '2025-03-04T14:00:00Z',
          end_date: '2025-03-04T17:00:00Z',
          supplier: 'Example Supplier',
          supplier_payment_date: '2025-03-03T14:00:15Z',
          name: 'Example Event',
          location: {
            street_line_1: 'Example Street 123',
            street_line_2: 'II/123',
            region: 'London',
            city: 'London',
            country_code: 'GB',
            postcode: '123456',
          },
          category: 'exhibition',
          market: 'primary',
          tickets: [
            { id: 'example_ticket_1', transferable: false, refundability: 'partially_refundable' },
            { id: 'example_ticket_2', transferable: true, refundability: 'non_refundable' },
            { id: 'example_ticket_3' },
          ],
        },
      ],
    },
    enforce_challenge: 'automatic',
  },
}
export const ResOrderCancelLodgingExample = {
  summary: 'Example order response with additional lodging data',
  value: {
    id: '67c70d42-1545-a73d-a4a5-35b7ac49e1da',
    token: '9effe2b6-8907-4954-9e9b-696f763f7e08',
    type: 'payment',
    state: 'cancelled',
    created_at: '2025-03-04T14:25:06.099782Z',
    updated_at: '2025-03-04T14:25:06.099782Z',
    amount: 100,
    currency: 'GBP',
    outstanding_amount: 100,
    capture_mode: 'automatic',
    authorisation_type: 'final',
    checkout_url: 'https://checkout.revolut.com/payment-link/9effe2b6-8907-4954-9e9b-696f763f7e08',
    industry_data: {
      type: 'lodging',
      booking_id: 'example_booking_123',
      check_out_date: '2025-05-05T11:00:00Z',
      booking_type: 'flexible',
      refundability: 'partially_refundable',
      location: {
        street_line_1: 'Example Street 123',
        street_line_2: 'II/123',
        region: 'London',
        city: 'London',
        country_code: 'GB',
        postcode: '123456',
      },
      guests: [
        { first_name: 'First', last_name: 'Guest' },
        { first_name: 'Second', last_name: 'Guest' },
      ],
      check_in_date: '2025-05-01T15:00:00Z',
      supplier_payment_date: '2025-05-05T11:00:00Z',
      category: 'bed_and_breakfast',
    },
    enforce_challenge: 'automatic',
  },
}
export const ReqRefundMinExample = {
  summary: 'Refund order with minimal required parameters',
  value: { amount: 100, currency: 'GBP' },
}
export const ReqRefundAdditionalExample = {
  summary: 'Refund order with additional parameters',
  value: {
    amount: 100,
    currency: 'GBP',
    description: 'Example refund description',
    merchant_order_data: { reference: 'example_order_reference_123456' },
    metadata: {
      example_metadata_1: 'Example metadata value 1',
      example_metadata_2: 'Example metadata value 2',
    },
  },
}
export const ResRefundMinExample = {
  summary: 'Refund order response with minimal required parameters',
  value: {
    id: '6852e9a6-5cf0-ac65-8182-6a9c251011ce',
    type: 'refund',
    state: 'processing',
    created_at: '2025-06-18T16:30:30.792962Z',
    updated_at: '2025-06-18T16:30:30.954966Z',
    amount: 100,
    currency: 'GBP',
    outstanding_amount: 100,
    capture_mode: 'automatic',
    authorisation_type: 'final',
    payments: [
      {
        id: '6852e9a6-ca77-a25d-b0be-83191db96e68',
        state: 'refund_validated',
        created_at: '2025-06-18T16:30:30.821411Z',
        updated_at: '2025-06-18T16:30:31.391153Z',
        amount: 100,
        currency: 'GBP',
        settled_amount: -100,
        settled_currency: 'GBP',
        billing_address: { country_code: 'GB', postcode: 'E14 4HD' },
        risk_level: 'low',
        fees: [],
        payer: { email: 'example.payer@example.com', phone: '+447911123456' },
        payment_method: {
          type: 'card',
          fingerprint: '1JAllfQY4POhBV8DaddAQ4LC5RbMP8LMLvUdJW4s5JY=',
          network_transaction_id: '1234567890123456',
          card_brand: 'visa',
          funding: 'credit',
          commercial: false,
          card_country_code: 'GB',
          card_bin: '123456',
          card_last_four: '1234',
          card_expiry: '12/33',
          cardholder_name: 'Example Holder',
        },
      },
    ],
    enforce_challenge: 'automatic',
    related_order_id: '6852e963-d6a9-a5a4-9609-50b3addc5425',
  },
}
export const ResRefundAdditionalExample = {
  summary: 'Refund order response with additional parameters',
  value: {
    id: '6852dd1f-32e1-a7ca-81c5-66e0dbc85122',
    type: 'refund',
    state: 'processing',
    created_at: '2025-06-18T15:37:03.410996Z',
    updated_at: '2025-06-18T15:37:07.691537Z',
    amount: 100,
    currency: 'GBP',
    outstanding_amount: 0,
    capture_mode: 'automatic',
    authorisation_type: 'final',
    description: 'Example refund description',
    metadata: {
      example_metadata_1: 'Example metadata value 1',
      example_metadata_2: 'Example metadata value 2',
    },
    payments: [
      {
        id: '6852dd1f-25df-a855-9481-f5405a03da67',
        state: 'refund_validated',
        created_at: '2025-06-18T15:37:03.557842Z',
        updated_at: '2025-06-18T15:37:07.794313Z',
        amount: 100,
        currency: 'GBP',
        settled_amount: -100,
        settled_currency: 'GBP',
        billing_address: {
          street_line_1: '123 Example Street',
          street_line_2: 'Example City 123456',
          city: 'SentinelFraudLow',
          country_code: 'GB',
          postcode: 'AB1 C23',
        },
        risk_level: 'low',
        fees: [],
        payer: { email: 'example.payer@example.com', phone: '+447911123456' },
        payment_method: {
          type: 'revolut_pay_account',
          commercial: false,
          fingerprint: '1JAllfQY4POhBV8DaddAQ4LC5RbMP8LMLvUdJW4s5JY=',
        },
      },
    ],
    enforce_challenge: 'automatic',
    related_order_id: '6852dc49-b522-a7a2-89e0-09da07982e90',
    customer: {
      id: '03e12eee-ea3c-4282-bb61-221517c47882',
      email: 'example.customer@example.com',
      phone: '+441234567890',
      full_name: 'Example Customer',
      date_of_birth: '1990-01-01',
    },
    merchant_order_data: { reference: 'example_order_reference_123456' },
  },
}
export const ResCustomersListExample = {
  summary: 'List of customers',
  value: {
    next_page_token: '9e5d2caa-bb60-4b5b-b7cf-6345bbdff67e',
    customers: [
      {
        id: '9dfb8491-bfb0-4420-ad63-0fa7bdd3dffb',
        full_name: 'First Customer',
        email: 'first.customer@example.com',
        created_at: '2020-06-24T12:12:56.596703Z',
        updated_at: '2020-06-24T12:12:56.737082Z',
      },
      {
        id: '6c7c97a8-cfc1-4cf3-8b38-26a74fdf1fae',
        full_name: 'Second Customer',
        email: 'second.customer@example.com',
        phone: '+441234567890',
        created_at: '2020-06-24T12:03:39.979397Z',
        updated_at: '2020-06-25T10:03:39.134417Z',
      },
    ],
  },
}
export const ReqCustomerCreationV2Example = {
  summary: 'Create a customer',
  value: {
    full_name: 'Example Customer',
    email: 'example.customer@example.com',
    phone: '+441234567890',
    date_of_birth: '1990-01-01',
  },
}
export const ResCustomerCreatedExample = {
  summary: 'Customer',
  value: {
    id: '6c7c97a8-cfc1-4cf3-8b38-26a74fdf1fae',
    full_name: 'Example Customer',
    email: 'example.customer@example.com',
    phone: '+441234567890',
    created_at: '2020-06-24T12:03:39.979397Z',
    updated_at: '2020-06-24T12:03:39.979397Z',
  },
}
export const ResCustomerV3Example = {
  summary: 'Customer',
  value: {
    id: '6c7c97a8-cfc1-4cf3-8b38-26a74fdf1fae',
    full_name: 'Example Customer',
    email: 'example.customer@example.com',
    phone: '+441234567890',
    created_at: '2020-06-24T12:03:39.979397Z',
    updated_at: '2020-06-25T10:03:39.134417Z',
    payment_methods: [
      {
        id: '648334a8-9546-a983-a81a-efc6d5bdd0be',
        type: 'revolut_pay',
        saved_for: 'merchant',
        created_at: '2023-06-09T14:18:16.577888Z',
      },
      {
        id: 'edef3ba4-60a0-4df3-8f12-e5fc858c2420',
        type: 'card',
        saved_for: 'customer',
        created_at: '2023-03-24T14:15:22Z',
        bin: '459765',
        last_four: '6578',
        expiry_month: 2,
        expiry_year: 2025,
        cardholder_name: 'Example Customer',
        brand: 'visa',
        funding: 'debit',
        issuer: 'EXAMPLE ISSUER',
        issuer_country: 'GB',
        billing_address: {
          street_line_1: '7 Westferry Circus',
          street_line_2: 'Columbus Building',
          postcode: 'E144HD',
          city: 'London',
          region: 'Greater London',
          country_code: 'GB',
        },
      },
      {
        id: '6a0fe961-a961-a8b6-ad17-ab2779165a82',
        type: 'sepa_direct_debit',
        saved_for: 'merchant',
        created_at: '2026-05-22T05:28:01.887482Z',
        debtor_iban_last_four: '3273',
        debtor_name: 'John Doe',
        mandate_reference: '69F1CB61BD99A32C8E20D7FB9E21E146',
        billing_address: {
          street_line_1: 'Bank of England',
          street_line_2: 'Threadneedle St',
          postcode: 'EC2R 8AH',
          city: 'London',
          region: 'Greater London',
          country_code: 'GB',
        },
      },
    ],
  },
}
export const ReqCustomerUpdateV2Example = {
  summary: 'Update a customer',
  value: { email: 'updated.customer@example.com' },
}
export const ResCustomerPaymentMethodsListExample = {
  summary: 'List of payment methods',
  value: {
    payment_methods: [
      {
        id: '648334a8-9546-a983-a81a-efc6d5bdd0be',
        type: 'revolut_pay',
        saved_for: 'merchant',
        created_at: '2023-06-09T14:18:16.577888Z',
      },
      {
        id: 'edef3ba4-60a0-4df3-8f12-e5fc858c2420',
        type: 'card',
        saved_for: 'customer',
        created_at: '2023-03-24T14:15:22Z',
        bin: '459678',
        last_four: '6896',
        expiry_month: 3,
        expiry_year: 2025,
        cardholder_name: 'Example Customer',
        brand: 'visa',
        funding: 'debit',
        issuer: 'EXAMPLE ISSUER',
        issuer_country: 'GB',
        billing_address: {
          street_line_1: '7',
          street_line_2: 'Westferry Circus',
          postcode: 'E144HD',
          city: 'London',
          region: 'Greater London',
          country_code: 'GB',
        },
      },
      {
        id: 'a04406c4-05be-498b-8207-cc1e02a9b3ca',
        type: 'card',
        saved_for: 'merchant',
        created_at: '2023-03-24T14:15:22Z',
        bin: '459885',
        last_four: '7653',
        expiry_month: 12,
        expiry_year: 2026,
        cardholder_name: 'Example Holder',
        brand: 'mastercard',
        funding: 'credit',
        issuer: 'EXAMPLE ISSUER',
        issuer_country: 'GB',
        billing_address: {
          street_line_1: 'Revolut',
          street_line_2: '1 Canada Square',
          postcode: 'EC2V 6DN',
          city: 'London',
          region: 'Greater London',
          country_code: 'GB',
        },
      },
      {
        id: '6a0fe961-a961-a8b6-ad17-ab2779165a82',
        type: 'sepa_direct_debit',
        saved_for: 'merchant',
        created_at: '2026-05-22T05:28:01.887482Z',
        debtor_iban_last_four: '3273',
        debtor_name: 'John Doe',
        mandate_reference: '69F1CB61BD99A32C8E20D7FB9E21E146',
        billing_address: {
          street_line_1: 'Bank of England',
          street_line_2: 'Threadneedle St',
          postcode: 'EC2R 8AH',
          city: 'London',
          region: 'Greater London',
          country_code: 'GB',
        },
      },
    ],
  },
}
export const ResCustomerPaymentMethodCardExample = {
  summary: 'Card payment method',
  value: {
    id: 'edef3ba4-60a0-4df3-8f12-e5fc858c2420',
    type: 'card',
    saved_for: 'customer',
    created_at: '2023-03-24T14:15:22Z',
    bin: '459678',
    last_four: '6896',
    expiry_month: 3,
    expiry_year: 2025,
    cardholder_name: 'Example Customer',
    brand: 'visa',
    funding: 'debit',
    issuer: 'EXAMPLE ISSUER',
    issuer_country: 'GB',
    billing_address: {
      street_line_1: '7',
      street_line_2: 'Westferry Circus',
      postcode: 'E144HD',
      city: 'London',
      region: 'Greater London',
      country_code: 'GB',
    },
  },
}
export const ResCustomerPaymentMethodRevolutPayExample = {
  summary: 'Revolut Pay payment method',
  value: {
    id: '648334a8-9546-a983-a81a-efc6d5bdd0be',
    type: 'revolut_pay',
    saved_for: 'merchant',
    created_at: '2023-06-09T14:18:16.577888Z',
  },
}
export const ResCustomerPaymentMethodSepaDirectDebitExample = {
  summary: 'SEPA Direct Debit payment method',
  value: {
    id: '6a0fe961-a961-a8b6-ad17-ab2779165a82',
    type: 'sepa_direct_debit',
    saved_for: 'merchant',
    created_at: '2026-05-22T05:28:01.887482Z',
    debtor_iban_last_four: '3273',
    debtor_name: 'John Doe',
    mandate_reference: '69F1CB61BD99A32C8E20D7FB9E21E146',
    billing_address: {
      street_line_1: 'Bank of England',
      street_line_2: 'Threadneedle St',
      postcode: 'EC2R 8AH',
      city: 'London',
      region: 'Greater London',
      country_code: 'GB',
    },
  },
}
export const ReqPaymentMethodUpdateExample = {
  summary: 'Update a payment method',
  value: { saved_for: 'customer' },
}
export const ResDisputeListExample = {
  summary: 'List of disputes',
  value: [
    {
      id: 'ab934829-e4ba-4e7f-8a21-365cad85c763',
      state: 'under_review',
      substate: 'arbitration',
      created_at: '2024-06-13T12:06:18.732706Z',
      updated_at: '2024-09-12T22:27:10.005680Z',
      response_due_date: '2024-10-12T22:27:10.005625Z',
      reason_code: '50',
      reason_description: 'Fraud',
      amount: 50,
      currency: 'EUR',
      payment: {
        id: '6666f6c7-3898-a094-9c83-dc0152e0185c',
        order_id: '6666f685-46a7-a7b9-9860-a28a4f3495a4',
        created_at: '2024-06-10T12:51:19.960490Z',
        amount: 50,
        currency: 'EUR',
        payment_method: { type: 'revolut_pay_account' },
      },
    },
    {
      id: '340b85dc-da99-4c5f-9d47-37a45d52a455',
      state: 'lost',
      substate: 'lost_expired',
      created_at: '2024-09-11T21:20:05.659978Z',
      updated_at: '2024-09-12T22:35:31.721921Z',
      response_due_date: '2024-09-22T22:35:31.721860Z',
      reason_code: '12.4',
      reason_description: 'Incorrect Account Number',
      amount: 40,
      currency: 'EUR',
      payment: {
        id: '66e1fc66-7606-a7fb-b2e8-b48fb637783a',
        order_id: '66e1fc4d-5cbe-a692-80aa-1cb912291d55',
        created_at: '2024-09-11T20:24:06.271746Z',
        amount: 40,
        currency: 'EUR',
        payment_method: { type: 'card', card_brand: 'visa', card_last_four: '1234' },
      },
    },
    {
      id: 'e9b5472b-7308-4aea-86a0-d4427bc04c24',
      state: 'lost',
      substate: 'lost_pre_arbitration',
      created_at: '2026-05-22T09:00:00Z',
      updated_at: '2026-05-22T10:15:00Z',
      response_due_date: '2030-12-15T00:00:00Z',
      reason_code: 'OTHER',
      reason_description: 'merchant_dispute',
      amount: 91700,
      currency: 'GBP',
      payment: {
        id: '6a0f2bc4-2137-a1ad-9eb6-b34cf4ca6597',
        order_id: '2bcaf93a-aa87-4d3d-b5c6-62e06051cff2',
        created_at: '2026-05-21T15:59:00.451602Z',
        amount: 1000,
        currency: 'GBP',
        payment_method: {
          type: 'sepa_direct_debit',
          debtor_iban_last_four: '3273',
          debtor_name: 'John Doe',
          mandate_reference: '69F1CB61BD99A32C8E20D7FB9E21E146',
        },
      },
    },
  ],
}
export const ResDisputeCardExample = {
  summary: 'Dispute for a card payment',
  value: {
    id: 'fccc53e9-00e0-4847-9d54-6938e9cdd3ef',
    state: 'lost',
    substate: 'lost_accepted',
    created_at: '2025-03-12T07:00:00.000000Z',
    updated_at: '2025-03-13T10:00:00.000000Z',
    response_due_date: '2025-03-15T12:00:00.000000Z',
    reason_code: '50',
    reason_description: 'Fraud',
    amount: 1500,
    currency: 'EUR',
    payment: {
      id: '67810850-4c48-a25d-8765-d03d36ca6719',
      order_id: '38bd1186-a276-4b14-91b4-5da886481f85',
      created_at: '2025-01-02T10:00:00Z',
      arn: 'P58PC241502Q7800000000A',
      amount: 3000,
      currency: 'EUR',
      payment_method: { type: 'card', card_brand: 'visa', card_last_four: '1234' },
    },
  },
}
export const ResDisputeSepaDirectDebitExample = {
  summary: 'Dispute for a SEPA Direct Debit payment',
  value: {
    id: '7a2d8f4b-1c3e-4a56-b789-0d1e2f3a4b5c',
    state: 'needs_response',
    substate: 'new',
    created_at: '2026-05-22T09:00:00Z',
    updated_at: '2026-05-22T09:00:00Z',
    response_due_date: '2026-06-05T09:00:00Z',
    reason_code: 'OTHER',
    reason_description: 'merchant_dispute',
    amount: 10000,
    currency: 'EUR',
    payment: {
      id: '6a0f2bc4-2137-a1ad-9eb6-b34cf4ca6597',
      order_id: '2bcaf93a-aa87-4d3d-b5c6-62e06051cff2',
      created_at: '2026-05-21T15:59:00.451602Z',
      amount: 10000,
      currency: 'EUR',
      payment_method: {
        type: 'sepa_direct_debit',
        debtor_iban_last_four: '3273',
        debtor_name: 'John Doe',
        mandate_reference: '69F1CB61BD99A32C8E20D7FB9E21E146',
      },
    },
  },
}
export const ResDisputeEvidenceExample = {
  summary: 'Uploaded evidence',
  value: { id: '121ac27c-b00a-44d0-9120-efeeec7c912d' },
}
export const ReqDisputeChallengeMinExample = {
  summary: 'Minimal dispute challenge with reason and evidence',
  value: { reason: 'refund_already_issued', evidences: ['121ac27c-b00a-44d0-9120-efeeec7c912d'] },
}
export const ReqDisputeChallengeWithEvidenceExample = {
  summary: 'Dispute challenge with reason, multiple evidences, and comment',
  value: {
    reason: 'product_already_delivered',
    comment:
      'The customer received the product on 2026-05-10 as confirmed by our delivery records.',
    evidences: ['121ac27c-b00a-44d0-9120-efeeec7c912d', '0010e98d-0653-4dbe-8a4f-70cd5e9491f2'],
  },
}
export const ResSubscriptionPlansListExample = {
  summary: 'List of subscription plans',
  value: {
    next_page_token: '9e5d2caa-bb60-4b5b-b7cf-6345bbdff67e',
    subscription_plans: [
      {
        id: '550e8400-e29b-41d4-a716-446655440000',
        name: 'Premium Plan with 14-days Trial',
        state: 'active',
        trial_duration: 'P14D',
        created_at: '2025-06-05T21:00:00.036001Z',
        updated_at: '2025-06-05T21:00:00.036001Z',
        variations: [
          {
            id: '550e8400-e29b-41d4-a716-446655440001',
            phases: [
              {
                id: '550e8400-e29b-41d4-a716-446655440002',
                ordinal: 1,
                cycle_duration: 'P1Y',
                amount: 99900,
                currency: 'GBP',
              },
            ],
          },
        ],
      },
      {
        id: 'f757b068-f287-43c8-8d05-9c073fecbe73',
        name: 'Enterprise Pro Plan',
        state: 'active',
        created_at: '2026-01-26T08:59:09.433527Z',
        updated_at: '2026-01-26T08:59:09.433527Z',
        variations: [
          {
            id: 'f4e0a171-4f4e-484b-b0a2-22085059af65',
            phases: [
              {
                id: '23319d04-4b23-4ae7-ba54-82112c752683',
                ordinal: 1,
                cycle_duration: 'P1M',
                amount: 990,
                currency: 'GBP',
              },
            ],
          },
          {
            id: '7cf47b0d-3da9-496b-a4e9-fbbe43c33ee3',
            phases: [
              {
                id: 'feed2491-c895-4bfa-ba05-a3a088842d5c',
                ordinal: 1,
                cycle_duration: 'P1Y',
                amount: 9990,
                currency: 'GBP',
              },
            ],
          },
        ],
      },
    ],
  },
}
export const ReqSubscriptionPlanSimpleExample = {
  summary: 'Simple yearly and monthly plan',
  value: {
    name: 'Enterprise Pro Plan',
    variations: [
      { phases: [{ ordinal: 1, cycle_duration: 'P1Y', amount: 99900, currency: 'GBP' }] },
      { phases: [{ ordinal: 1, cycle_duration: 'P1M', amount: 9900, currency: 'GBP' }] },
    ],
  },
}
export const ReqSubscriptionPlanWithTrialDurationExample = {
  summary: 'Plan with trial duration',
  value: {
    name: 'Premium Plan with 14-day Trial',
    trial_duration: 'P14D',
    variations: [
      { phases: [{ ordinal: 1, cycle_duration: 'P1M', amount: 9900, currency: 'GBP' }] },
    ],
  },
}
export const ReqSubscriptionPlanLimitedExample = {
  summary: 'Plan that ends after 12 months',
  value: {
    name: '12-month Limited Plan',
    variations: [
      {
        phases: [
          { ordinal: 1, cycle_duration: 'P1M', cycle_count: 12, amount: 1000, currency: 'GBP' },
        ],
      },
    ],
  },
}
export const ReqSubscriptionPlanUsageBaseExample = {
  summary: 'Usage-based plan with tiered pricing',
  value: {
    name: 'API Usage Plan',
    variations: [
      {
        phases: [
          {
            ordinal: 1,
            cycle_duration: 'P1M',
            subscription_items: [
              {
                name: 'API Calls',
                type: 'usage',
                currency: 'GBP',
                unit: 'calls',
                code: 'api_calls',
                usage_aggregation_method: 'sum',
                tiers: [
                  { upper_quantity_threshold: 1000, amount: 0 },
                  { upper_quantity_threshold: 10000, amount: 10 },
                  { amount: 5 },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
}
export const ReqSubscriptionPlanHybridExample = {
  summary: 'Hybrid plan with flat base fee and usage-based items',
  value: {
    name: 'Professional Plan',
    variations: [
      {
        phases: [
          {
            ordinal: 1,
            cycle_duration: 'P1M',
            subscription_items: [
              {
                name: 'Base Subscription',
                type: 'flat',
                quantity: 1,
                amount: 2900,
                currency: 'GBP',
                unit: 'subscription',
              },
              {
                name: 'API Calls',
                type: 'usage',
                currency: 'GBP',
                unit: 'calls',
                code: 'api_calls',
                usage_aggregation_method: 'sum',
                amount: 10,
              },
              {
                name: 'Storage',
                type: 'usage',
                currency: 'GBP',
                unit: 'gb',
                code: 'storage_gb',
                usage_aggregation_method: 'max',
                package_size: 1,
                tiers: [
                  { upper_quantity_threshold: 10, amount: 0 },
                  { upper_quantity_threshold: 100, amount: 50 },
                  { amount: 30 },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
}
export const ReqSubscriptionPlanPackageExample = {
  summary: 'Usage-based plan with block pricing (price per 1000 units)',
  value: {
    name: 'SMS Plan',
    variations: [
      {
        phases: [
          {
            ordinal: 1,
            cycle_duration: 'P1M',
            subscription_items: [
              {
                name: 'SMS Messages',
                type: 'usage',
                currency: 'GBP',
                unit: 'messages',
                code: 'sms_messages',
                usage_aggregation_method: 'sum',
                package_size: 1000,
                amount: 500,
              },
            ],
          },
        ],
      },
    ],
  },
}
export const ReqSubscriptionPlanWithItemsExample = {
  summary: 'Plan with flat and usage-based subscription items',
  value: {
    name: 'Professional Platform Plan',
    variations: [
      {
        phases: [
          {
            ordinal: 1,
            cycle_duration: 'P1M',
            amount: 4900,
            currency: 'GBP',
            subscription_items: [
              {
                type: 'flat',
                name: 'Platform License',
                unit: 'subscription',
                quantity: 1,
                amount: 4900,
                currency: 'GBP',
              },
              {
                type: 'usage',
                name: 'API Calls',
                unit: 'call',
                code: 'api_calls',
                usage_aggregation_method: 'sum',
                amount: 1,
                currency: 'GBP',
              },
            ],
          },
        ],
      },
    ],
  },
}
export const ResSubscriptionPlanSimpleExample = {
  summary: 'Simple yearly and monthly plan',
  value: {
    id: 'f757b068-f287-43c8-8d05-9c073fecbe73',
    name: 'Enterprise Pro Plan',
    state: 'active',
    created_at: '2026-01-26T08:59:09.433527Z',
    updated_at: '2026-01-26T08:59:09.433527Z',
    variations: [
      {
        id: 'f4e0a171-4f4e-484b-b0a2-22085059af65',
        phases: [
          {
            id: '23319d04-4b23-4ae7-ba54-82112c752683',
            ordinal: 1,
            cycle_duration: 'P1M',
            amount: 990,
            currency: 'GBP',
          },
        ],
      },
      {
        id: '7cf47b0d-3da9-496b-a4e9-fbbe43c33ee3',
        phases: [
          {
            id: 'feed2491-c895-4bfa-ba05-a3a088842d5c',
            ordinal: 1,
            cycle_duration: 'P1Y',
            amount: 9990,
            currency: 'GBP',
          },
        ],
      },
    ],
  },
}
export const ResSubscriptionPlanWithTrialDurationExample = {
  summary: 'Plan with trial duration',
  value: {
    id: '750e8400-e29b-41d4-a716-446655440010',
    name: 'Premium Plan with 14-day Trial',
    trial_duration: 'P14D',
    state: 'active',
    created_at: '2025-06-04T21:00:00.036001Z',
    updated_at: '2025-06-04T21:00:00.036001Z',
    variations: [
      {
        id: '850e8400-e29b-41d4-a716-446655440011',
        phases: [
          {
            id: '950e8400-e29b-41d4-a716-446655440012',
            ordinal: 1,
            cycle_duration: 'P1M',
            amount: 9900,
            currency: 'GBP',
          },
        ],
      },
    ],
  },
}
export const ResSubscriptionPlanLimitedExample = {
  summary: 'Plan that ends after 12 months',
  value: {
    id: '550e8400-e29b-41d4-a716-446655440003',
    name: '12-month Limited Plan',
    state: 'active',
    created_at: '2025-06-05T21:00:00.036001Z',
    updated_at: '2025-06-05T21:00:00.036001Z',
    variations: [
      {
        id: '550e8400-e29b-41d4-a716-446655440004',
        phases: [
          {
            id: '550e8400-e29b-41d4-a716-446655440005',
            ordinal: 1,
            cycle_duration: 'P1M',
            cycle_count: 12,
            amount: 1000,
            currency: 'GBP',
          },
        ],
      },
    ],
  },
}
export const ResSubscriptionPlanUsageBaseExample = {
  summary: 'Usage-based plan with tiered pricing',
  value: {
    id: '8d2c8872-9e8a-4b1a-827c-3f78e1234abc',
    name: 'API Usage Plan',
    state: 'active',
    created_at: '2026-04-15T17:58:36.000Z',
    updated_at: '2026-04-15T17:58:36.000Z',
    variations: [
      {
        id: 'a4e0a171-4f4e-484b-b0a2-22085059df99',
        phases: [
          {
            id: 'ceed2491-c895-4bfa-ba05-a3a088842e11',
            ordinal: 1,
            cycle_duration: 'P1M',
            subscription_items: [
              {
                name: 'API Calls',
                type: 'usage',
                currency: 'GBP',
                unit: 'calls',
                code: 'api_calls',
                usage_aggregation_method: 'sum',
                tiers: [
                  { upper_quantity_threshold: 1000, amount: 0 },
                  { upper_quantity_threshold: 10000, amount: 10 },
                  { amount: 5 },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
}
export const ResSubscriptionPlanHybridExample = {
  summary: 'Hybrid plan with flat base fee and usage-based items',
  value: {
    id: 'b22198c4-724d-4e9e-b9e3-827c3f78e456',
    name: 'Professional Plan',
    state: 'active',
    created_at: '2026-04-15T18:02:11.000Z',
    updated_at: '2026-04-15T18:02:11.000Z',
    variations: [
      {
        id: 'd4e0a171-4f4e-484b-b0a2-22085059df77',
        phases: [
          {
            id: 'ffeed491-c895-4bfa-ba05-a3a088842e22',
            ordinal: 1,
            cycle_duration: 'P1M',
            subscription_items: [
              {
                name: 'Base Subscription',
                type: 'flat',
                quantity: 1,
                amount: 2900,
                currency: 'GBP',
                unit: 'subscription',
              },
              {
                name: 'API Calls',
                type: 'usage',
                currency: 'GBP',
                unit: 'calls',
                code: 'api_calls',
                usage_aggregation_method: 'sum',
                amount: 10,
              },
              {
                name: 'Storage',
                type: 'usage',
                currency: 'GBP',
                unit: 'gb',
                code: 'storage_gb',
                usage_aggregation_method: 'max',
                package_size: 1,
                tiers: [
                  { upper_quantity_threshold: 10, amount: 0 },
                  { upper_quantity_threshold: 100, amount: 50 },
                  { amount: 30 },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
}
export const ResSubscriptionPlanPackageExample = {
  summary: 'Usage-based plan with block pricing (price per 1000 units)',
  value: {
    id: 'e33198c4-124d-4e9e-b9e3-827c3f78e789',
    name: 'SMS Plan',
    state: 'active',
    created_at: '2026-04-15T18:05:42.000Z',
    updated_at: '2026-04-15T18:05:42.000Z',
    variations: [
      {
        id: 'c4e0a171-4f4e-484b-b0a2-22085059df44',
        phases: [
          {
            id: 'ddeed491-c895-4bfa-ba05-a3a088842e33',
            ordinal: 1,
            cycle_duration: 'P1M',
            subscription_items: [
              {
                name: 'SMS Messages',
                type: 'usage',
                currency: 'GBP',
                unit: 'messages',
                code: 'sms_messages',
                usage_aggregation_method: 'sum',
                package_size: 1000,
                amount: 500,
              },
            ],
          },
        ],
      },
    ],
  },
}
export const ResSubscriptionPlanWithItemsExample = {
  summary: 'Plan with flat and usage-based subscription items',
  value: {
    id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
    name: 'Professional Platform Plan',
    state: 'active',
    created_at: '2026-01-10T09:00:00.000000Z',
    updated_at: '2026-01-10T09:00:00.000000Z',
    variations: [
      {
        id: 'b2c3d4e5-f6a7-8901-bcde-f12345678901',
        phases: [
          {
            id: 'c3d4e5f6-a7b8-9012-cdef-123456789012',
            ordinal: 1,
            cycle_duration: 'P1M',
            amount: 4900,
            currency: 'GBP',
            subscription_items: [
              {
                id: 'd4e5f6a7-b8c9-0123-defa-234567890123',
                type: 'flat',
                name: 'Platform License',
                unit: 'subscription',
                quantity: 1,
                amount: 4900,
                currency: 'GBP',
              },
              {
                id: 'e5f6a7b8-c9d0-1234-efab-345678901234',
                type: 'usage',
                name: 'API Calls',
                unit: 'call',
                code: 'api_calls',
                usage_aggregation_method: 'sum',
                amount: 1,
                currency: 'GBP',
              },
            ],
          },
        ],
      },
    ],
  },
}
export const ResSubscriptionsListExample = {
  summary: 'List of subscriptions',
  value: {
    next_page_token: '9e5d2caa-bb60-4b5b-b7cf-6345bbdff67e',
    subscriptions: [
      {
        id: '550e8400-e29b-41d4-a716-446655440000',
        external_reference: 'ext-ref-12345',
        state: 'active',
        customer_id: '650e8400-e29b-41d4-a716-446655440001',
        plan_id: '750e8400-e29b-41d4-a716-446655440002',
        plan_variation_id: '850e8400-e29b-41d4-a716-446655440003',
        payment_method_type: 'automatic',
        payment_method_id: '6689e244-8af7-4ada-9448-a91f02d4f192',
        created_at: '2025-06-05T21:00:00.036001Z',
        updated_at: '2025-06-05T21:00:00.036001Z',
        start_date: '2025-06-05T21:00:00.036001Z',
        current_cycle_id: '950e8400-e29b-41d4-a716-446655440004',
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440010',
        state: 'pending',
        customer_id: '650e8400-e29b-41d4-a716-446655440011',
        plan_id: '750e8400-e29b-41d4-a716-446655440012',
        plan_variation_id: '850e8400-e29b-41d4-a716-446655440013',
        payment_method_type: 'automatic',
        created_at: '2025-06-04T21:00:00.036001Z',
        updated_at: '2025-06-04T21:00:00.036001Z',
        current_cycle_id: 'a31627fb-b037-4566-8d7b-f380c1f44653',
      },
    ],
  },
}
export const ReqSubscriptionSetupOrderExample = {
  summary: 'Subscription with redirect URL',
  value: {
    plan_variation_id: '550e8400-e29b-41d4-a716-446655440000',
    customer_id: '650e8400-e29b-41d4-a716-446655440001',
    setup_order_redirect_url: 'https://example.com/subscription/setup/complete',
    external_reference: 'ext-ref-12345',
  },
}
export const ReqSubscriptionSetupOrderNoURLExample = {
  summary: 'Subscription without redirect URL',
  value: {
    plan_variation_id: '550e8400-e29b-41d4-a716-446655440000',
    customer_id: '650e8400-e29b-41d4-a716-446655440001',
    external_reference: 'ext-ref-12345',
  },
}
export const ReqSubscriptionWithTrialExample = {
  summary: 'Subscription with trial period overriding the trial duration from plan',
  value: {
    plan_variation_id: '550e8400-e29b-41d4-a716-446655440000',
    customer_id: '650e8400-e29b-41d4-a716-446655440001',
    payment_method_id: '6689e244-8af7-4ada-9448-a91f02d4f192',
    trial_duration: 'P14D',
    external_reference: 'ext-ref-12345',
  },
}
export const ReqSubscriptionSkipTrialExample = {
  summary: 'Subscription skipping trial predefined in plan',
  value: {
    plan_variation_id: '550e8400-e29b-41d4-a716-446655440000',
    customer_id: '650e8400-e29b-41d4-a716-446655440001',
    payment_method_id: '6689e244-8af7-4ada-9448-a91f02d4f192',
    trial_duration: 'P0D',
    external_reference: 'ext-ref-12345',
  },
}
export const ResSubscriptionSetupOrderExample = {
  summary: 'Subscription created with setup order',
  value: {
    id: '550e8400-e29b-41d4-a716-446655440000',
    external_reference: 'ext-ref-12345',
    state: 'pending',
    customer_id: '650e8400-e29b-41d4-a716-446655440001',
    plan_id: '750e8400-e29b-41d4-a716-446655440002',
    plan_variation_id: '850e8400-e29b-41d4-a716-446655440003',
    payment_method_type: 'automatic',
    created_at: '2025-06-05T21:00:00.036001Z',
    updated_at: '2025-06-05T21:00:00.036001Z',
    setup_order_id: 'a50e8400-e29b-41d4-a716-446655440005',
    current_cycle_id: 'a31627fb-b037-4566-8d7b-f380c1f44653',
  },
}
export const ResSubscriptionSetupOrderNoURLExample = {
  summary: 'Subscription created with setup order (no redirect URL)',
  value: {
    id: '550e8400-e29b-41d4-a716-446655440006',
    external_reference: 'ext-ref-12345',
    state: 'pending',
    customer_id: '650e8400-e29b-41d4-a716-446655440001',
    plan_id: '750e8400-e29b-41d4-a716-446655440002',
    plan_variation_id: '850e8400-e29b-41d4-a716-446655440003',
    payment_method_type: 'automatic',
    created_at: '2025-06-05T21:00:00.036001Z',
    updated_at: '2025-06-05T21:00:00.036001Z',
    setup_order_id: 'a50e8400-e29b-41d4-a716-446655440007',
    current_cycle_id: 'a31627fb-b037-4566-8d7b-f380c1f44654',
  },
}
export const ResSubscriptionActiveExample = {
  summary: 'Active subscription',
  value: {
    id: '550e8400-e29b-41d4-a716-446655440000',
    external_reference: 'ext-ref-12345',
    state: 'active',
    customer_id: '650e8400-e29b-41d4-a716-446655440001',
    plan_id: '750e8400-e29b-41d4-a716-446655440002',
    plan_variation_id: '850e8400-e29b-41d4-a716-446655440003',
    payment_method_type: 'automatic',
    payment_method_id: '6689e244-8af7-4ada-9448-a91f02d4f192',
    created_at: '2025-06-05T21:00:00.036001Z',
    updated_at: '2025-06-05T21:00:00.036001Z',
    start_date: '2025-06-05T21:00:00.036001Z',
    current_cycle_id: '950e8400-e29b-41d4-a716-446655440004',
    trial_duration: 'P14D',
    trial_end_date: '2025-06-19T21:00:00.036001Z',
  },
}
export const ReqSubscriptionUpdateExample = {
  summary: 'Update subscription',
  value: { external_reference: 'ext-ref-12345' },
}
export const ReqSubscriptionChangePlanExample = {
  summary: 'Schedule plan change at cycle end',
  value: { plan_variation_id: '850e8400-e29b-41d4-a716-446655440003', scheduled: 'at_cycle_end' },
}
export const ReqSubscriptionChangePlanWithReasonExample = {
  summary: 'Schedule plan change with reason',
  value: {
    plan_variation_id: '850e8400-e29b-41d4-a716-446655440003',
    scheduled: 'at_cycle_end',
    reason: 'customer_request',
  },
}
export const ReqSubscriptionChangePlanWithPhaseExample = {
  summary: 'Schedule plan change to a specific phase',
  value: {
    plan_variation_id: '850e8400-e29b-41d4-a716-446655440003',
    plan_variation_phase_id: '950e8400-e29b-41d4-a716-446655440004',
    scheduled: 'at_cycle_end',
  },
}
export const ReqSubscriptionUpdateRenewalDateExample = {
  summary: 'Update renewal date',
  value: { renewal_date: '2026-07-01T00:00:00Z' },
}
export const ResSubscriptionCyclesListExample = {
  summary: 'List of subscription cycles',
  value: {
    next_page_token: '9e5d2caa-bb60-4b5b-b7cf-6345bbdff67e',
    cycles: [
      {
        id: '550e8400-e29b-41d4-a716-446655440010',
        subscription_id: '650e8400-e29b-41d4-a716-446655440001',
        plan_variation_id: '750e8400-e29b-41d4-a716-446655440002',
        plan_variation_phase_id: '850e8400-e29b-41d4-a716-446655440003',
        number: 2,
        previous_cycle_id: '550e8400-e29b-41d4-a716-446655440000',
        state: 'active',
        start_date: '2025-07-05T21:00:00.036001Z',
        end_date: '2025-08-05T21:00:00.036001Z',
        order_id: 'a50e8400-e29b-41d4-a716-446655440015',
        trial: false,
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440000',
        subscription_id: '650e8400-e29b-41d4-a716-446655440001',
        plan_variation_id: '750e8400-e29b-41d4-a716-446655440002',
        number: 1,
        state: 'finished',
        start_date: '2025-06-05T21:00:00.036001Z',
        end_date: '2025-07-05T21:00:00.036001Z',
        order_id: 'a50e8400-e29b-41d4-a716-446655440005',
        trial: true,
      },
    ],
  },
}
export const ResSubscriptionCycleFinishedExample = {
  summary: 'Finished subscription cycle',
  value: {
    id: '950e8400-e29b-41d4-a716-446655440004',
    subscription_id: '650e8400-e29b-41d4-a716-446655440001',
    plan_variation_id: '750e8400-e29b-41d4-a716-446655440002',
    plan_variation_phase_id: '850e8400-e29b-41d4-a716-446655440003',
    number: 1,
    state: 'finished',
    start_date: '2025-06-05T21:00:00.036001Z',
    end_date: '2025-07-05T21:00:00.036001Z',
    order_id: 'b50e8400-e29b-41d4-a716-446655440006',
    trial: true,
  },
}
export const ResUsageListExample = {
  summary: 'Retrieve a list of usage records',
  value: {
    next_page_token: '9e5d2caa-bb60-4b5b-b7cf-6345bbdff67e',
    subscription_usages: [
      {
        id: '750e8400-e29b-41d4-a716-446655440000',
        subscription_id: '550e8400-e29b-41d4-a716-446655440000',
        subscription_cycle_id: '850e8400-e29b-41d4-a716-446655440000',
        subscription_item_code: 'api_calls',
        usage_date: '2026-03-01T21:00:00Z',
        quantity: 100,
        metadata: { user_id: '12345', api_version: 'v2' },
        created_at: '2026-03-01T21:05:00Z',
        updated_at: '2026-03-01T21:05:00Z',
      },
      {
        id: 'bc903328-9f37-4d7a-8f56-02e5b7c76891',
        subscription_id: '550e8400-e29b-41d4-a716-446655440000',
        subscription_cycle_id: '850e8400-e29b-41d4-a716-446655440000',
        subscription_item_code: 'api_calls',
        usage_date: '2026-03-01T22:15:00Z',
        quantity: 50,
        metadata: { user_id: '12345', api_version: 'v2' },
        created_at: '2026-03-01T22:20:00Z',
        updated_at: '2026-03-01T22:20:00Z',
      },
    ],
  },
}
export const ReqSubscriptionUsageExample = {
  summary: 'Report active license seats',
  description: 'Reporting active seats used during a period',
  value: {
    subscription_id: '550e8400-e29b-41d4-a716-446655440000',
    subscription_item_code: 'active_seats',
    usage_date: '2026-03-15T09:30:00Z',
    quantity: 12,
    metadata: { department: 'engineering', update_type: 'onboarding' },
  },
}
export const ResSubscriptionUsageExample = {
  summary: 'Successful usage record creation',
  description: 'Returns the reported usages',
  value: {
    id: '750e8400-e29b-41d4-a716-446655440000',
    subscription_id: '550e8400-e29b-41d4-a716-446655440000',
    subscription_cycle_id: '850e8400-e29b-41d4-a716-446655440000',
    subscription_item_code: 'api_calls',
    usage_date: '2026-03-01T21:00:00Z',
    quantity: 100,
    metadata: { user_id: '12345', api_version: 'v2' },
    created_at: '2026-03-01T21:05:00Z',
    updated_at: '2026-03-01T21:05:00Z',
  },
}
export const ReqSubscriptionUsageUpdateQuantityExample = {
  summary: 'Update quantity',
  value: { quantity: 150 },
}
export const ReqSubscriptionUsageUpdateMetadataExample = {
  summary: 'Update metadata',
  value: { metadata: { user_id: '67890', api_version: 'v3' } },
}
export const ReqSubscriptionUsageUpdateExample = {
  summary: 'Update both quantity and metadata',
  value: { quantity: 200, metadata: { user_id: '54321' } },
}
export const ResSettlementReportExample = {
  summary: 'Settlement report',
  value:
    'transaction_id,order_id,original_order_id,started_date,updated_date,completed_date,payment_created_date,payment_captured_date,type,state,description,merchant_order_ext_ref,customer_id,amount,currency,settlement_amount,settlement_currency,payment_method,fee_amount,fee_currency,processing_fee_amount,processing_fee_currency,browser_url,location_id\n67f66fa6-200c-aaef-8708-cb78366f8a30,67f66f41-3022-a623-827e-e0616c0d04e7,67f66f41-3022-a623-827e-e0616c0d04e7,2025-04-09T13:01:26.288638Z,2025-04-10T13:02:09.843018Z,2025-04-10T13:02:09.837719Z,2025-04-09T13:01:26.186Z,2025-04-10T13:02:09.837719Z,SETTLEMENT,COMPLETED,Summer hat,ORD-2025-0042,,100.00,GBP,99.00,GBP,CARD,1.00,GBP,1.00,GBP,https://sandbox-checkout.revolut.com/payment-link/1ae44a1c-3ea8-47ac-b736-7d7d4c992bb4,\n67f66fb7-300d-bbff-9819-dc89477a9b41,67f67052-4133-b734-938f-f1727d1e15f8,67f66f41-3022-a623-827e-e0616c0d04e7,2025-04-10T09:10:00.000000Z,2025-04-10T09:12:00.000000Z,2025-04-10T09:12:00.000000Z,,,REFUND,COMPLETED,Refund for Summer hat,ORD-2025-0042-R1,,25.00,GBP,-25.00,GBP,CARD,0.00,GBP,0.00,GBP,https://sandbox-checkout.revolut.com/payment-link/1ae44a1c-3ea8-47ac-b736-7d7d4c992bb4,\n67f66fc8-411e-cc10-a92a-ed9a588b0c52,67f67063-5244-c845-a49a-a2838e2f26a9,67f66f41-3022-a623-827e-e0616c0d04e7,2025-04-11T08:30:00.000000Z,2025-04-11T08:45:00.000000Z,2025-04-11T08:45:00.000000Z,,,CHARGEBACK,COMPLETED,Chargeback for Summer hat,ORD-2025-0042-CB1,,75.00,GBP,-75.00,GBP,CARD,0.00,GBP,0.00,GBP,https://sandbox-checkout.revolut.com/payment-link/1ae44a1c-3ea8-47ac-b736-7d7d4c992bb4,\n67f66fd9-522f-dd21-ba3b-feab699a1d63,67f67074-6355-d956-b50a-a3949f3a37a0,67f66f41-3022-a623-827e-e0616c0d04e7,2025-04-15T10:00:00.000000Z,2025-04-15T10:05:00.000000Z,2025-04-15T10:05:00.000000Z,,,CHARGEBACK_REVERSAL,COMPLETED,Chargeback reversal for Summer hat,ORD-2025-0042-CBR1,,75.00,GBP,75.00,GBP,CARD,0.00,GBP,0.00,GBP,https://sandbox-checkout.revolut.com/payment-link/1ae44a1c-3ea8-47ac-b736-7d7d4c992bb4,',
}
export const ResCustomReportExample = {
  summary: 'Custom report (filtered columns)',
  value:
    'transaction_id,order_id,payment_created_date,payment_captured_date,payment_method,amount,currency,state,updated_date\n649ae37f-99ca-a7db-a4fb-5924af14ad7c,649ae35c-2558-adea-bf98-3a7156a764e7,2023-06-28T13:20:46.07498Z,2023-06-28T13:30:46.07498Z,PAY_WITH_REVOLUT,0.05,GBP,COMPLETED,2023-06-28T13:30:46.07498Z\n649ae3de-e945-af9f-98c8-1d6172e350b5,649ae3ab-3998-ab2b-ad95-41b48346be69,2023-06-28T13:22:46.075569Z,2023-06-28T13:30:46.075569Z,PAY_WITH_REVOLUT,0.05,GBP,COMPLETED,2023-06-28T13:30:46.075569Z\n649ae48b-37f6-a097-9cb0-4fc2a89d9e5a,649ae479-d7e8-a139-993b-bf75865c5059,2023-06-28T13:35:46.084289Z,2023-06-28T13:38:46.084289Z,PAY_WITH_REVOLUT,0.05,GBP,COMPLETED,2023-06-28T13:38:46.084289Z',
}
export const ResPaymentsReportExample = {
  summary: 'Payments report',
  value:
    'payment_id,type,description,original_payment_id,order_id,state,reason,amount,currency,surcharge_amount,tip_amount,refunded_amount,created_date,captured_date,merchant_order_ext_ref,payment_method,location_id,customer_id,customer_card_number,customer_card_country,customer_card_brand,customer_card_type,customer_card_category,customer_email,fee_amount,fee_currency\n67f66fa6-7e98-ae73-9570-50583cec116d,PAYMENT,Payment from customer,,67f66f41-3022-a623-827e-e0616c0d04e7,COMPLETED,,1.00,GBP,,0.00,0.00,2025-04-09T13:01:26.186Z,2025-04-10T13:02:09.837Z,ORD-2025-0042,CARD,,cust-0001-0000-0000-000000000001,528143******4148,GB,VISA,DEBIT,consumer,customer@example.com,0.01,GBP\n6807b0a5-a367-afbf-b31f-353730b788b5,PAYMENT,Payment from customer,,6807b09c-c62a-a656-818e-f071ef67ee36,DECLINED,,10.01,GBP,,0.00,0.00,2025-04-22T15:07:17.352Z,,,PAY_WITH_REVOLUT,,,,,,,,customer@example.com,,\n67efa316-db8a-aec6-8eb4-46e47b6ebdc4,PAYMENT,Payment from customer,,67efa305-be19-a456-a6a2-154b218ac386,FAILED,INSUFFICIENT_FUNDS,0.57,USD,,0.00,0.00,2025-04-04T09:15:02.13Z,,,CARD,,,222300******9399,GB,VISA,DEBIT,consumer,customer@example.com,,',
}
export const ResPayoutReportExample = {
  summary: 'Payout statement report',
  value:
    'created_date,completed_date,payout_affected_date,affected_payout_amount,transaction_id,order_id,dispute_id,merchant_order_reference,type,related_icpp_charge_id,transaction_amount,transaction_currency,billing_amount,billing_currency,state,original_transaction_id,original_transaction_amount,original_transaction_currency,original_order_id,original_order_channel,original_merchant_order_reference,fee_amount,fee_currency,settlement_amount,settlement_currency,location_id,location_name,submerchant_id,payout_transfer_reference,payout_total_amount,payout_date\n2025-03-25T14:34:05.708899Z,2025-03-26T14:34:38.06903Z,2025-03-26T14:34:38.06903Z,true,67e2bedd-0e79-a8ea-ac4c-e9fd13693286,67e2be76-89c5-ae4f-9103-a152ae6f0584,,ORD-2025-0042,Settlement,,0.57,USD,0.57,USD,COMPLETED,67e2bedd-0e79-a8ea-ac4c-e9fd13693286,0.57,USD,67e2be76-89c5-ae4f-9103-a152ae6f0584,API,ORD-2025-0042,0.00,USD,0.57,USD,4a0f98a6-0f61-4e85-9ef0-7e5d0cb92ef0,Store London,,Revolut USD payout 2025-03-26 MerchantName,0.17,2025-03-26T15:00:00Z\n2025-03-25T15:38:45.162946Z,2025-03-26T15:39:58.03824Z,2025-03-26T15:39:58.03824Z,true,67e2ce05-1a16-abeb-b05b-5059073bcdaa,67e2ce00-6665-a52b-9f10-368f886054d7,a81bba54-e3f9-450f-aa50-7aea8e4e5b9a,ORD-2025-0042-CB1,Customer dispute - withdrawal,,-0.40,USD,-0.40,USD,COMPLETED,67e2bedd-0e79-a8ea-ac4c-e9fd13693286,0.57,USD,67e2be76-89c5-ae4f-9103-a152ae6f0584,API,ORD-2025-0042,0.00,USD,-0.40,USD,4a0f98a6-0f61-4e85-9ef0-7e5d0cb92ef0,Store London,,Revolut USD payout 2025-03-26 MerchantName,0.17,2025-03-26T15:00:00Z\n2025-03-26T08:00:00.000000Z,,2025-03-26T14:34:38.06903Z,true,67e2bf98-5678-efab-cd12-9012345678de,,,,Irreducible balance hold,,50.00,USD,50.00,USD,REVERTED,,,,,,,,,50.00,USD,,,,Revolut USD payout 2025-03-26 MerchantName,0.17,2025-03-26T15:00:00Z\n2025-03-26T08:00:00.000000Z,,2025-03-26T14:34:38.06903Z,true,67e2bf99-1234-abcd-ef01-1234567890ab,,,,Irreducible balance hold,,-50.00,USD,-50.00,USD,PENDING,,,,,,,,,-50.00,USD,,,,Revolut USD payout 2025-03-26 MerchantName,0.17,2025-03-26T15:00:00Z',
}
export const ResWebhooksListExample = {
  summary: 'List of webhooks',
  value: {
    webhooks: [
      {
        id: '6fc8db62-6489-4470-a9e0-84b462fe3908',
        url: 'https://revolut.com/webhooks',
        events: ['ORDER_COMPLETED'],
      },
      {
        id: 'b466ab77-4932-4850-beb0-113bfc1166f8',
        url: 'https://business.revolut.com/webhooks',
        events: ['ORDER_COMPLETED', 'ORDER_AUTHORISED'],
      },
      {
        id: 'c6b981f4-53b3-47d5-9b24-4f87af1160eb',
        url: 'https://example.com/webhooks',
        events: ['ORDER_AUTHORISED', 'ORDER_COMPLETED'],
      },
    ],
  },
}
export const ReqWebhookCreateExample = {
  summary: 'Example webhook request',
  value: { url: 'https://example.com/webhooks', events: ['ORDER_COMPLETED', 'ORDER_AUTHORISED'] },
}
export const ResWebhookV2Example = {
  summary: 'Webhook',
  value: {
    id: 'c6b981f4-53b3-47d5-9b24-4f87af1160eb',
    url: 'https://example.com/webhooks',
    events: ['ORDER_AUTHORISED', 'ORDER_COMPLETED'],
    signing_secret: 'wsk_4jETWMz1g1b37gCONjNp84t2KSSIT7dK',
  },
}
export const ReqWebhookUpdateExample = {
  summary: 'Update a webhook',
  value: {
    url: 'https://example.com/webhooks/updated',
    events: ['ORDER_COMPLETED', 'ORDER_AUTHORISED', 'ORDER_CANCELLED'],
  },
}
export const ReqWebhookRotateSigningSecretExample = {
  summary: 'Webhook signing secret rotation request',
  value: { expiration_period: 'PT5H30M' },
}
export const ResLocationsListExample = {
  summary: 'Location list',
  value: [
    {
      id: '8d9a7125-805f-40f3-a405-bc89765db996',
      name: 'Grocery website',
      type: 'online',
      details: { domain: 'groceries.example.com' },
    },
    {
      id: '066223df-d5a8-42f0-b3ce-688c7a76f9a8',
      name: 'Cars website',
      type: 'online',
      details: { domain: 'cars.example.com' },
    },
    {
      id: '299050a4-cc7a-44b0-8b2b-7cd1e335ef38',
      name: 'Example Street Store',
      type: 'physical',
      details: {
        address: {
          street_line_1: '123 Example Street',
          city: 'Example city',
          postcode: '12345',
          country_code: 'GB',
        },
        geo_location: { lat: 12.3456, lon: -12.3456 },
        opening_hours: {
          monday: [
            { from: '09:00:00', to: '15:00:00' },
            { from: '16:00:00', to: '18:00:00' },
          ],
          tuesday: [
            { from: '10:00:00', to: '13:00:00' },
            { from: '16:00:00', to: '18:00:00' },
          ],
        },
      },
    },
  ],
}
export const ReqLocationOnlineExample = {
  summary: 'Online location request example',
  value: { name: 'Grocery website', type: 'online', details: { domain: 'groceries.example.com' } },
}
export const ReqLocationPhysicalExample = {
  summary: 'Physical location request example',
  value: {
    name: 'Example Street Store',
    type: 'physical',
    details: {
      address: {
        street_line_1: '123 Example Street',
        city: 'Example city',
        postcode: '12345',
        country_code: 'GB',
      },
      geo_location: { lat: 12.3456, lon: -12.3456 },
      opening_hours: {
        monday: [
          { from: '09:00:00', to: '15:00:00' },
          { from: '16:00:00', to: '18:00:00' },
        ],
        tuesday: [
          { from: '10:00:00', to: '13:00:00' },
          { from: '16:00:00', to: '18:00:00' },
        ],
      },
    },
  },
}
export const ResLocationOnlineExample = {
  summary: 'Online location response example',
  value: {
    id: '8d9a7125-805f-40f3-a405-bc89765db996',
    name: 'Grocery website',
    type: 'online',
    details: { domain: 'groceries.example.com' },
  },
}
export const ResLocationPhysicalExample = {
  summary: 'Physical location response example',
  value: {
    id: '8d9a7125-805f-40f3-a405-bc89765db996',
    name: 'Example Street Store',
    type: 'physical',
    details: {
      address: {
        street_line_1: '123 Example Street',
        city: 'Example city',
        postcode: '12345',
        country_code: 'GB',
      },
      geo_location: { lat: 12.3456, lon: -12.3456 },
      opening_hours: {
        monday: [
          { from: '09:00:00', to: '15:00:00' },
          { from: '16:00:00', to: '18:00:00' },
        ],
        tuesday: [
          { from: '10:00:00', to: '13:00:00' },
          { from: '16:00:00', to: '18:00:00' },
        ],
      },
    },
  },
}
export const ResErrorDuplicatedLocationNameExample = {
  summary: 'Duplicated location name',
  value: {
    code: 'duplicated_location_name',
    message: 'Duplicated location name',
    timestamp: 1768397646286,
  },
}
export const ResErrorDuplicatedLocationAddressExample = {
  summary: 'Duplicated location address',
  value: {
    code: 'duplicated_location_address',
    message: 'Duplicated location address',
    timestamp: 1768397646286,
  },
}
export const ResErrorDuplicatedLocationGeolocationExample = {
  summary: 'Duplicated location geolocation',
  value: {
    code: 'duplicated_location_geolocation',
    message: 'Duplicated location geolocation',
    timestamp: 1768397646286,
  },
}
export const ResErrorValidationLocationExample = {
  summary: 'Validation error (missing required field)',
  value: { code: 'validation', message: "Required 'lat' is missing", timestamp: 1768397646286 },
}
export const ReqLocationUpdateOnlineExample = {
  summary: 'Online location update request example',
  value: {
    type: 'online',
    name: 'Cars website - Name update',
    details: { domain: 'cars.example.com' },
  },
}
export const ReqLocationUpdatePhysicalExample = {
  summary: 'Physical location update request example',
  value: {
    type: 'physical',
    name: 'Example Street Store',
    details: {
      opening_hours: {
        monday: [{ from: '10:00:00', to: '18:00:00' }],
        wednesday: [{ from: '11:00:00', to: '18:00:00' }],
      },
    },
  },
}
export const ResLocationUpdateOnlineExample = {
  summary: 'Online location update response example',
  value: {
    id: '8d9a7125-805f-40f3-a405-bc89765db996',
    name: 'Cars website - Name update',
    type: 'online',
    details: { domain: 'cars.example.com' },
  },
}
export const ResLocationUpdatePhysicalExample = {
  summary: 'Physical location update response example',
  value: {
    id: '299050a4-cc7a-44b0-8b2b-7cd1e335ef38',
    name: 'Example Street Store',
    type: 'physical',
    details: {
      address: {
        street_line_1: '123 Example Street',
        city: 'Example city',
        postcode: '12345',
        country_code: 'GB',
      },
      geo_location: { lat: 12.3456, lon: -12.3456 },
      opening_hours: {
        monday: [{ from: '10:00:00', to: '18:00:00' }],
        wednesday: [{ from: '11:00:00', to: '18:00:00' }],
      },
    },
  },
}
export const ResTerminalsListExample = {
  summary: 'List of terminals at a location',
  value: {
    terminals: [
      {
        id: '0e53f673-7705-473a-a263-89a3e7647c3d',
        name: 'Terminal 1',
        type: 'newland_n950',
        serial_number: 'RT-00123456',
        battery_level: 85,
        online: true,
        last_online_at: '2025-01-15T14:30:00Z',
      },
      {
        id: 'a7b2c8d1-4e5f-6a7b-8c9d-0e1f2a3b4c5d',
        name: 'Terminal 2',
        type: 'newland_n950',
        serial_number: 'RT-00123457',
        battery_level: 92,
        online: true,
        last_online_at: '2025-01-15T14:32:00Z',
        device_id: '37d9bc77-dde3-51c6-a961-d2747ef6e4b9',
      },
    ],
  },
}
export const ReqPaymentIntentExample = {
  summary: 'Create payment intent request example',
  value: { amount: 2500, terminal_id: '0e53f673-7705-473a-a263-89a3e7647c3d' },
}
export const ResPaymentIntentPendingExample = {
  summary: 'Payment intent pending',
  value: {
    id: 'b4d58add-b3fe-40e4-a70a-8c78df977888',
    state: 'pending',
    order_id: '5c9fc54e-11b4-4f7f-8686-4a64d4d20db4',
    amount: 2500,
    currency: 'GBP',
  },
}
export const ResPaymentIntentProcessingExample = {
  summary: 'Payment intent processing',
  value: {
    id: 'b4d58add-b3fe-40e4-a70a-8c78df977888',
    order_id: '5c9fc54e-11b4-4f7f-8686-4a64d4d20db4',
    state: 'processing',
    amount: 2500,
    currency: 'GBP',
    terminal_id: '0e53f673-7705-473a-a263-89a3e7647c3d',
    created_at: '2025-01-15T11:01:00Z',
    updated_at: '2025-01-15T11:02:15Z',
  },
}
export const ResPaymentIntentCompletedExample = {
  summary: 'Payment intent completed',
  value: {
    id: 'b4d58add-b3fe-40e4-a70a-8c78df977888',
    state: 'completed',
    terminal_id: '0e53f673-7705-473a-a263-89a3e7647c3d',
    order_id: '5c9fc54e-11b4-4f7f-8686-4a64d4d20db4',
    payment_id: '7a8b9c0d-1e2f-3a4b-5c6d-7e8f9a0b1c2d',
    amount: 2500,
    currency: 'GBP',
    created_at: '2025-01-15T11:01:00Z',
    updated_at: '2025-01-15T11:02:30Z',
  },
}
export const ResPaymentIntentCancelledExample = {
  summary: 'Payment intent cancelled',
  value: {
    id: 'b4d58add-b3fe-40e4-a70a-8c78df977888',
    state: 'cancelled',
    terminal_id: '0e53f673-7705-473a-a263-89a3e7647c3d',
    order_id: '5c9fc54e-11b4-4f7f-8686-4a64d4d20db4',
    amount: 2500,
    currency: 'GBP',
    created_at: '2025-01-15T11:01:00Z',
    updated_at: '2025-01-15T11:01:45Z',
  },
}
export const ResPaymentIntentFailedExample = {
  summary: 'Payment intent failed',
  value: {
    id: 'b4d58add-b3fe-40e4-a70a-8c78df977888',
    state: 'failed',
    terminal_id: '0e53f673-7705-473a-a263-89a3e7647c3d',
    order_id: '5c9fc54e-11b4-4f7f-8686-4a64d4d20db4',
    amount: 2500,
    currency: 'GBP',
    created_at: '2025-01-15T11:01:00Z',
    updated_at: '2025-01-15T11:03:00Z',
  },
}
