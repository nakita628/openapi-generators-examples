import { t } from 'elysia'

export const MerchantOrderExternalReferenceSchema = t.String({
  title: 'Merchant-Order-External-Reference',
  description:
    'Merchant order ID for external reference.\n\nUse this field to set the ID that your own system can use to easily track orders.',
})

export const OrderStateSchema = t.UnionEnum(
  ['pending', 'processing', 'authorised', 'completed', 'cancelled', 'failed'],
  {
    example: 'authorised',
    title: 'Order-State',
    description:
      'The state of the order in its lifecycle.\n\n| State | Description |\n|-------|-------------|\n| `pending` | Order created, awaiting payment |\n| `processing` | Payment is being processed |\n| `authorised` | Payment authorised but not yet captured (for manual capture) |\n| `completed` | Payment successfully captured and settled |\n| `cancelled` | Order was cancelled |\n| `failed` | Payment failed |\n\n:::info\nFor more information, see: [Order and payment lifecycle](https://developer.revolut.com/docs/guides/merchant/reference/order-lifecycle)\n:::',
    default: undefined,
  },
)

export const OrderIdSchema = t.String({
  format: 'uuid',
  title: 'Order-Id',
  description:
    'Permanent order ID used to retrieve, capture, cancel, or refund an order after authorization.',
})

export const OrderTokenSchema = t.String({
  title: 'Order-Token',
  description:
    'Temporary ID for the order, which expires when the payment is authorised.\n\nThe order `token` is used for [token-based initialisation](https://developer.revolut.com/docs/sdks/merchant-web-sdk/initialisation/token-based), and is returned by the `createOrder` callback in the following payment methods:\n\n- [Embedded Checkout](https://developer.revolut.com/docs/sdks/merchant-web-sdk/payment-methods/embedded-checkout#embeddedcheckoutoptions-interface)\n- [Revolut Pay](https://developer.revolut.com/docs/sdks/merchant-web-sdk/payment-methods/revolut-pay#widgetpaymentsrevolutpayoptions)\n- [Apple Pay and Google Pay](https://developer.revolut.com/docs/sdks/merchant-web-sdk/payment-methods/apple-pay-google-pay#paymentrequestoptions-interface)\n- [Pay by Bank](https://developer.revolut.com/docs/sdks/merchant-web-sdk/payment-methods/pay-by-bank#paybybankoptions-interface)',
})

export const OrderTypeV2Schema = t.UnionEnum(
  [
    'payment',
    'payment_request',
    'refund',
    'chargeback',
    'chargeback_reversal',
    'credit_reimbursement',
  ],
  { title: 'Order-Type-v2', description: 'The type of the order.', default: undefined },
)

export const OrderAmountV2Schema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  title: 'Order-Amount-v2',
  description:
    "The order total expressed in minor currency units, according to the [ISO 4217 standard](https://en.wikipedia.org/wiki/ISO_4217). For example, `7034` in `EUR` corresponds to €70.34.\n\n:::info\n- Conversion between major and minor units varies by currency. For instance, `100` minor units equal £1.00 in `GBP`, whereas in `ISK` they represent 100 units. For more details, see the [ISO 4217 standard](https://en.wikipedia.org/wiki/ISO_4217).\n- If `line_items` are provided, the order `amount` must equal the sum of all line items' `total_amount`.\n- For card payments with a non-zero amount, the order `amount` must be at least **$0.005** (or equivalent in different currencies, calculated using Revolut's exchange rate on the payment date). Otherwise, card payments can't be performed.\n:::",
})

export const CurrencySchema = t.String({
  minLength: 3,
  maxLength: 3,
  title: 'Currency',
  description:
    '[ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case.\n\n:::info\nFor more information about the supported currencies, see: [Help Center](https://help.revolut.com/business/help/merchant-accounts/payments/in-which-currencies-can-i-accept-payments/).\n:::',
})

export const OutstandingAmountSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  title: 'Outstanding-Amount',
  description:
    'The amount not yet paid for a given order (in minor currency units). For example, `7034` represents €70.34. \n\nThe value in this field may differ from `amount` if there are partial payments associated with the order.',
})

export const CaptureModeV2Schema = t.UnionEnum(['automatic', 'manual'], {
  title: 'Capture-Mode-v2',
  description:
    'The capture mode of the order. `automatic` is used by default.\n\n| Parameter value | Description |\n| --------------- | ----------- |\n| `automatic` | The order is captured automatically after payment authorisation. |\n| `manual` | The order is not captured automatically. You must manually capture the order later. |\n\n:::info\nFor more information, see [Capture an order](https://developer.revolut.com/docs/api/merchant#capture-order).\n:::',
  default: 'automatic',
})

export const EnforceChallengeV2Schema = t.UnionEnum(['automatic', 'forced'], {
  title: 'Enforce-Challenge-v2',
  description:
    'The enforce challenge mode. `automatic` is used by default.\n\n| Parameter value | Description |\n| --------------- | ----------- |\n| `automatic` | The payments created for an order will have challenge requirement calculated by our fraud mechanisms. Not all payments will trigger a 3DS challenge. |\n| `forced` | The payments created for an order will always require a 3DS challenge. Currently only supported for card payments. |',
  default: 'automatic',
})

export const AuthorisationTypeSchema = t.UnionEnum(['final', 'pre_authorisation'], {
  title: 'Authorisation-Type',
  description:
    "The type of authorisation for the order. Used with manual capture mode. If omitted, `final` is used by default.\n\n### Pre-authorisation\n\nPre-authorisation allows you to reserve funds on a customer's card without immediately capturing them. This is useful for scenarios like:\n\n- Hotel bookings where the final amount may vary\n- Car rentals where additional charges may apply\n- Deposits that need to be held temporarily\n\n| Parameter value | Description |\n| --------------- | ----------- |\n| `final` | Standard authorisation for immediate or near-immediate capture. |\n| `pre_authorisation` | Reserve funds for later capture, used with manual capture mode. |\n\n:::info\nPre-authorisation must be used with `capture_mode: manual`. For more information, see [Capture an order](https://developer.revolut.com/docs/api/merchant#capture-order).\n:::",
  default: 'final',
})

export const OrderDescriptionSchema = t.String({
  title: 'Order-Description',
  description: 'The description of the order.',
})

export const MetadataSchema = t.Record(
  t.String(),
  t.String({
    maxLength: 500,
    description: 'Additional metadata value provided with the corresponding metadata key.',
  }),
  {
    maxProperties: 50,
    example: {
      order_reference: 'ORD-12345',
      customer_segment: 'premium',
      internal_note: 'VIP customer - priority handling',
    },
    title: 'Metadata',
    description:
      'Additional information to track your orders in your system, by providing custom metadata using `"<key>" : "<value>"` pairs.\n\n:::warning\n**Restrictions:**\n\n- Both keys and values must be `string`s\n- Values cannot be `null`.\n- Max number of key-value pairs: `50`\n- Max length of values: `500` characters\n- Format of keys: Must start with a letter and contain only letters, digits, and underscores. Max 40 characters. Pattern: `^[a-zA-Z][a-zA-Z\\\\d_]{0,39}$`\n:::',
  },
)

export const RelatedOrderIdSchema = t.String({
  format: 'uuid',
  title: 'Related-Order-Id',
  description:
    'The unique ID of the original order that was refunded and this refund is associated with. You can use this ID to get more information about the related order using the [Retrieve an order](https://developer.revolut.com/docs/api/merchant#retrieve-order) operation.\n\n:::note\nThis field is only returned for orders with `type: refund`.\n:::',
})

export const SubscriptionIdSchema = t.String({
  format: 'uuid',
  title: 'Subscription-Id',
  description: 'Unique identifier for the subscription.',
})

export const SubscriptionActiveCycleIdSchema = t.String({
  format: 'uuid',
  title: 'Subscription-Active-Cycle-Id',
  description:
    'The unique identifier of the active (pre-paid) subscription cycle that this order collects payment for.\n\nThis is the current billing cycle whose recurring charges are being collected in advance by this order. For example, if a subscription cycle covers 1-31 July and the order is generated on 1 July, this field identifies that July cycle.',
})

export const SubscriptionSettledCycleIdSchema = t.String({
  format: 'uuid',
  title: 'Subscription-Settled-Cycle-Id',
  description:
    'The unique identifier of the settled (post-paid) subscription cycle whose usage-based charges this order collects.\n\nThis is the previous billing cycle whose usage is being settled by this order. For example, if a subscription cycle covers usage from 1-30 June and the order is generated on 10 July, this field identifies that June cycle.',
})

export const SubscriptionOrderBillingReasonSchema = t.UnionEnum(
  ['cycle_billing', 'final_settlement', 'setup_intent'],
  {
    title: 'Subscription-Order-Billing-Reason',
    description:
      'The reason this subscription order was created.\n\n| Value | Description |\n| ----- | ----------- |\n| `cycle_billing` | The order was automatically generated to collect payment for an ongoing subscription cycle. `active_cycle_id` is present; `settled_cycle_id` is present if the previous cycle included usage-based products. |\n| `final_settlement` | The order was automatically generated after the subscription ended to collect outstanding usage-based charges. `active_cycle_id` is absent; `settled_cycle_id` is present. |\n| `setup_intent` | The order was manually created by the merchant or customer to update the payment method on file. `active_cycle_id` is absent; `settled_cycle_id` is absent. |',
    default: undefined,
  },
)

export const SubscriptionDataSchema = t.Object(
  {
    subscription_id: SubscriptionIdSchema,
    active_cycle_id: t.Optional(SubscriptionActiveCycleIdSchema),
    settled_cycle_id: t.Optional(SubscriptionSettledCycleIdSchema),
    billing_reason: SubscriptionOrderBillingReasonSchema,
  },
  {
    title: 'Subscription-Data',
    description:
      'Subscription details linked to the order. Use this object to match an order with its underlying subscription and understand the billing context in which the order was created.\n\nOnly present on orders created by a subscription.',
  },
)

export const CustomerIdSchema = t.String({
  format: 'uuid',
  title: 'Customer-Id',
  description: 'Unique identifier for the customer.',
})

export const EmailSchema = t.String({
  format: 'email',
  title: 'Email',
  description: 'The email address of the customer.',
})

export const PhoneSchema = t.String({
  title: 'Phone',
  description:
    'The phone number of the customer in [E.164 format](https://en.wikipedia.org/wiki/E.164).',
})

export const FullNameSchema = t.String({
  title: 'Full-Name',
  description: 'The full name of the customer.',
})

export const DateOfBirthSchema = t.Date({
  title: 'Date-Of-Birth',
  description: 'The birth date of the customer.',
})

export const OrderCustomerV2Schema = t.Object(
  {
    id: CustomerIdSchema,
    email: t.Optional(EmailSchema),
    phone: t.Optional(PhoneSchema),
    full_name: t.Optional(FullNameSchema),
    date_of_birth: t.Optional(DateOfBirthSchema),
  },
  {
    title: 'Order-Customer-v2',
    description:
      'A lightweight customer object embedded in an order.\n\nThis is a simplified representation intended for the order context. For the full customer object including all payment methods, use the [Retrieve a customer](https://developer.revolut.com/docs/api/merchant#retrieve-customer) endpoint.',
  },
)

export const QuantitySchema = t.Object(
  {
    value: t.Number({
      format: 'double',
      minimum: 0,
      description: 'The number of units of the line item.',
    }),
    unit: t.Optional(
      t.String({
        maxLength: 100,
        description: 'The measurement unit for the quantity, such as `cm`, or `kg`.',
      }),
    ),
  },
  {
    title: 'Quantity',
    description:
      'Object representing the quantity details of a line item, including the amount and its associated unit of measurement.',
  },
)

export const DiscountSchema = t.Object(
  {
    name: t.String({
      maxLength: 100,
      description: 'The specific name or label of the discount applied to the line item.',
    }),
    amount: t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'The monetary value of the discount. ',
    }),
  },
  {
    title: 'Discount',
    description:
      'Details of a discount applied to the line item, including its name and monetary value.',
  },
)

export const TaxSchema = t.Object(
  {
    name: t.String({
      maxLength: 100,
      description: 'The specific name or designation of the tax applied to the line item.',
    }),
    amount: t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'The monetary value of the tax in minor currency units (e.g., cents for EUR).',
    }),
  },
  {
    title: 'Tax',
    description:
      'Details about a tax applied to the line item, including its name and the corresponding amount.',
  },
)

export const ImageUrlSchema = t.String({
  format: 'uri',
  pattern: '^https?:\\/{2}.+',
  maxLength: 2000,
  title: 'Image-Url',
  description:
    'URL to an image associated with the line item.\n\n:::warning\nRestrictions:\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be either `http` or `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::',
})

export const LineItemSchema = t.Object(
  {
    name: t.String({ maxLength: 250, description: 'Name of the line item.' }),
    type: t.UnionEnum(['physical', 'service'], {
      description: 'Type of the line item.',
      default: undefined,
    }),
    quantity: QuantitySchema,
    unit_price_amount: t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'The unit price of the line item.',
    }),
    total_amount: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The total amount to be paid for the line item, including taxes and discounts.',
    }),
    external_id: t.Optional(
      t.String({
        maxLength: 250,
        description: "Unique identifier of line item in the merchant's system.",
      }),
    ),
    discounts: t.Optional(
      t.Array(DiscountSchema, {
        maxItems: 50,
        description:
          'A list of discounts applied to the line item. Each discount should be subtracted from the total amount payable for the item.',
      }),
    ),
    taxes: t.Optional(
      t.Array(TaxSchema, {
        maxItems: 50,
        description:
          'A list of taxes applied to the line item. Each tax should be added to the total amount payable for the item.',
      }),
    ),
    image_urls: t.Optional(
      t.Array(ImageUrlSchema, {
        maxItems: 50,
        description:
          'A list of URLs pointing to images related to the line item. These images can provide visual details or representations of the item.',
      }),
    ),
    description: t.Optional(
      t.String({ maxLength: 1024, description: 'Description of the line item.' }),
    ),
    url: t.Optional(
      t.String({
        format: 'uri',
        pattern: '^https?:\\/{2}.+',
        maxLength: 2000,
        description:
          'An HTTP/HTTPS URL that links to more information about the line item, such as a product page or details.\n\n:::warning\nRestrictions:\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be either `http` or `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::',
      }),
    ),
  },
  {
    title: 'Line-Item',
    description:
      'A single line item in an order, describing a product or service with its quantity and price details.',
  },
)

export const LineItemsSchema = t.Array(LineItemSchema, {
  maxItems: 250,
  title: 'Line-Items',
  description:
    'An array of line items included in the order. Each line item represents an individual product or service, along with its quantity, price, taxes, and discounts.\n\n:::note\nRequired for merchants collecting payment for one or multiple products/services in one transaction. Omitting this information may trigger additional scrutiny and risk mitigation actions by Revolut.\n:::',
})

export const MerchantOrderUrlSchema = t.String({
  format: 'uri',
  pattern: '^https?:\\/{2}.+',
  maxLength: 2000,
  title: 'Merchant-Order-Url',
  description:
    "The URL of the order stored in the merchant's order management system.\n\nThis URL will be included in the order confirmation email for payments made via Revolut Pay. If specified, this URL will override the default link to the merchant's **Business website** configured in the Revolut Business account.\n\n:::warning\nRestrictions:\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be either `http` or `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::",
})

export const MerchantOrderDataSchema = t.Object(
  {
    url: t.Optional(MerchantOrderUrlSchema),
    reference: t.Optional(MerchantOrderExternalReferenceSchema),
  },
  {
    title: 'Merchant-Order-Data',
    description:
      "Object for providing additional information stored in the merchant's order management system. ",
  },
)

export const LocationIdSchema = t.String({
  format: 'uuid',
  title: 'Location-Id',
  description:
    'Unique ID representing the location where merchants sells products.\n\n:::info\nFor more information, see: [Locations](https://developer.revolut.com/docs/api/merchant#tag-locations).\n:::        ',
})

export const RedirectUrlSchema = t.String({
  format: 'uri',
  pattern: '^https?:\\/{2}.+',
  maxLength: 2000,
  title: 'Redirect-Url',
  description:
    'The URL your customer will be redirected to after completing a payment flow.\n\n- **Hosted Checkout Page** (`checkout_url`): This is the post-success URL - the customer is redirected only after a successful payment.\n- **Embedded Revolut Pay** (Revolut Checkout widget): This URL is used for all redirect outcomes - success, failure, and cancellation.\n\n:::warning [Restrictions]\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be either `http` or `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::\n\n:::note [Revolut Checkout]\n- Revolut Pay will not appear in the widget on mobile devices unless redirect targets are configured - either via this `redirect_url` parameter or the SDK-level `revolutPayOptions.mobileRedirectUrls` option.\n- If `redirect_url` is set on the order, it takes precedence over `revolutPayOptions.mobileRedirectUrls` and is used for all redirect outcomes (success, failure, cancel).\n:::\n\n:::info\nFor more information, see:\n- [Hosted Checkout Page: Custom redirection](https://developer.revolut.com/docs/guides/merchant/accept-payments/online-payments/hosted-checkout-page/api#1-create-an-order)\n- [Revolut Checkout: Configure mobile redirects](https://developer.revolut.com/docs/guides/merchant/accept-payments/online-payments/revolut-checkout/web#35-configure-revolut-pay-mobile-redirects)\n:::',
})

export const CancelAuthorisedAfterSchema = t.String({
  format: 'duration',
  title: 'Cancel-Authorised-After',
  description:
    'Automatic cancellation period for uncaptured orders, specified in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. \n\nAfter this period, the authorised payment is automatically cancelled and the order is cancelled. Maximum: 7 days = `P7D`.\n\n:::note\nThe following limitations apply:\n  - Cannot be a negative value.\n  - Cannot be updated if the new value is less than or equal to the elapsed time since authorisation. \n\n    **Failing scenario:**\n      - Original value: 7 days\n      - Time since authorisation: 3 days\n      - Update value: 2 days\n      \n    In this scenario, an error is returned.\n    \n    **Successful scenario:**\n      - Original value: 7 days\n      - Time since authorisation: 3 days\n      - Update value: 4 days\n\n    In this scenario, the parameter can be updated.\n\n  - Cannot be updated if cancellation is ≤ 30 minutes away.\n\n    **Failing scenario:**\n      - Original value: 12 hours\n      - Time since authorisation: 11 hours 40 minutes\n                        \n    In this scenario, an error is returned.\n    \n    **Successful scenario:** \n      - Original value: 12 hours\n      - Time since authorisation: 11 hours 20 minutes\n\n    In this scenario, the parameter can be updated.\n:::',
})

export const StatementDescriptorSuffixSchema = t.String({
  pattern: '^[^*\\n\\r\\\\]+$',
  minLength: 1,
  maxLength: 19,
  title: 'Statement-Descriptor-Suffix',
  description:
    'You can set a dynamic statement descriptor for your orders by providing a custom suffix. \n\nA statement descriptor is the text shown on cardholders\' bank or card statements, helping them recognise a transaction or merchant. This field can be used to send extra information with the statement descriptor for card transactions.\n\nThe complete descriptor is built using the following format: `{base}*{suffix}`, where:\n  \n  - **`{base}`** is the existing descriptor configured in the Revolut Business dashboard (**Settings > Business account > Merchant profile > Statement descriptor**).  \n  - **`{suffix}`** is defined by the `statement_descriptor_suffix` field.\n\n:::note\n- If the combined descriptor\'s length (base + suffix) exceeds the character limits of card scheme providers, the final value will be truncated. For example if the limit is 22 characters, the base descriptor is `"base"` and the suffix is `"testdescriptorsuffix"`, the final descriptor becomes `"base*testdescriptorsuf"`.\n- The final statement descriptor shown on a cardholder\'s statement may vary by issuing bank, as some banks apply their own custom formatting or truncation rules.\n:::',
})

export const OrderSimplifiedV2Schema = t.Object(
  {
    id: OrderIdSchema,
    token: t.Optional(OrderTokenSchema),
    type: OrderTypeV2Schema,
    state: OrderStateSchema,
    created_at: t.Date({ description: 'The date and time the order was created.' }),
    updated_at: t.Date({ description: 'The date and time the order was last updated.' }),
    amount: OrderAmountV2Schema,
    currency: CurrencySchema,
    outstanding_amount: OutstandingAmountSchema,
    capture_mode: CaptureModeV2Schema,
    enforce_challenge: EnforceChallengeV2Schema,
    authorisation_type: t.Optional(AuthorisationTypeSchema),
    description: t.Optional(OrderDescriptionSchema),
    metadata: t.Optional(MetadataSchema),
    related_order_id: t.Optional(RelatedOrderIdSchema),
    subscription_data: t.Optional(SubscriptionDataSchema),
    customer: t.Optional(OrderCustomerV2Schema),
    line_items: t.Optional(LineItemsSchema),
    merchant_order_data: t.Optional(MerchantOrderDataSchema),
    location_id: t.Optional(LocationIdSchema),
    redirect_url: t.Optional(RedirectUrlSchema),
    cancel_authorised_after: t.Optional(CancelAuthorisedAfterSchema),
    statement_descriptor_suffix: t.Optional(StatementDescriptorSuffixSchema),
  },
  {
    title: 'Order-Simplified-v2',
    description:
      'A simplified order object returned in list responses.\n\nTo get the full details of an order, use the [Retrieve an order](https://developer.revolut.com/docs/api/merchant#retrieve-order) endpoint.',
  },
)

export const OrdersV2Schema = t.Object(
  { orders: t.Array(OrderSimplifiedV2Schema, { description: 'List of orders.' }) },
  { title: 'Orders-v2', description: 'A paginated list of orders.' },
)

export const ErrorV2Schema = t.Object(
  {
    code: t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })], {
      description:
        'An identifier for the error. This can be either a string (e.g., `"validation"`, `"bad_state"`) or an integer (e.g., `1005`, `2054`). Share this code with Revolut support for troubleshooting.',
    }),
    message: t.Optional(
      t.String({
        description: 'Human-readable text describing what went wrong. Not always present.',
      }),
    ),
    timestamp: t.Integer({
      maximum: 9007199254740991,
      description:
        'The [UNIX timestamp](https://www.unixtimestamp.com/) (in milliseconds) of when the error occurred.',
    }),
    errorId: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'A unique identifier for the error instance. Share this ID with Revolut support for troubleshooting. Not always present.',
      }),
    ),
  },
  { title: 'Error-v2', description: 'An error response returned by the API.' },
)

export const SettlementCurrencySchema = t.String({
  title: 'Settlement-Currency',
  description:
    "[ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case. \n\nIf `settlement_currency` is different from the value of `currency`, the money will be exchanged when the amount is settled to your merchant account. In case of a refund or chargeback, the money will be exchanged to the order's initial `currency`.\n\nIf `settlement_currency` is not specified, this value is taken from `currency`.\n\n:::info\nFor more information about the supported currencies, see: [Help Center](https://help.revolut.com/business/help/merchant-accounts/payments/in-which-currencies-can-i-accept-payments/).\n:::",
})

export const CustomerV2Schema = t.Object(
  {
    id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          "Permanent ID of a customer used to retrieve, update, delete a customer. This ID can also be used to link customer to an order.\n\n:::note\nIf you provide the customer's ID during order creation, no other customer data is required, they will be parsed automatically from the referenced customer object.\n:::",
      }),
    ),
    full_name: t.Optional(FullNameSchema),
    phone: t.Optional(PhoneSchema),
    email: t.Optional(EmailSchema),
    date_of_birth: t.Optional(DateOfBirthSchema),
  },
  {
    title: 'Customer-v2',
    description:
      "Object containing information about a customer.\n\nIf you have it, we strongly advise providing at least either `id`, `phone`, or `email`.\n\nUsing the [Customers operations](https://developer.revolut.com/docs/api/merchant#tag-customers), you can manage customer instances.\n\nThe following behaviours apply to different use cases:\n\n  | Use case | API behavior |\n  | -------- | ------------ |\n  | Existing customer | If `id` was provided, we ignore other customer details and associate the customer with the order.<br/><br/>If either `email`, `phone`, or `full_name` was provided (without an existing customer's `id`), we always create a new customer, irrespective of another, existing customer object having the same details. |\n  | New customer | If either `email`, `phone`, or `full_name` was provided, we create a new customer, irrespective of another customer object having the same details. <br/><br/>If `id` of a non-existent customer was provided, we return a `404` error, irrespective of other details provided. |\n\n:::info\nTo avoid unintentional duplication of customer records, search for an existing customer by email or phone using the [List customers](https://developer.revolut.com/docs/api/merchant#retrieve-customer-list) endpoint first, then provide `customer.id` in the order.\n:::",
  },
)

export const AddressV3Schema = t.Object(
  {
    street_line_1: t.String({ maxLength: 100, description: 'Primary address line.' }),
    street_line_2: t.Optional(
      t.String({
        maxLength: 100,
        description: 'Secondary address line, such as floor and apartment number.',
      }),
    ),
    region: t.Optional(
      t.String({ maxLength: 100, description: 'State or province of the address.' }),
    ),
    city: t.String({ maxLength: 100, description: 'City of the address.' }),
    country_code: t.String({
      pattern: '^[A-Z]{2}$',
      minLength: 2,
      maxLength: 2,
      description: 'ISO 2-letter country code.',
    }),
    postcode: t.String({ maxLength: 100, description: 'Postal code of the address.' }),
  },
  { title: 'Address-v3', description: 'Details of a physical address.' },
)

export const ContactSchema = t.Object(
  {
    name: t.Optional(t.String({ maxLength: 250, description: 'Full name of the contact person.' })),
    email: t.Optional(
      t.String({ format: 'email', description: 'Email address of the contact person.' }),
    ),
    phone: t.Optional(t.String({ description: 'Phone number of the contact person.' })),
  },
  {
    title: 'Contact',
    description:
      'Contact details for someone responsible for the shipment.\n\n:::warning\nAt least `email` or `phone` is required.\n:::',
  },
)

export const ShipmentSchema = t.Object(
  {
    shipping_company_name: t.String({
      maxLength: 250,
      description: 'Name of the company handling the shipment.',
    }),
    tracking_number: t.String({
      maxLength: 500,
      description: 'Unique tracking number for the shipment.',
    }),
    estimated_delivery_date: t.Optional(
      t.Date({
        description:
          "Estimated delivery date and time for the shipment. \nThe time should also include the customer's timezone.",
      }),
    ),
    tracking_url: t.Optional(
      t.String({
        format: 'uri',
        pattern: '^https?:\\/{2}.+',
        maxLength: 2000,
        description:
          'An HTTP/HTTPS URL where the shipment can be tracked.\n\n:::warning\nRestrictions:\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be either `http` or `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::',
      }),
    ),
  },
  { title: 'Shipment', description: 'Details of an individual shipment.' },
)

export const ShipmentsSchema = t.Array(ShipmentSchema, {
  maxItems: 50,
  title: 'Shipments',
  description: 'List of individual shipment details.',
})

export const ShippingSchema = t.Object(
  {
    address: t.Optional(AddressV3Schema),
    contact: t.Optional(ContactSchema),
    shipments: t.Optional(ShipmentsSchema),
  },
  {
    title: 'Shipping',
    description:
      'Details about the shipping related to the order, including address, contact information, and individual shipments.\n\n:::note\nRequired for merchants shipping physical goods. Omitting this information may trigger additional scrutiny and risk mitigation actions by Revolut.\n:::',
  },
)

export const ExpirePendingAfterSchema = t.String({
  format: 'duration',
  example: 'PT15M',
  title: 'Expire-Pending-After',
  description:
    'Automatic expiration period for pending orders, specified in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n\nOrders in `pending` state will be automatically failed if they stay unpaid for longer than the period specified.\n\nWhen the order expires, it transitions to the `failed` state and an `ORDER_FAILED` webhook event is triggered.\n\n:::note\n- This field can only be set during order creation and cannot be updated afterward.\n- Must be between `PT1M` (1 minute) and `PT720H` (30 days).\n- Cannot be a negative value.\n:::',
})

export const IndustryDataTypeSchema = t.UnionEnum(
  ['airline', 'car_rental', 'crypto', 'event', 'lodging', 'marketplace'],
  {
    title: 'Industry-Data-Type',
    description:
      "Type of the industry-specific data object, determining what additional data is expected.\n\nAvailable types:\n\n  | Object type   | Description |\n  | ------------- | ----------- |\n  | `airline`     | Object containing information about a specific airline ticket purchase. |\n  | `car_rental`  | Object containing information about a car rental booking associated with the order. |\n  | `crypto`      | Object containing information about crypto transactions associated with the order. |\n  | `marketplace` | This object is required by Mastercard and Visa for merchants operating as marketplaces under the **Merchant Category Code (MCC):** `5262`. The marketplace object ensures compliance with the card schemes' regulations by providing detailed information about the subseller involved in the transaction. |\n  | `event` | Object containing information about event ticket bookings associated with the order. |\n  | `lodging` | Object containing information about lodging bookings associated with the order. |",
    default: undefined,
  },
)

export const BookingIdSchema = t.String({
  title: 'Booking-Id',
  description:
    "A unique identifier provided by the merchant associated with the order. \n\nThis `booking_id` is used to reference and correlate booking information with the Merchant API and the merchant's internal system.",
})

export const RefundabilitySchema = t.UnionEnum(
  ['refundable', 'non_refundable', 'partially_refundable'],
  {
    title: 'Refundability',
    description:
      'Parameter indicating whether the booking is refundable, partially refundable, or not refundable.',
    default: undefined,
  },
)

export const PassengerSchema = t.Object(
  {
    first_name: t.String({ description: "Passenger's first name." }),
    last_name: t.String({ description: "Passenger's last name." }),
  },
  {
    title: 'Passenger',
    description: "A passenger's first and last name, used in travel-related order data.",
  },
)

export const PassengersSchema = t.Array(PassengerSchema, {
  title: 'Passengers',
  description: 'Array containing information of passengers associated with the booking.',
})

export const JourneyLegSchema = t.Object(
  {
    sequence: t.Integer({
      maximum: 9007199254740991,
      description:
        'Sequence of the journey legs. Increment by 1 for each flight included in the ticket.\n\nFor example: For a `FRA > LHR > DUB > LHR > FRA` journey the sequence will be assigned as:\n  - `FRA > LHR`: 1\n  - `LHR > DUB`: 2\n  - `DUB > LHR`: 3\n  - `LHR > FRA`: 4',
    }),
    departure_airport_code: t.String({
      description:
        'The [IATA](https://www.iata.org/en/services/codes) 3-letter airport code for the departure airport.',
    }),
    arrival_airport_code: t.String({
      description:
        'The [IATA](https://www.iata.org/en/services/codes) 3-letter airport code for the arrival airport.',
    }),
    flight_number: t.Optional(
      t.String({ description: 'The flight identifier, without airline code.' }),
    ),
    fare_base_code: t.Optional(
      t.String({ description: 'The fare base code for the given journey leg.' }),
    ),
    travel_date: t.Date({
      description: 'The UTC date and time of the flight departure for the given journey leg.',
    }),
    airline_name: t.String({
      description: 'The name of the airline associated with the journey leg.',
    }),
    airline_code: t.String({
      description:
        'The IATA 2-letter accounting code identifying the airline associated with the journey leg.',
    }),
    pnr: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9]*$',
        maxLength: 20,
        description:
          'The Passenger Name Record (PNR) for the journey leg issued by the airline. \n\nPNR is a unique identifier for the booking, acting as a digital certificate allowing passengers to retrieve or manage their booking details.\n\n:::warning\nThis is a required field for OTAs.\n:::',
      }),
    ),
  },
  {
    title: 'Journey-Leg',
    description:
      'A single leg of a journey, including departure and arrival airports, flight details, and airline information.',
  },
)

export const JourneyLegsSchema = t.Array(JourneyLegSchema, {
  title: 'Journey-Legs',
  description:
    'Array containing information of journey legs associated with the booking.\n\n:::note\nThis field is required for activating **Revolut Flight Alerts** functionalities within the Revolut app. \n\nThis information is used to compile a tracking widget that provides real-time updates on flight status and sends notifications, such as a check-in reminders, boarding alerts, and notifications for cancellations or delays. \n\nTo enable the widget the following fields are required on order creation or update, before capturing the order:\n\n  ```\n  sequence,\n  departure_airport_code,\n  arrival_airport_code,\n  flight_number,\n  travel_date,\n  airline_name,\n  airline_code,\n  ```\n:::',
})

export const AirlineDataSchema = t.Object(
  {
    type: IndustryDataTypeSchema,
    booking_id: BookingIdSchema,
    fulfillment_date: t.Optional(
      t.Date({
        description:
          'The UTC date and time of the final journey leg.\n\n:::warning\nThe following limitations apply:\n  - When creating or updating an order, `fulfillment_date` cannot be set to a date in the past.\n  - When updating an order, if the current `fulfillment_date` value is already in the past, it cannot be modified. The date must remain as is to maintain data integrity for completed transactions.\n:::',
      }),
    ),
    tickets_purchase: t.Optional(
      t.Boolean({
        description:
          'Flag indicating whether the order includes actual ticket purchases. Set to `true` if the order contains ticket purchases, and `false` if it does not (e.g., it **only** contains seat reservations, or baggage upgrades). \n\n:::note\nThis field is required for activating **Revolut Flight Alerts** functionalities within the Revolut app.\n\nProvide the info on order creation or update, before capturing the order.\n:::',
      }),
    ),
    ticket_type: t.Optional(
      t.UnionEnum(['fixed', 'flexible'], {
        description:
          'The type of the ticket.\n\n| Parameter value | Description |\n| --------------- | ----------- |\n| `fixed`         | Non-modifiable once confirmed. |\n| `flexible`      | Allows modifications or cancellations under specified conditions. |',
        default: undefined,
      }),
    ),
    crs_code: t.Optional(
      t.String({
        maxLength: 4,
        description:
          'The code of the Computer Reservation System (CRS) used to make the booking and purchase the ticket.',
      }),
    ),
    ticket_change_indicator: t.Optional(
      t.UnionEnum(['new', 'modification'], {
        description:
          'Parameter indicating whether this order is related to a new ticket reservation or a modification of an existing one.',
        default: undefined,
      }),
    ),
    refundability: t.Optional(RefundabilitySchema),
    passengers: t.Optional(PassengersSchema),
    journey_legs: t.Optional(JourneyLegsSchema),
    booking_url: t.Optional(
      t.String({
        format: 'uri',
        pattern: '^https?:\\/{2}.+',
        maxLength: 2000,
        description:
          'URL to the online portal for managing the airline booking, which includes check-in functionality. This URL may be a personalised, pre-populated check-in link specific to the user or a generic link, and it is essential for enabling direct access to booking details within the Revolut app.\n\n:::note\nThis field is required for activating **Revolut Flight Alerts** functionalities within the Revolut app. \n\nProvide the info on order creation or update, before capturing the order.\n:::\n\n:::warning\nRestrictions:\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be either `http` or `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::',
      }),
    ),
  },
  {
    title: 'Airline-Data',
    description:
      'Object containing additional information about an airline booking associated with the order. \n\nUse this object to provide required data to enable **Revolut Flight Alerts**. This feature allows users to receive real-time flight updates such as check-in reminders, boarding alerts, and notifications for cancellations or delays in the Revolut app.\n\nTo enable **Revolut Flight Alerts** functionalities in the Revolut app, the following fields are **required** on order creation or update, before capturing the order:\n  ```\n  tickets_purchase,\n  journey_legs,\n  booking_url\n  ```\n\n:::note\nThese are the specific data field requirements for merchants who must provide airline data. Note that these requirements can be extended on a case by case basis as decided by Revolut.\n\n| Required for airline/charter merchants | Required for OTA merchants |\n| -------------------------------------- | -------------------------- |\n| <ul><li>`booking_id`</li><li>`fulfillment_date`</li><li>`passengers[].first_name`</li><li>`passengers[].last_name`</li><li>`journey_legs[].pnr`</li><li>`journey_legs[].sequence`</li><li>`journey_legs[].flight_number`</li><li>`journey_legs[].travel_date`</li><li>`journey_legs[].airline_code`</li><li>`journey_legs[].departure_airport_code`</li><li>`journey_legs[].arrival_airport_code`</li></ul> | <ul><li>`booking_id`</li><li>`fulfillment_date`</li><li>`passengers[].first_name`</li><li>`passengers[].last_name`</li><li>`journey_legs[].pnr`</li><li>`journey_legs[].arrival_airport_code`</li></ul> |\n:::',
  },
)

export const CryptoTransactionSchema = t.Object(
  {
    id: t.String({
      maxLength: 255,
      description: 'The public transaction hash of the crypto transaction.',
    }),
    status: t.UnionEnum(['pending', 'failed', 'cancelled', 'completed'], {
      description: 'The status of the crypto transaction.',
      default: undefined,
    }),
    recipient_wallet_id: t.Optional(
      t.String({
        maxLength: 255,
        description:
          'The wallet ID of the recipient.\n\n:::note\nAt least one of the parameters: `recipient_user_id` or `recipient_wallet_id` is required.\n::: ',
      }),
    ),
    recipient_user_id: t.Optional(
      t.String({
        maxLength: 255,
        description:
          'The user ID of the recipient.\n\n:::note\nAt least one of the parameters: `recipient_user_id` or `recipient_wallet_id` is required.\n:::              ',
      }),
    ),
  },
  {
    title: 'Crypto-Transaction',
    description:
      'Details of a crypto transaction, including the transaction hash, status, and recipient information.',
  },
)

export const CryptoTransactionsSchema = t.Object(
  {
    type: IndustryDataTypeSchema,
    transactions: t.Array(CryptoTransactionSchema, {
      minItems: 1,
      description: 'Array of crypto transaction data associated with the order.',
    }),
    subseller_mcc: t.Optional(
      t.String({
        pattern: '^\\d{4}$',
        minLength: 4,
        maxLength: 4,
        description:
          "A string representing the four-digit [Merchant Category Code (MCC)](https://en.wikipedia.org/wiki/Merchant_category_code) of the subseller. \n\nThis code should be provided when a customer completes a payment on a subseller's website rather than directly on the merchant's website, providing insight into the type of business conducted by the subseller.",
      }),
    ),
    subseller_url: t.Optional(
      t.String({
        format: 'uri',
        pattern: '^https?:\\/{2}.+',
        maxLength: 2000,
        description:
          "The URL of the subseller's website.\n\nThis parameter should be provided when a customer completes a payment on a subseller's website rather than directly on the merchant's website, providing additional insight into the type of business conducted by the subseller.\n\n:::warning\nRestrictions: \n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be either `http` or `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::",
      }),
    ),
  },
  {
    title: 'Crypto-Transactions',
    description:
      'Object containing information about crypto transactions associated with the order.\n\n:::note\nThese are the specific data field requirements for merchants offering crypto services. Note that these requirements can be extended on a case by case basis as decided by Revolut.\n\n```\ntransactions[].id\ntransactions[].status\ntransactions[].recipient_wallet_id\nsubseller_mcc\nsubseller_url\ncustomer.full_name\ncustomer.date_of_birth\n```\n:::',
  },
)

export const AddressV4Schema = t.Object(
  {
    street_line_1: t.String({ maxLength: 100, description: 'Primary address line.' }),
    street_line_2: t.Optional(
      t.String({
        maxLength: 100,
        description: 'Secondary address line, such as floor and apartment number.',
      }),
    ),
    region: t.Optional(
      t.String({ maxLength: 100, description: 'State or province of the address.' }),
    ),
    city: t.String({ maxLength: 100, description: 'City of the address.' }),
    country_code: t.String({
      pattern: '^[A-Z]{2}$',
      minLength: 2,
      maxLength: 2,
      description: 'ISO 2-letter country code.',
    }),
    country_subdivision_code: t.Optional(
      t.String({
        pattern: '^[A-Z]{2}-[A-Z0-9]{1,3}$',
        minLength: 5,
        maxLength: 6,
        description:
          'The subdivision code represents the state, province, or region within the country, following the [ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2) standard. This code uniquely identifies subdivisions within a country. \n\nFor example, for London in the United Kingdom, use `GB-LND`.\n\n:::warning\nRequired when the `country_code` is a country with [ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2) subdivisions. For countries without subdivisions, omit this parameter. The two-letter prefix must match the `country_code`. Empty values are not accepted.\n:::',
      }),
    ),
    postcode: t.String({ maxLength: 100, description: 'Postal code of the address.' }),
  },
  { title: 'Address-v4', description: 'Details of a physical address.' },
)

export const SubsellerSchema = t.Object(
  {
    id: t.String({
      minLength: 1,
      maxLength: 15,
      description: "The ID of the subseller in the marketplace's internal system.",
    }),
    name: t.String({
      minLength: 1,
      maxLength: 50,
      description: 'The business or legal name of the subseller.',
    }),
    website: t.String({
      format: 'uri',
      pattern: '^https?:\\/{2}.+',
      maxLength: 255,
      description:
        'The URL of the website of the subseller.\n\n:::warning\nRestrictions:\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be either `http` or `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `255`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::',
    }),
    phone: t.String({ description: 'The phone number of the subseller.' }),
    address: AddressV4Schema,
  },
  { title: 'Subseller', description: 'Information about the subseller related to this order.' },
)

export const MarketplaceSchema = t.Object(
  { type: IndustryDataTypeSchema, subseller: SubsellerSchema },
  {
    title: 'Marketplace',
    description:
      "This object is required by Mastercard and Visa for merchants operating as marketplaces under the Merchant Category Code (MCC) `5262`. The marketplace object ensures compliance with the card schemes' regulations by providing detailed information about the subseller involved in the transaction.\n\n:::note\nThese are the specific data field requirements for merchants who must provide marketplace data.\n\n```\nsubseller.id\nsubseller.name\nsubseller.website\nsubseller.phone\nsubseller.address\n```\n:::",
  },
)

export const SupplierPaymentDateSchema = t.Date({
  title: 'Supplier-Payment-Date',
  description:
    '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time when the funds are released to merchants.',
})

export const TicketSchema = t.Object(
  {
    id: t.String({
      description: 'A unique identifier provided by the merchant associated with the ticket.',
    }),
    transferable: t.Optional(
      t.Boolean({ description: 'Indicates whether the ticket is transferable to another buyer.' }),
    ),
    refundability: t.Optional(RefundabilitySchema),
  },
  {
    title: 'Ticket',
    description: 'Object containing information about a ticket associated with the booking.',
  },
)

export const EventSchema = t.Object(
  {
    start_date: t.Optional(
      t.Date({
        description:
          '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time when the event starts.',
      }),
    ),
    end_date: t.Optional(
      t.Date({
        description:
          '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time when the event ends.',
      }),
    ),
    supplier: t.Optional(
      t.String({ description: 'Legal name of the ticket vendor/event organiser.' }),
    ),
    supplier_payment_date: t.Optional(SupplierPaymentDateSchema),
    name: t.Optional(t.String({ description: 'The name of the event.' })),
    location: t.Optional(AddressV3Schema),
    category: t.Optional(
      t.UnionEnum(
        [
          'concert',
          'conference',
          'convention',
          'exhibition',
          'festival',
          'party',
          'performance',
          'other',
        ],
        { description: 'The type of the event.', default: undefined },
      ),
    ),
    market: t.Optional(
      t.UnionEnum(['primary', 'secondary'], {
        description:
          'Indicates the relationship between the ticket vendor and the event organiser. \n\n| Parameter value | Description |\n| --------------- | ----------- |\n| `primary`       | The merchant is the organiser and primary distributor of the tickets. |\n| `secondary`     | The merchant is a reseller, only distributing the tickets. |',
        default: undefined,
      }),
    ),
    tickets: t.Optional(
      t.Array(TicketSchema, { description: 'A list of tickets associated with the booking.' }),
    ),
  },
  { title: 'Event', description: 'Object containing booking information about a specific event. ' },
)

export const EventsSchema = t.Object(
  {
    type: IndustryDataTypeSchema,
    booking_id: BookingIdSchema,
    events: t.Optional(
      t.Array(EventSchema, { description: 'A list of events associated with the booking.' }),
    ),
  },
  {
    title: 'Events',
    description:
      'Object containing booking information for a list of event tickets associated with the order.\n\n:::note\nThese are the specific data field requirements for merchants who must provide event data. Note that these requirements can be extended on a case by case basis as decided by Revolut.\n\n```\nbooking_id\nevents[].start_date\nevents[].end_date\nevents[].supplier\nevents[].tickets[].id\n```\n:::',
  },
)

export const GuestSchema = t.Object(
  {
    first_name: t.String({ description: "Guest's first name." }),
    last_name: t.String({ description: "Guest's last name." }),
  },
  {
    title: 'Guest',
    description: "A guest's first and last name, used in travel-related order data.",
  },
)

export const GuestsSchema = t.Array(GuestSchema, {
  title: 'Guests',
  description: 'List of guests associated with the booking.',
})

export const LodgingSchema = t.Object(
  {
    type: IndustryDataTypeSchema,
    booking_id: BookingIdSchema,
    check_in_date: t.Optional(
      t.Date({
        description:
          '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time of the check-in.',
      }),
    ),
    check_out_date: t.Optional(
      t.Date({
        description:
          '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time of the check-out.',
      }),
    ),
    supplier_payment_date: t.Optional(SupplierPaymentDateSchema),
    category: t.Optional(
      t.UnionEnum(['bed_and_breakfast', 'hostel', 'hotel', 'short_term_rental', 'other'], {
        description: 'The type of the accommodation associated with the booking.',
        default: undefined,
      }),
    ),
    booking_type: t.Optional(
      t.UnionEnum(['fixed', 'flexible'], {
        description:
          'Indicates whether the booking terms are fixed or flexible.\n\n| Parameter value | Description |\n| --------------- | ----------- |\n| `fixed`         | Non-modifiable once confirmed. |\n| `flexible`      | Allows modifications or cancellations under specified conditions. |',
        default: undefined,
      }),
    ),
    refundability: t.Optional(RefundabilitySchema),
    location: t.Optional(
      t.Object(
        {
          street_line_1: t.String({ maxLength: 100, description: 'Primary address line.' }),
          street_line_2: t.Optional(
            t.String({
              maxLength: 100,
              description: 'Secondary address line, such as floor and apartment number.',
            }),
          ),
          region: t.Optional(
            t.String({ maxLength: 100, description: 'State or province of the address.' }),
          ),
          city: t.String({ maxLength: 100, description: 'City of the address.' }),
          country_code: t.String({
            pattern: '^[A-Z]{2}$',
            minLength: 2,
            maxLength: 2,
            description: 'ISO 2-letter country code.',
          }),
          postcode: t.String({ maxLength: 100, description: 'Postal code of the address.' }),
        },
        { description: 'Address of the accommodation.' },
      ),
    ),
    guests: t.Optional(GuestsSchema),
  },
  {
    title: 'Lodging',
    description:
      'Object containing details of a lodging booking.\n\n:::note\nThese are the specific data field requirements for merchants who must provide lodging data. Note that these requirements can be extended on a case by case basis as decided by Revolut.\n\n```\nbooking_id\ncheck_in_date\ncheck_out_date\nsupplier_payment_date\n```\n:::',
  },
)

export const IndustryDataSchema = t.Union(
  [AirlineDataSchema, CryptoTransactionsSchema, MarketplaceSchema, EventsSchema, LodgingSchema],
  {
    title: 'Industry-Data',
    description:
      'Object containing industry-specific information associated with the order.\n\n:::note\nIn the following cases, industry-specific info is required. Omitting this information may trigger additional scrutiny and risk mitigation actions by the Revolut risk team.\n\n  | Transaction type | Required for | \n  | ---------------- | ----------- |\n  | `airline`        | Airlines and Online Travel Agencies (OTAs). |\n  | `crypto`         | Crypto merchants. |\n  | `marketplace`    | Marketplace merchants. |\n  | `event`          | Event ticket sellers. |\n  | `lodging`        | Lodging providers and OTAs. |\n:::',
  },
)

export const UpcomingPaymentSchema = t.Object(
  {
    date: t.Date({
      description:
        'The date and time in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601) when the upcoming payment is scheduled to be executed.',
    }),
    payment_method_id: t.String({
      description:
        "The unique ID of the customer's payment method used to complete the scheduled payment.\n\n:::info\nFor more information about operations related to customer's payment methods, see:\n  - [Retrieve payment method list of a customer](https://developer.revolut.com/docs/api/merchant#retrieve-payment-method-list)\n  - [Retrieve a customer's payment method](https://developer.revolut.com/docs/api/merchant#retrieve-payment-method)\n  - [Update a customer's payment method](https://developer.revolut.com/docs/api/merchant#update-payment-method)\n  - [Delete a customer's payment method](https://developer.revolut.com/docs/api/merchant#delete-payment-method)\n:::",
    }),
  },
  {
    title: 'Upcoming-Payment',
    description: 'Object containing information about upcoming payments associated with the order.',
  },
)

export const OrderCreationV4Schema = t.Object(
  {
    amount: OrderAmountV2Schema,
    currency: CurrencySchema,
    settlement_currency: t.Optional(SettlementCurrencySchema),
    description: t.Optional(OrderDescriptionSchema),
    customer: t.Optional(CustomerV2Schema),
    enforce_challenge: t.Optional(EnforceChallengeV2Schema),
    line_items: t.Optional(LineItemsSchema),
    shipping: t.Optional(ShippingSchema),
    capture_mode: t.Optional(CaptureModeV2Schema),
    authorisation_type: t.Optional(AuthorisationTypeSchema),
    cancel_authorised_after: t.Optional(CancelAuthorisedAfterSchema),
    expire_pending_after: t.Optional(ExpirePendingAfterSchema),
    location_id: t.Optional(LocationIdSchema),
    metadata: t.Optional(MetadataSchema),
    industry_data: t.Optional(IndustryDataSchema),
    merchant_order_data: t.Optional(MerchantOrderDataSchema),
    upcoming_payment_data: t.Optional(UpcomingPaymentSchema),
    redirect_url: t.Optional(RedirectUrlSchema),
    statement_descriptor_suffix: t.Optional(StatementDescriptorSuffixSchema),
  },
  {
    title: 'Order-Creation-v4',
    description:
      'Object schema containing information about order creation body request parameters.',
  },
)

export const RefundedAmountSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  title: 'Refunded-Amount',
  description:
    'The amount that was refunded from the order (in minor currency units). For example, `7034` represents €70.34. \n\nThis applies to orders that have been refunded (i.e., orders of type `payment` that have a related `refund` order).',
})

export const PaymentIdSchema = t.String({
  format: 'uuid',
  title: 'Payment-Id',
  description: 'The ID of the payment.',
})

export const PaymentStateV2Schema = t.UnionEnum(
  [
    'pending',
    'authentication_challenge',
    'authentication_verified',
    'authorisation_started',
    'authorisation_passed',
    'authorised',
    'capture_started',
    'captured',
    'refund_validated',
    'refund_started',
    'cancellation_started',
    'declining',
    'completing',
    'cancelling',
    'failing',
    'completed',
    'declined',
    'soft_declined',
    'cancelled',
    'failed',
  ],
  { title: 'Payment-State-v2', description: 'The status of the payment.', default: undefined },
)

export const DeclineReasonV2Schema = t.UnionEnum(
  [
    '3ds_challenge_abandoned',
    '3ds_challenge_failed',
    '3ds_challenge_failed_manually',
    'authentication_required',
    'card_not_enrolled_to_three_ds',
    'cardholder_name_missing',
    'currency_not_supported',
    'customer_challenge_abandoned',
    'customer_challenge_failed',
    'customer_date_of_birth_mismatch',
    'customer_name_mismatch',
    'customer_verification_failed',
    'customer_wallet_limits_exceeded',
    'do_not_honour',
    'expired_card',
    'high_risk',
    'insufficient_funds',
    'insufficient_refundable_amount',
    'invalid_account',
    'invalid_address',
    'invalid_amount',
    'invalid_card',
    'invalid_country',
    'invalid_cvv',
    'invalid_email',
    'invalid_expiry',
    'invalid_merchant',
    'invalid_phone',
    'invalid_pin',
    'invalid_transaction',
    'issuer_decline',
    'issuer_not_available',
    'law_violation',
    'lost_card',
    'new_card_not_unblocked',
    'no_common_supported_three_ds_version',
    'no_such_issuer',
    'payment_attempt_blocked',
    'pick_up_card',
    'pin_required',
    'pin_try_exceeded',
    'rejected_by_customer',
    'restricted_card',
    'security_violation',
    'stolen_card',
    'suspected_fraud',
    'technical_error',
    'transaction_not_allowed',
    'transaction_not_allowed_for_cardholder',
    'unknown',
    'unknown_card',
    'withdrawal_frequency_exceeded',
    'withdrawal_limit_exceeded',
  ],
  {
    title: 'Decline-Reason-v2',
    description:
      'The reason for a `failed` or `declined` payment.\n\nA failed or declined payment can result from multiple reasons. To learn more, check our [failure reasons](https://developer.revolut.com/docs/guides/merchant/reference/error-codes/decline-reasons).',
    default: undefined,
  },
)

export const BankMessageSchema = t.String({
  title: 'Bank-Message',
  description:
    'The reason for a `failed` or `declined` payment, sent by the financial institution processing the payment.',
})

export const PaymentCreatedSchema = t.Date({
  title: 'Payment-Created',
  description: 'The date and time the payment was created.',
})

export const PaymentUpdatedSchema = t.Date({
  title: 'Payment-Updated',
  description: 'The date and time the payment was last updated.',
})

export const PaymentTokenSchema = t.String({
  format: 'uuid',
  title: 'Payment-Token',
  description:
    'Temporary token of the payment used to fetch the reward offer during checkout and link user registrations to the given offers. \n\nThe token is only valid for a limited time.',
})

export const PaymentAmountSchema = t.Integer({
  format: 'int64',
  minimum: 0,
  maximum: 9007199254740991,
  example: 600,
  title: 'Payment-Amount',
  description:
    'The payment amount in minor units (e.g., cents). The value of this field depends on the payment type and state.\n\n| Payment type | State | Amount value |\n|--------------|-------|--------------|\n| Standard payment | Any | Total payment amount |\n| Pre-authorised payment | `authorisation_started` | New amount being authorised (during increment processing) |\n| Pre-authorised payment | `authorised` | Currently authorised amount (equals `authorised_amount`) |\n\n:::note\nFor pre-authorised payments, see the `authorised_amount` field for tracking the currently authorised amount separately.\n:::',
})

export const PaymentAuthorisedAmountSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  example: 600,
  title: 'Payment-Authorised-Amount',
  description:
    'The currently authorised amount for this payment (in minor units).\n\nFor pre-authorised payments with incremental authorization:\n- Initially equals the `amount` field\n- Remains unchanged during increment processing\n- Updates to new amount upon successful increment\n- Remains at original amount if increment is declined\n\nFor standard payments, this field may not be present or will equal the `amount` field.',
})

export const PaymentSettledAmountSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  title: 'Payment-Settled-Amount',
  description:
    'The amount of the settled payment (minor currency unit). For example, `7034` stands for €70.34.',
})

export const PaymentSettledCurrencySchema = t.String({
  title: 'Payment-Settled-Currency',
  description:
    'The currency of the settled payment. [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case.\n\n:::info\nFor more information about the supported currencies, see: [Help Center](https://help.revolut.com/business/help/merchant-accounts/payments/in-which-currencies-can-i-accept-payments/).\n:::',
})

export const SavedPaymentMethodIdSchema = t.String({
  format: 'uuid',
  title: 'Saved-Payment-Method-Id',
  description:
    'ID of the saved payment method.\n\n:::note\nThe `id` parameter is only returned when the payment method is saved.\n:::',
})

export const PaymentMethodTypeSchema = t.UnionEnum(
  [
    'apple_pay',
    'card',
    'google_pay',
    'revolut_pay_card',
    'revolut_pay_account',
    'sepa_direct_debit',
  ],
  {
    title: 'Payment-Method-Type',
    description:
      'The type of payment method used to pay for the order.\n\nAvailable values:\n\n| Payment method `type` | Description |\n| --------------------- | ----------- |\n| `apple_pay` | The customer paid the order using Apple Pay. |\n| `card` | The customer paid the order using their credit or debit card. |\n| `google_pay` | The customer paid the order using Google Pay. |\n| `revolut_pay_card` | The customer paid the order via Revolut Pay using their credit or debit card. |\n| `revolut_pay_account` | The customer paid the order via Revolut Pay using their Revolut account. |\n| `sepa_direct_debit` | The customer paid the order using SEPA Direct Debit. |',
    default: undefined,
  },
)

export const PaymentMethodCommercialSchema = t.Boolean({
  title: 'Payment-Method-Commercial',
  description:
    'Indicates whether the customer paid with a commercial payment method, for example a business card or a commercial Revolut account.\n\n:::note\nIf the commercial classification is unavailable, the field is omitted for card payments and returned as `false` for Revolut Pay account payments.\n:::',
})

export const CardChecksV2Schema = t.Object(
  {
    three_ds: t.Optional(
      t.Object(
        {
          eci: t.Optional(
            t.String({
              description:
                'The Electronic Commerce Indicator (ECI) value corresponds to the authentication result and indicates the level of security used when the payment information was provided.',
            }),
          ),
          state: t.Optional(
            t.UnionEnum(['verified', 'failed', 'challenge', 'declined'], {
              description:
                'The result of 3D Secure check.\n\n| Parameter value | Description |\n| ----- | ----------- |\n| `verified` | 3D Secure authentication completed successfully |\n| `failed` | 3D Secure authentication failed |\n| `challenge` | A 3D Secure challenge is required to complete the authentication |\n| `declined` | 3D Secure authentication was declined by the issuer |',
              default: undefined,
            }),
          ),
          version: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'The 3D Secure version.' }),
          ),
        },
        {
          description:
            'The details of the 3D Secure check. Only for orders with successful payments.\n\n:::note\nNot returned for Apple Pay and Google Pay payments.\n:::',
        },
      ),
    ),
    cvv_verification: t.Optional(
      t.UnionEnum(['match', 'not_match', 'incorrect', 'not_processed'], {
        description:
          "The result of CVV verification.\n\n| Parameter value | Description |\n| ----- | ----------- |\n| `match` | CVV matches the card's CVV |\n| `not_match` | CVV does not match the card's CVV |\n| `incorrect` | CVV format is incorrect for this type of card |\n| `not_processed` | CVV verification was not performed |",
        default: undefined,
      }),
    ),
    address: t.Optional(
      t.UnionEnum(['match', 'not_match', 'n_a', 'invalid'], {
        description: 'The result of address verification.',
        default: undefined,
      }),
    ),
    postcode: t.Optional(
      t.UnionEnum(['match', 'not_match', 'n_a', 'invalid'], {
        description: 'The result of postcode verification.',
        default: undefined,
      }),
    ),
    cardholder: t.Optional(
      t.UnionEnum(['match', 'not_match', 'n_a', 'invalid'], {
        description: 'The result of cardholder verification.',
        default: undefined,
      }),
    ),
  },
  {
    title: 'Card-Checks-v2',
    description:
      'The details of the check for card payment. Only for orders with successful payments.',
  },
)

export const AuthorisationCodeSchema = t.String({
  pattern: '^[a-zA-Z0-9]{2,6}$',
  minLength: 2,
  maxLength: 6,
  example: 'T483XF',
  title: 'Authorisation-Code',
  description:
    "The authorisation code (or auth code) is a short, alphanumeric code returned by the cardholder's issuing bank to the merchant's terminal or payment gateway.\n\nIt serves as confirmation that the transaction has been approved and funds are available.",
})

export const ArnSchema = t.String({
  minLength: 23,
  maxLength: 23,
  example: '74839572049583726403928',
  title: 'Arn',
  description:
    'Acquirer Reference Number (ARN) of the payment.\n\n:::note\nOnly returned for refund payments made by a card.\n:::',
})

export const CaptureDeadlineSchema = t.Date({
  title: 'Capture-Deadline',
  description:
    "The date and time by which the payment must be captured. For pre-authorisation orders, this deadline is intentionally set one day before the card scheme's authorisation validity expires, to allow time for payment clearing.\n\nAfter this deadline, the authorised funds may be automatically released by the card issuer.",
})

export const TerminalHardwareIdSchema = t.String({
  title: 'Terminal-Hardware-Id',
  description:
    'The hardware identifier of the Revolut Terminal device used to process the payment.\n\n:::note\nOnly present for card-present transactions processed via Revolut Terminal.\n:::',
})

export const FingerprintSchema = t.String({
  minLength: 44,
  maxLength: 44,
  example: '1JAllfQY4POhBV8DaddAQ4LC5RbMP8LMLvUdJW4s5JY=',
  title: 'Fingerprint',
  description:
    "A unique identifier for a payment method, always 44 characters long. This fingerprint can be used to uniquely identify various payment methods.\n\n#### Fingerprint generation\n\n| Payment method | Description |\n| -------- | ----------- |\n| **All payment methods** | A fingerprint is generated for all payment methods, including cards, Revolut Pay (card, account-to-account payments), Apple Pay, and Google Pay. |\n| **Cards (Revolut Pay & Card Gateway)** | For cards, the fingerprint is based on the PAN. Cards processed via Revolut Pay and our card gateway will share the same fingerprint. Renewed cards (new expiry/CVV) retain the same fingerprint for efficient blocking. |\n| **Apple Pay & Google Pay** | Since Apple Pay and Google Pay provide us Device PANs (DPAN), the fingerprint is based on the DPAN provided by Apple/Google, not the connected card's PAN. This means that a new DPAN (and fingerprint) is generated for cards in case they are re-added to the customer's digital wallet, or added to different devices. |\n\n#### Detecting duplicate payment methods\n\nFingerprints are a valuable tool for detecting duplicate payment methods by identifying if a payment method has been seen before. This capability, in turn, helps in preventing various types of misuse (e.g., exploitation of free trials, or association with known problematic accounts, which can be a form of fraud). To effectively use fingerprints for this purpose, you will need to create and maintain your own lists (e.g., blocklists of known problematic fingerprints, allowlists for trusted customers, or tracking frequently used fingerprints). \n\nThe ideal way to utilise fingerprints is by combining them with a manual capture process. While automatic capture with subsequent refunds for problematic payments is possible, manual capture based on fingerprint validation is recommended.\n\nDuring your manual capture workflow, after a payment was authorised:\n  \n  - Check the fingerprint status by comparing it against your maintained lists and internal business rules.\n  - If you decide to proceed with the payment (e.g., the fingerprint is not on a blocklist, or matches a trusted customer's previous payment method): [Capture the order](https://developer.revolut.com/docs/api/merchant#capture-order).\n  - If you decide not to proceed with the payment (e.g., the fingerprint matches a known fraudulent fingerprint, or exhibits suspicious patterns): [Cancel the order](https://developer.revolut.com/docs/api/merchant#cancel-order).",
})

export const NetworkTransactionIdSchema = t.String({
  title: 'Network-Transaction-Id',
  description:
    'The Network Transaction ID (NTI) is a unique identifier assigned by the card scheme (e.g., Visa or Mastercard) to a card transaction.\n\nIt can be used to trace the transaction across the payment network, link recurring or instalment payments to the original authorisation, and support dispute resolution.',
})

export const ApplePaySchema = t.Object(
  {
    id: t.Optional(SavedPaymentMethodIdSchema),
    type: PaymentMethodTypeSchema,
    card_brand: t.Optional(
      t.UnionEnum(['visa', 'mastercard', 'american_express'], {
        description: 'The type of the card.',
        default: undefined,
      }),
    ),
    funding: t.Optional(
      t.UnionEnum(['credit', 'debit', 'prepaid'], {
        description: 'The type of card funding.',
        default: undefined,
      }),
    ),
    commercial: t.Optional(PaymentMethodCommercialSchema),
    card_country_code: t.Optional(
      t.String({
        description: 'The 2-letter country code of the country where the card was issued.',
      }),
    ),
    card_bin: t.Optional(
      t.String({ minLength: 6, maxLength: 6, description: 'The BIN of the card.' }),
    ),
    card_last_four: t.Optional(
      t.String({
        minLength: 4,
        maxLength: 4,
        description: 'The last four digits of the card number.',
      }),
    ),
    card_expiry: t.Optional(
      t.String({ description: 'The expiry date of the card in the format of MM/YY.' }),
    ),
    cardholder_name: t.Optional(t.String({ description: 'The name of the cardholder.' })),
    checks: t.Optional(CardChecksV2Schema),
    authorisation_code: t.Optional(AuthorisationCodeSchema),
    arn: t.Optional(ArnSchema),
    capture_deadline: t.Optional(CaptureDeadlineSchema),
    terminal_hardware_id: t.Optional(TerminalHardwareIdSchema),
    fingerprint: t.Optional(FingerprintSchema),
    network_transaction_id: t.Optional(NetworkTransactionIdSchema),
  },
  { title: 'Apple-Pay', description: 'Object containing details of a card used via Apple Pay.' },
)

export const CardSchema = t.Object(
  {
    id: t.Optional(SavedPaymentMethodIdSchema),
    type: PaymentMethodTypeSchema,
    card_brand: t.Optional(
      t.UnionEnum(['visa', 'mastercard', 'american_express'], {
        description: 'The type of the card.',
        default: undefined,
      }),
    ),
    funding: t.Optional(
      t.UnionEnum(['credit', 'debit', 'prepaid'], {
        description: 'The type of card funding.',
        default: undefined,
      }),
    ),
    commercial: t.Optional(PaymentMethodCommercialSchema),
    card_country_code: t.Optional(
      t.String({
        description: 'The 2-letter country code of the country where the card was issued.',
      }),
    ),
    card_bin: t.Optional(
      t.String({ minLength: 6, maxLength: 6, description: 'The BIN of the card.' }),
    ),
    card_last_four: t.Optional(
      t.String({
        minLength: 4,
        maxLength: 4,
        description: 'The last four digits of the card number.',
      }),
    ),
    card_expiry: t.Optional(
      t.String({ description: 'The expiry date of the card in the format of MM/YY.' }),
    ),
    cardholder_name: t.Optional(t.String({ description: 'The name of the cardholder.' })),
    checks: t.Optional(CardChecksV2Schema),
    authorisation_code: t.Optional(AuthorisationCodeSchema),
    arn: t.Optional(ArnSchema),
    capture_deadline: t.Optional(CaptureDeadlineSchema),
    terminal_hardware_id: t.Optional(TerminalHardwareIdSchema),
    fingerprint: t.Optional(FingerprintSchema),
    network_transaction_id: t.Optional(NetworkTransactionIdSchema),
  },
  { title: 'Card', description: 'Object containing details of the card used for the payment.' },
)

export const GooglePaySchema = t.Object(
  {
    id: t.Optional(SavedPaymentMethodIdSchema),
    type: PaymentMethodTypeSchema,
    card_brand: t.Optional(
      t.UnionEnum(['visa', 'mastercard', 'american_express'], {
        description: 'The type of the card.',
        default: undefined,
      }),
    ),
    funding: t.Optional(
      t.UnionEnum(['credit', 'debit', 'prepaid'], {
        description: 'The type of card funding.',
        default: undefined,
      }),
    ),
    commercial: t.Optional(PaymentMethodCommercialSchema),
    card_country_code: t.Optional(
      t.String({
        description: 'The 2-letter country code of the country where the card was issued.',
      }),
    ),
    card_bin: t.Optional(
      t.String({ minLength: 6, maxLength: 6, description: 'The BIN of the card.' }),
    ),
    card_last_four: t.Optional(
      t.String({
        minLength: 4,
        maxLength: 4,
        description: 'The last four digits of the card number.',
      }),
    ),
    card_expiry: t.Optional(
      t.String({ description: 'The expiry date of the card in the format of MM/YY.' }),
    ),
    cardholder_name: t.Optional(t.String({ description: 'The name of the cardholder.' })),
    checks: t.Optional(CardChecksV2Schema),
    authorisation_code: t.Optional(AuthorisationCodeSchema),
    arn: t.Optional(ArnSchema),
    capture_deadline: t.Optional(CaptureDeadlineSchema),
    terminal_hardware_id: t.Optional(TerminalHardwareIdSchema),
    fingerprint: t.Optional(FingerprintSchema),
    network_transaction_id: t.Optional(NetworkTransactionIdSchema),
  },
  { title: 'Google-Pay', description: 'Object containing details of a card used via Google Pay.' },
)

export const RevolutPayCardSchema = t.Object(
  {
    id: t.Optional(SavedPaymentMethodIdSchema),
    type: PaymentMethodTypeSchema,
    card_brand: t.Optional(
      t.UnionEnum(['visa', 'mastercard', 'american_express'], {
        description: 'The type of the card.',
        default: undefined,
      }),
    ),
    funding: t.Optional(
      t.UnionEnum(['credit', 'debit', 'prepaid'], {
        description: 'The type of card funding.',
        default: undefined,
      }),
    ),
    commercial: t.Optional(PaymentMethodCommercialSchema),
    card_country_code: t.Optional(
      t.String({
        description: 'The 2-letter country code of the country where the card was issued.',
      }),
    ),
    card_bin: t.Optional(
      t.String({ minLength: 6, maxLength: 6, description: 'The BIN of the card.' }),
    ),
    card_last_four: t.Optional(
      t.String({
        minLength: 4,
        maxLength: 4,
        description: 'The last four digits of the card number.',
      }),
    ),
    card_expiry: t.Optional(
      t.String({ description: 'The expiry date of the card in the format of MM/YY.' }),
    ),
    cardholder_name: t.Optional(t.String({ description: 'The name of the cardholder.' })),
    checks: t.Optional(CardChecksV2Schema),
    authorisation_code: t.Optional(AuthorisationCodeSchema),
    arn: t.Optional(ArnSchema),
    capture_deadline: t.Optional(CaptureDeadlineSchema),
    terminal_hardware_id: t.Optional(TerminalHardwareIdSchema),
    fingerprint: t.Optional(FingerprintSchema),
    network_transaction_id: t.Optional(NetworkTransactionIdSchema),
  },
  {
    title: 'Revolut-Pay-Card',
    description: 'Object containing details of a card used via Revolut Pay.',
  },
)

export const RevolutPayAccountSchema = t.Object(
  {
    id: t.Optional(SavedPaymentMethodIdSchema),
    type: PaymentMethodTypeSchema,
    commercial: t.Optional(PaymentMethodCommercialSchema),
    fingerprint: t.Optional(FingerprintSchema),
  },
  {
    title: 'Revolut-Pay-Account',
    description:
      'Revolut Pay account payment method details, including the saved payment method ID and fingerprint.',
  },
)

export const SepaDirectDebitDebtorIbanLastFourSchema = t.String({
  minLength: 4,
  maxLength: 4,
  title: 'Sepa-Direct-Debit-Debtor-Iban-Last-Four',
  description: "The last four digits of the debtor's IBAN.",
})

export const SepaDirectDebitDebtorNameSchema = t.String({
  title: 'Sepa-Direct-Debit-Debtor-Name',
  description: 'The full name of the debtor as provided in the mandate.',
})

export const SepaDirectDebitMandateReferenceSchema = t.String({
  title: 'Sepa-Direct-Debit-Mandate-Reference',
  description:
    'The unique mandate reference generated by Revolut. Include this in pre-debit notifications sent to your customers.',
})

export const SepaDirectDebitSchema = t.Object(
  {
    id: t.Optional(SavedPaymentMethodIdSchema),
    type: PaymentMethodTypeSchema,
    debtor_iban_last_four: t.Optional(SepaDirectDebitDebtorIbanLastFourSchema),
    debtor_name: t.Optional(SepaDirectDebitDebtorNameSchema),
    mandate_reference: t.Optional(SepaDirectDebitMandateReferenceSchema),
  },
  {
    title: 'Sepa-Direct-Debit',
    description:
      'Object containing details of a SEPA Direct Debit payment.\n\n:::info\nFor more information, see: [SEPA Direct Debit server-to-server integration](https://developer.revolut.com/docs/guides/merchant/accept-payments/payment-methods/sepa-direct-debit/server-to-server)\n:::',
  },
)

export const PaymentMethodV2Schema = t.Union(
  [
    ApplePaySchema,
    CardSchema,
    GooglePaySchema,
    RevolutPayCardSchema,
    RevolutPayAccountSchema,
    SepaDirectDebitSchema,
  ],
  {
    title: 'Payment-Method-v2',
    description: 'The details of the payment method used to make the payment.',
  },
)

export const AuthenticationChallengeTypeSchema = t.UnionEnum(['three_ds', 'three_ds_fingerprint'], {
  title: 'Authentication-Challenge-Type',
  description: 'Type of the authentication challenge the payment triggers.',
  default: undefined,
})

export const ThreeDsSchema = t.Object(
  {
    type: AuthenticationChallengeTypeSchema,
    acs_url: t.String({ format: 'uri', description: 'The URL of the authentication challenge.' }),
  },
  { title: 'Three-Ds', description: 'Information about the 3DS challenge.' },
)

export const ThreeDsFingerprintSchema = t.Object(
  {
    type: AuthenticationChallengeTypeSchema,
    fingerprint_url: t.String({
      format: 'uri',
      description: 'The URL of the fingerprint. (Used only internally by Revolut.)',
    }),
    fingerprint_data: t.String({
      description:
        'Data about the fingerprint used for authentication. (Used only internally\nby Revolut.)',
    }),
  },
  {
    title: 'Three-Ds-Fingerprint',
    description: 'Information about the 3DS fingerprint challenge.',
  },
)

export const AuthenticationChallengeSchema = t.Union([ThreeDsSchema, ThreeDsFingerprintSchema], {
  title: 'Authentication-Challenge',
  description:
    "Details about the authentication challenge that should be performed to complete the authentication process. For more information about Revolut's 3DS solution, see: [3D Secure overview](https://developer.revolut.com/docs/guides/merchant/reference/3d-secure).\n\nOnly returned if the payment's state is `authentication_challenge`.",
})

export const AddressV2Schema = t.Object(
  {
    street_line_1: t.Optional(
      t.String({ maxLength: 100, description: 'Street line 1 information.' }),
    ),
    street_line_2: t.Optional(
      t.String({ maxLength: 100, description: 'Street line 2 information.' }),
    ),
    region: t.Optional(
      t.String({ maxLength: 100, description: 'The region associated with the address.' }),
    ),
    city: t.Optional(
      t.String({ maxLength: 100, description: 'The city associated with the address.' }),
    ),
    country_code: t.String({
      maxLength: 2,
      description: 'The 2-letter country code of the country associated with the address.',
    }),
    postcode: t.String({
      maxLength: 100,
      description: 'The postcode associated with the address.',
    }),
  },
  { title: 'Address-v2', description: 'Object containing address details.' },
)

export const PaymentRiskLevelSchema = t.UnionEnum(['low', 'high'], {
  title: 'Payment-Risk-Level',
  description:
    'The risk level of the card.\n\nIf the risk level is `high`, the payment might be declined.',
  default: undefined,
})

export const FeeSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['fx', 'acquiring'], {
        description: 'The type of the order fee.',
        default: undefined,
      }),
    ),
    amount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The amount of the payment fee (minor currency unit). For example, enter `7034` for €70.34 in the field.',
      }),
    ),
    currency: t.Optional(
      t.String({
        description:
          'The currency of the payment fee. [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case.\n\n:::info\nFor more information about the supported currencies, see: [Help Center](https://help.revolut.com/business/help/merchant-accounts/payments/in-which-currencies-can-i-accept-payments/).\n:::',
      }),
    ),
  },
  {
    title: 'Fee',
    description: 'A fee applied to an order, including its type, amount, and currency.',
  },
)

export const FeesSchema = t.Array(FeeSchema, {
  title: 'Fees',
  description: 'The details of the order fee.',
})

export const PayerSchema = t.Object(
  { email: t.Optional(EmailSchema), phone: t.Optional(PhoneSchema) },
  {
    title: 'Payer',
    description:
      'The person who made the payment. This object is present when an email or phone number is provided during the payment flow.\n\nCapturing payer details lets you identify exactly who authorised the charge, reach the right person for receipts or refund queries, and support compliance or fraud-review workflows where the paying identity matters.',
  },
)

export const PaymentV2Schema = t.Object(
  {
    id: PaymentIdSchema,
    state: PaymentStateV2Schema,
    decline_reason: t.Optional(DeclineReasonV2Schema),
    bank_message: t.Optional(BankMessageSchema),
    created_at: PaymentCreatedSchema,
    updated_at: PaymentUpdatedSchema,
    token: t.Optional(PaymentTokenSchema),
    amount: PaymentAmountSchema,
    authorised_amount: t.Optional(PaymentAuthorisedAmountSchema),
    currency: t.Optional(CurrencySchema),
    settled_amount: t.Optional(PaymentSettledAmountSchema),
    settled_currency: t.Optional(PaymentSettledCurrencySchema),
    payment_method: t.Optional(PaymentMethodV2Schema),
    authentication_challenge: t.Optional(AuthenticationChallengeSchema),
    billing_address: t.Optional(AddressV2Schema),
    risk_level: t.Optional(PaymentRiskLevelSchema),
    fees: t.Optional(FeesSchema),
    payer: t.Optional(PayerSchema),
  },
  {
    title: 'Payment-v2',
    description:
      'Represents a payment for an order.\n\nFor pre-authorised payments, the `authorised_amount` field tracks the currently authorised amount, which may differ from `amount` during incremental authorisation processing.',
  },
)

export const IncrementReferenceSchema = t.String({
  maxLength: 255,
  example: 'CHG-67890',
  title: 'Increment-Reference',
  description:
    'External reference for this incremental authorisation.\n\n:::tip\nUse your internal charge or invoice ID. This reference is returned in webhooks for easy matching to your system.\n:::',
})

export const IncrementalAuthorisationSchema = t.Object(
  {
    new_amount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 600,
        description: 'The new total amount requested in this increment (in minor units).',
      }),
    ),
    old_amount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 500,
        description: 'The previously authorised amount before this increment (in minor units).',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['pending', 'processing', 'authorised', 'declined', 'failed'], {
        description:
          'The state of this incremental authorization attempt.\n\n| State | Description |\n|-------|-------------|\n| `pending` | Increment registered in system, not yet submitted to card network |\n| `processing` | Increment is being processed by card network |\n| `authorised` | Increment was successfully authorised |\n| `declined` | Increment was declined by card issuer |\n| `failed` | Increment failed due to technical error (not an issuer decline) |',
        default: undefined,
      }),
    ),
    reference: t.Optional(IncrementReferenceSchema),
    line_items: t.Optional(
      t.Array(LineItemSchema, {
        description:
          'Line items associated with this increment (if provided).\n\n:::note\nIf the increment is successful, these line items will override the existing order line items.\n:::',
      }),
    ),
    reason: t.Optional(
      t.String({
        example: 'insufficient_funds',
        description:
          'Reason why increment was declined or failed.\n\n:::note\nOnly present when `state` is `declined` or `failed`.\n:::',
      }),
    ),
  },
  {
    title: 'Incremental-Authorisation',
    description:
      'Represents a single incremental authorisation attempt on an order.\n\nThe `incremental_authorisations` array tracks all increment attempts (successful and failed) in chronological order.',
  },
)

export const IncrementalAuthorisationsSchema = t.Array(IncrementalAuthorisationSchema, {
  title: 'Incremental-Authorisations',
  description:
    'History of incremental authorisation attempts for this order.\n\nOnly present for orders with `authorisation_type: pre_authorisation`.\n\nContains all increment attempts in chronological order.',
})

export const CheckoutUrlSchema = t.String({
  format: 'uri',
  title: 'Checkout-Url',
  description: 'Link to a checkout page hosted by Revolut.',
})

export const OrderV4Schema = t.Object(
  {
    id: t.Optional(OrderIdSchema),
    token: t.Optional(OrderTokenSchema),
    type: t.Optional(OrderTypeV2Schema),
    state: t.Optional(OrderStateSchema),
    created_at: t.Optional(t.Date({ description: 'The date and time the order was created.' })),
    updated_at: t.Optional(
      t.Date({ description: 'The date and time the order was last updated.' }),
    ),
    description: t.Optional(OrderDescriptionSchema),
    capture_mode: t.Optional(CaptureModeV2Schema),
    authorisation_type: t.Optional(AuthorisationTypeSchema),
    cancel_authorised_after: t.Optional(CancelAuthorisedAfterSchema),
    amount: t.Optional(OrderAmountV2Schema),
    outstanding_amount: t.Optional(OutstandingAmountSchema),
    refunded_amount: t.Optional(RefundedAmountSchema),
    currency: t.Optional(CurrencySchema),
    settlement_currency: t.Optional(SettlementCurrencySchema),
    customer: t.Optional(CustomerV2Schema),
    payments: t.Optional(
      t.Array(PaymentV2Schema, {
        description:
          'The details of all the payments that have been made towards this order (successful or unsuccessful). If no payment attempts have been submitted towards this order, this array is omitted from the response.',
      }),
    ),
    incremental_authorisations: t.Optional(IncrementalAuthorisationsSchema),
    location_id: t.Optional(LocationIdSchema),
    metadata: t.Optional(MetadataSchema),
    industry_data: t.Optional(IndustryDataSchema),
    merchant_order_data: t.Optional(MerchantOrderDataSchema),
    upcoming_payment_data: t.Optional(UpcomingPaymentSchema),
    checkout_url: t.Optional(CheckoutUrlSchema),
    redirect_url: t.Optional(RedirectUrlSchema),
    shipping: t.Optional(ShippingSchema),
    enforce_challenge: t.Optional(EnforceChallengeV2Schema),
    line_items: t.Optional(LineItemsSchema),
    statement_descriptor_suffix: t.Optional(StatementDescriptorSuffixSchema),
    related_order_id: t.Optional(RelatedOrderIdSchema),
    subscription_data: t.Optional(SubscriptionDataSchema),
  },
  {
    title: 'Order-v4',
    description:
      'An order object with its current state, amount, and payment details. Use its unique `id` to retrieve, capture, cancel, or refund the order.',
  },
)

export const OrderUpdateV4Schema = t.Object(
  {
    amount: t.Optional(OrderAmountV2Schema),
    currency: t.Optional(CurrencySchema),
    settlement_currency: t.Optional(SettlementCurrencySchema),
    description: t.Optional(OrderDescriptionSchema),
    customer: t.Optional(CustomerV2Schema),
    shipping: t.Optional(ShippingSchema),
    enforce_challenge: t.Optional(EnforceChallengeV2Schema),
    line_items: t.Optional(LineItemsSchema),
    capture_mode: t.Optional(CaptureModeV2Schema),
    cancel_authorised_after: t.Optional(CancelAuthorisedAfterSchema),
    metadata: t.Optional(MetadataSchema),
    industry_data: t.Optional(IndustryDataSchema),
    merchant_order_data: t.Optional(MerchantOrderDataSchema),
    upcoming_payment_data: t.Optional(UpcomingPaymentSchema),
    redirect_url: t.Optional(RedirectUrlSchema),
    statement_descriptor_suffix: t.Optional(StatementDescriptorSuffixSchema),
  },
  {
    title: 'Order-Update-v4',
    description: 'Object schema containing information about order update request.',
  },
)

export const IncrementAmountSchema = t.Integer({
  format: 'int64',
  minimum: 1,
  maximum: 9007199254740991,
  example: 600,
  title: 'Increment-Amount',
  description:
    'The new total amount to be authorised (in minor units, e.g., cents).\n\nThis should be the **full new amount**, not the increment value.\nFor example, if the current authorised amount is `500` and you want to add 100, pass `600`.\n\n:::warning\n- Must be greater than or equal to the current authorised amount (incrementing with same amount allowed to extend capture deadline for Mastercard)\n- The sum of all increment amounts cannot exceed 5x the initial authorised amount (e.g., initial amount £100 allows up to £500 in total increments)\n:::',
})

export const IncrementalAuthorisationRequestSchema = t.Object(
  {
    amount: IncrementAmountSchema,
    reference: t.Optional(IncrementReferenceSchema),
    line_items: t.Optional(LineItemsSchema),
  },
  {
    title: 'Incremental-Authorisation-Request',
    description:
      'Request body for incrementing an existing payment authorisation with additional amount, reference, or line items.',
  },
)

export const OrderCaptureAmountSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  title: 'Order-Capture-Amount',
  description:
    'Specify an amount to capture, in minor currency units. The amount must not exceed the authorised amount.\n\nAn order can only be captured once. Partial capture is supported by sending an amount lower than the authorised amount. The uncaptured amount will be voided.\n\nIf you resend a capture request for an order that is already captured, no additional capture is performed. Resending with the same amount returns the current order state, while resending with a different amount returns an error.\n\nIf not provided, it defaults to the authorised amount (full capture will be executed).',
})

export const OrderCaptureV2Schema = t.Object(
  { amount: t.Optional(OrderCaptureAmountSchema), line_items: t.Optional(LineItemsSchema) },
  {
    title: 'Order-Capture-v2',
    description:
      'Order capture request parameters.\n\nYou can optionally provide line items when capturing an order. This is useful when you need to adjust the final order details at capture time (for example, when doing partial captures with specific items, or when the final delivered items differ from the initial authorisation).\n\n:::warning\nIf you provide `line_items` when capturing, they will **overwrite** the original line items that were provided during order creation or update. Make sure to include all the items you want to be associated with the captured order.\n:::',
  },
)

export const RefundAmountSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  example: 100,
  title: 'Refund-Amount',
  description:
    'The amount to be refunded, specified in the smallest currency unit (e.g., cents for USD, pence for GBP).',
})

export const RefundCurrencySchema = t.String({
  minLength: 3,
  maxLength: 3,
  title: 'Refund-Currency',
  description:
    '[ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case.\n\n**Must match the `currency` of the original order to be refunded.**\n\n:::info\nFor more information about the supported currencies, see: [Help Center](https://help.revolut.com/business/help/merchant-accounts/payments/in-which-currencies-can-i-accept-payments/).\n:::',
})

export const OrderRefundV2Schema = t.Object(
  {
    amount: RefundAmountSchema,
    currency: RefundCurrencySchema,
    merchant_order_data: t.Optional(
      t.Object(
        { reference: t.Optional(MerchantOrderExternalReferenceSchema) },
        {
          description:
            "Object for providing additional information stored in the merchant's order management system.",
        },
      ),
    ),
    metadata: t.Optional(MetadataSchema),
    description: t.Optional(
      t.String({
        example: 'Refund for returned item.',
        description:
          'An optional, user-facing description for the refund. This may be displayed to the customer.',
      }),
    ),
  },
  { title: 'Order-Refund-v2', description: 'The request body for creating a refund order.' },
)

export const RevolutPayAccountLegacySchema = t.Object(
  {
    type: t.UnionEnum(['card', 'revolut_pay'], {
      description: 'The type of payment method used to pay for the order.',
      default: undefined,
    }),
    subtype: t.UnionEnum(['revolut_account', 'card'], {
      description:
        'Indicates whether the customer used their card or Revolut account via Revolut Pay.',
      default: undefined,
    }),
    id: t.Optional(SavedPaymentMethodIdSchema),
  },
  {
    title: 'Revolut-Pay-Account-Legacy',
    description:
      'Revolut Pay account payment method details, used when the customer paid via their Revolut account.',
  },
)

export const RevolutPayCardLegacySchema = t.Object(
  {
    type: t.UnionEnum(['card', 'revolut_pay'], {
      description: 'The type of payment method used to pay for the order.',
      default: undefined,
    }),
    subtype: t.UnionEnum(['revolut_account', 'card'], {
      description:
        'Indicates whether the customer used their card or Revolut account via Revolut Pay.',
      default: undefined,
    }),
    id: t.Optional(SavedPaymentMethodIdSchema),
    brand: t.Optional(t.String({ description: 'The type of the card.' })),
    last_four: t.Optional(t.String({ description: 'The last four digits of the card number.' })),
  },
  {
    title: 'Revolut-Pay-Card-Legacy',
    description:
      'Revolut Pay card payment method details, used when the customer paid via a card through Revolut Pay.',
  },
)

export const RevolutPaySchema = t.Union(
  [RevolutPayAccountLegacySchema, RevolutPayCardLegacySchema],
  {
    title: 'Revolut-Pay',
    description:
      'Revolut Pay payment method details, discriminated by subtype into account or card variants.',
  },
)

export const CardForPaymentDetailsSchema = t.Object(
  {
    type: t.UnionEnum(['card', 'revolut_pay'], {
      description: 'The type of payment method used to pay for the order.',
      default: undefined,
    }),
    brand: t.Optional(t.String({ description: 'The type of the card.' })),
    last_four: t.Optional(t.String({ description: 'The last four digits of the card number.' })),
    id: t.Optional(SavedPaymentMethodIdSchema),
  },
  {
    title: 'Card-For-Payment-Details',
    description: 'Card payment method details returned in the payment retrieval response.',
  },
)

export const PaymentRetrievalSchema = t.Object(
  {
    id: PaymentIdSchema,
    order_id: OrderIdSchema,
    payment_method: t.Union(
      [RevolutPaySchema, CardForPaymentDetailsSchema, SepaDirectDebitSchema],
      { description: 'The payment method used to pay for the order.' },
    ),
    token: t.Optional(PaymentTokenSchema),
    amount: t.Optional(PaymentAmountSchema),
    currency: t.Optional(CurrencySchema),
    state: t.Optional(PaymentStateV2Schema),
    decline_reason: t.Optional(DeclineReasonV2Schema),
    authentication_challenge: t.Optional(AuthenticationChallengeSchema),
  },
  {
    title: 'Payment-Retrieval',
    description:
      'A payment object retrieved from the API, including its method, amount, state, and optional authentication challenge.',
  },
)

export const BrowserEnvironmentSchema = t.Object(
  {
    type: t.Literal('browser', {
      example: 'browser',
      description: 'Type of environment where the payment was made.',
    }),
    time_zone_utc_offset: t.Integer({
      maximum: 9007199254740991,
      example: 180,
      description: 'Defines the offset to UTC in minutes.',
    }),
    color_depth: t.Integer({
      maximum: 9007199254740991,
      example: 32,
      description: "The browser's available colour depth.",
    }),
    screen_width: t.Integer({
      maximum: 9007199254740991,
      example: 1920,
      description: "The browser's screen width in pixels.",
    }),
    screen_height: t.Integer({
      maximum: 9007199254740991,
      example: 1080,
      description: "The browser's screen height in pixels.",
    }),
    java_enabled: t.Boolean({
      example: false,
      description: 'Indicates if the browser has Java enabled.',
    }),
    challenge_window_width: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 640,
        description:
          'Defines the width of the pop-up window where the authentication challenge appears.',
      }),
    ),
    browser_url: t.Optional(
      t.String({
        format: 'uri',
        example: 'https://business.revolut.com',
        description: 'The URL of the page where the payment was initiated.',
      }),
    ),
  },
  { title: 'Browser-Environment', description: 'Browser environment' },
)

export const EnvironmentSchema = BrowserEnvironmentSchema

export const SavedPaymentMethodSchema = t.Object(
  {
    saved_payment_method: t.Object(
      {
        type: t.UnionEnum(['card', 'revolut_pay'], {
          example: 'card',
          description: 'Type of saved payment method.',
          default: undefined,
        }),
        id: t.String({ description: 'Saved payment method ID.' }),
        initiator: t.UnionEnum(['customer', 'merchant'], {
          example: 'customer',
          description: 'Indicates who is allowed to initiate the payment. ',
          default: undefined,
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
    title: 'Saved-Payment-Method',
    description:
      'A saved payment method used to pay for an order, including type, ID, initiator, and environment.',
  },
)

export const NextPageTokenSchema = t.String({
  format: 'uuid',
  title: 'Next-Page-Token',
  description:
    'Token for retrieving the next page of results. Use this token as the value of the `page_token` query parameter in your next request to retrieve the next page.\n\nIf not present, there are no more results to retrieve.',
})

export const CustomerSimplifiedSchema = t.Object(
  {
    id: CustomerIdSchema,
    full_name: t.Optional(FullNameSchema),
    email: EmailSchema,
    phone: t.Optional(PhoneSchema),
    created_at: t.Date({ description: 'The date and time the customer was created.' }),
    updated_at: t.Date({ description: 'The date and time the customer was last updated.' }),
  },
  { title: 'Customer-Simplified', description: 'A customer object.' },
)

export const CustomersSchema = t.Object(
  {
    next_page_token: t.Optional(NextPageTokenSchema),
    customers: t.Array(CustomerSimplifiedSchema, { description: 'List of customers.' }),
  },
  { title: 'Customers', description: 'A paginated list of customers.' },
)

export const CustomerCreationV2Schema = t.Object(
  {
    full_name: t.Optional(FullNameSchema),
    email: EmailSchema,
    phone: t.Optional(PhoneSchema),
    date_of_birth: t.Optional(DateOfBirthSchema),
  },
  { title: 'Customer-Creation-v2', description: 'The request body for creating a customer.' },
)

export const CustomerCreatedSchema = t.Object(
  {
    id: CustomerIdSchema,
    full_name: t.Optional(FullNameSchema),
    email: EmailSchema,
    phone: t.Optional(PhoneSchema),
    created_at: t.Date({ description: 'The date and time the customer was created.' }),
    updated_at: t.Date({ description: 'The date and time the customer was last updated.' }),
  },
  { title: 'Customer-Created', description: 'A customer object.' },
)

export const PaymentMethodIdSchema = t.String({
  format: 'uuid',
  title: 'Payment-Method-Id',
  description: 'Unique identifier for the payment method.',
})

export const PaymentMethodTypeV2Schema = t.UnionEnum(['card', 'revolut_pay', 'sepa_direct_debit'], {
  title: 'Payment-Method-Type-v2',
  description: 'The type of the payment method.',
  default: undefined,
})

export const SavedForSchema = t.UnionEnum(['customer', 'merchant'], {
  title: 'Saved-For',
  description:
    'Indicates in which case this saved payment method can be used for payments.\n\n| Value | Description |\n| ----- | ----------- |\n| `customer` | This payment method can be used only when the customer is on the checkout page. |\n| `merchant` | This payment method can be used without the customer being on the checkout page, and the merchant can initiate transactions, for example, to take payments for recurring transactions. |',
  default: undefined,
})

export const PaymentMethodCreatedAtSchema = t.Date({
  title: 'Payment-Method-Created-At',
  description: 'The date and time the payment method was added.',
})

export const CardBinSchema = t.String({
  title: 'Card-Bin',
  description:
    'The BIN (Bank Identification Number) of the payment card, typically the first 6-8 digits.',
})

export const CardLastFourSchema = t.String({
  minLength: 4,
  maxLength: 4,
  title: 'Card-Last-Four',
  description: 'The last four digits of the payment card number.',
})

export const CardExpiryMonthSchema = t.Integer({
  maximum: 9007199254740991,
  title: 'Card-Expiry-Month',
  description: 'The expiry month of the payment card.',
})

export const CardExpiryYearSchema = t.Integer({
  maximum: 9007199254740991,
  title: 'Card-Expiry-Year',
  description: 'The expiry year of the payment card.',
})

export const CardholderNameSchema = t.String({
  title: 'Cardholder-Name',
  description: 'The name of the cardholder as it appears on the card.',
})

export const CardBrandV2Schema = t.UnionEnum(['visa', 'mastercard', 'american_express'], {
  title: 'Card-Brand-v2',
  description: 'The brand of the payment card.',
  default: undefined,
})

export const CardFundingV2Schema = t.UnionEnum(['debit', 'credit', 'prepaid'], {
  title: 'Card-Funding-v2',
  description: 'The funding type of the payment card.',
  default: undefined,
})

export const CardIssuerSchema = t.String({
  title: 'Card-Issuer',
  description: 'The name of the card-issuing bank or institution.',
})

export const CardIssuerCountrySchema = t.String({
  minLength: 2,
  maxLength: 2,
  title: 'Card-Issuer-Country',
  description:
    'The ISO 3166-1 alpha-2 country code of the country where the payment card was issued.',
})

export const BillingAddressSchema = t.Object(
  {
    street_line_1: t.Optional(t.String({ maxLength: 100, description: 'Primary address line.' })),
    street_line_2: t.Optional(
      t.String({
        maxLength: 100,
        description: 'Secondary address line, such as floor and apartment number.',
      }),
    ),
    region: t.Optional(
      t.String({ maxLength: 100, description: 'State or province of the address.' }),
    ),
    city: t.Optional(t.String({ maxLength: 100, description: 'City of the address.' })),
    country_code: t.String({
      pattern: '^[A-Z]{2}$',
      minLength: 2,
      maxLength: 2,
      description: 'ISO 2-letter country code.',
    }),
    postcode: t.String({ maxLength: 100, description: 'Postal code of the address.' }),
  },
  {
    title: 'Billing-Address',
    description: 'The billing address associated with the payment method.',
  },
)

export const CardV2Schema = t.Object(
  {
    id: PaymentMethodIdSchema,
    type: PaymentMethodTypeV2Schema,
    saved_for: t.Optional(SavedForSchema),
    created_at: PaymentMethodCreatedAtSchema,
    bin: t.Optional(CardBinSchema),
    last_four: t.Optional(CardLastFourSchema),
    expiry_month: t.Optional(CardExpiryMonthSchema),
    expiry_year: t.Optional(CardExpiryYearSchema),
    cardholder_name: t.Optional(CardholderNameSchema),
    brand: t.Optional(CardBrandV2Schema),
    funding: t.Optional(CardFundingV2Schema),
    issuer: t.Optional(CardIssuerSchema),
    issuer_country: t.Optional(CardIssuerCountrySchema),
    billing_address: t.Optional(BillingAddressSchema),
    terminal_hardware_id: t.Optional(TerminalHardwareIdSchema),
  },
  {
    title: 'Card-v2',
    description:
      'A saved card payment method.\n\n:::note\nThe `checks` object (3DS, CVV, address verification) is not included as it is specific to the transactional payment context.\n:::',
  },
)

export const RevolutPayV2Schema = t.Object(
  {
    id: PaymentMethodIdSchema,
    type: PaymentMethodTypeV2Schema,
    saved_for: t.Optional(SavedForSchema),
    created_at: PaymentMethodCreatedAtSchema,
  },
  {
    title: 'Revolut-Pay-v2',
    description:
      'A saved Revolut Pay payment method on a customer profile.\n\nBoth Revolut Pay card-backed and account-to-account (A2A) variants are\nrepresented by this single type at the saved payment method level.\nNo underlying card details are exposed here; use the order-level\n`payments[].payment_method` object (types `revolut_pay_card` /\n`revolut_pay_account`) for per-transaction details.',
  },
)

export const SepaDirectDebitV2Schema = t.Object(
  {
    id: PaymentMethodIdSchema,
    type: PaymentMethodTypeV2Schema,
    saved_for: t.Optional(SavedForSchema),
    debtor_iban_last_four: t.Optional(SepaDirectDebitDebtorIbanLastFourSchema),
    debtor_name: t.Optional(SepaDirectDebitDebtorNameSchema),
    mandate_reference: t.Optional(SepaDirectDebitMandateReferenceSchema),
    billing_address: t.Optional(BillingAddressSchema),
    created_at: PaymentMethodCreatedAtSchema,
  },
  {
    title: 'Sepa-Direct-Debit-v2',
    description:
      'A saved SEPA Direct Debit payment method on a customer profile.\n\n:::info\nFor more information, see: [SEPA Direct Debit server-to-server integration](https://developer.revolut.com/docs/guides/merchant/accept-payments/payment-methods/sepa-direct-debit/server-to-server)\n:::',
  },
)

export const PaymentMethodV4Schema = t.Union(
  [CardV2Schema, RevolutPayV2Schema, SepaDirectDebitV2Schema],
  {
    title: 'Payment-Method-v4',
    description:
      'A saved payment method on a customer profile.\n\nUse the `type` field to determine the specific payment method variant.\n\n:::note\nThis schema represents a stored credential available for future charges and supports three types: `card`, `revolut_pay`, and `sepa_direct_debit`.\n\nIt differs from the `payment_method` object on a Payment, which is a transactional snapshot of how a specific charge was executed and includes additional detail such as wallet wrappers (`apple_pay`, `google_pay`) and Revolut Pay funding source (`revolut_pay_card` vs `revolut_pay_account`).\n:::',
  },
)

export const CustomerV3Schema = t.Object(
  {
    id: CustomerIdSchema,
    full_name: t.Optional(FullNameSchema),
    email: EmailSchema,
    phone: t.Optional(PhoneSchema),
    created_at: t.Date({ description: 'The date and time the customer was created.' }),
    updated_at: t.Date({ description: 'The date and time the customer was last updated.' }),
    payment_methods: t.Array(PaymentMethodV4Schema, {
      description:
        'Saved payment methods associated with this customer. Each entry represents a\npayment method authorised for future charges. Two types are supported: `card`\n(with full card details) and `revolut_pay` (covers both card-backed and\naccount-to-account Revolut Pay variants). Use the `type` field on each item\nto identify the variant.',
    }),
  },
  { title: 'Customer-v3', description: 'A customer object.' },
)

export const CustomerUpdateV2Schema = t.Object(
  {
    full_name: t.Optional(FullNameSchema),
    email: t.Optional(EmailSchema),
    phone: t.Optional(PhoneSchema),
    date_of_birth: t.Optional(DateOfBirthSchema),
  },
  {
    title: 'Customer-Update-v2',
    description:
      'The request body for updating a customer.\n\nAll fields are optional. Only the fields provided in the request will be updated.\n\n:::note\n`business_name` is not supported in this version of the API.\n:::',
  },
)

export const CustomerPaymentMethodsV2Schema = t.Object(
  {
    payment_methods: t.Array(PaymentMethodV4Schema, {
      description:
        'Saved payment methods associated with this customer. Each entry represents a\npayment method authorised for future charges. Two types are supported: `card`\n(with full card details) and `revolut_pay` (covers both card-backed and\naccount-to-account Revolut Pay variants). Use the `type` field on each item\nto identify the variant.',
    }),
  },
  {
    title: 'Customer-Payment-Methods-v2',
    description: 'A list of saved payment methods associated with a customer.',
  },
)

export const PaymentMethodUpdateSchema = t.Object(
  {
    saved_for: t.Optional(
      t.Literal('customer', {
        description:
          'Update the value of `saved_for` from `merchant` to `customer`.\n\nOnce updated, this payment method can no longer be used for merchant-initiated transactions (MIT). It can only be used when the customer is present on the checkout page.\n\n| Value | Description |\n| ----- | ----------- |\n| `customer` | Restrict this payment method to customer-initiated transactions only. |',
      }),
    ),
  },
  { title: 'Payment-Method-Update', description: 'Fields to update on a saved payment method.' },
)

export const DisputePaymentIdSchema = t.String({
  format: 'uuid',
  title: 'Dispute-Payment-Id',
  description: 'The ID of the original payment that was disputed.',
})

export const DisputePaymentOrderIdSchema = t.String({
  format: 'uuid',
  title: 'Dispute-Payment-Order-Id',
  description: 'The ID of the order linked to the original disputed payment.',
})

export const DisputePaymentCreatedAtSchema = t.Date({
  title: 'Dispute-Payment-Created-At',
  description:
    '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time when the original disputed payment was created.',
})

export const DisputePaymentArnSchema = t.String({
  title: 'Dispute-Payment-Arn',
  description:
    'Acquirer Reference Number (ARN) of the original payment.\n\n:::note\nOnly returned for payments made by a card.\n:::',
})

export const DisputePaymentAmountSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  title: 'Dispute-Payment-Amount',
  description:
    'Amount of the original payment expressed in minor currency units, according to the [ISO 4217 standard](https://en.wikipedia.org/wiki/ISO_4217). For example, `7034` in `EUR` corresponds to €70.34.\n\n:::info\nConversion between major and minor units varies by currency. For instance, `100` minor units equal £1.00 in `GBP`, whereas in `ISK` they represent 100 units. For more details, see the [ISO 4217 standard](https://en.wikipedia.org/wiki/ISO_4217).\n:::',
})

export const DisputePaymentMethodTypeSchema = t.UnionEnum(
  [
    'apple_pay',
    'apple_tap_to_pay',
    'card',
    'google_pay',
    'revolut_pay_account',
    'revolut_pay_card',
    'sepa_direct_debit',
  ],
  {
    title: 'Dispute-Payment-Method-Type',
    description:
      'Type of the payment method used for the original payment.\n\nAvailable values:\n\n| Payment method `type` | Description |\n| --------------------- | ----------- |\n| `apple_pay` | The customer paid the order using Apple Pay. |\n| `apple_tap_to_pay` | The customer paid the order using Apple Tap to Pay. |\n| `card` | The customer paid the order using their credit or debit card. |\n| `google_pay` | The customer paid the order using Google Pay. |\n| `revolut_pay_card` | The customer paid the order via Revolut Pay using their credit or debit card. |\n| `revolut_pay_account` | The customer paid the order via Revolut Pay using their Revolut account. |\n| `sepa_direct_debit` | The customer paid the order via SEPA Direct Debit. |',
    default: undefined,
  },
)

export const DisputePaymentMethodApplePaySchema = t.Object(
  {
    type: DisputePaymentMethodTypeSchema,
    card_brand: t.Optional(CardBrandV2Schema),
    card_last_four: t.Optional(CardLastFourSchema),
  },
  {
    title: 'Dispute-Payment-Method-Apple-Pay',
    description: 'Object containing details of a card used via Apple Pay.',
  },
)

export const DisputePaymentMethodAppleTapToPaySchema = t.Object(
  { type: DisputePaymentMethodTypeSchema },
  {
    title: 'Dispute-Payment-Method-Apple-Tap-To-Pay',
    description: 'Object containing details of a payment made via Apple Tap to Pay.',
  },
)

export const DisputePaymentMethodCardSchema = t.Object(
  {
    type: DisputePaymentMethodTypeSchema,
    card_brand: t.Optional(CardBrandV2Schema),
    card_last_four: t.Optional(CardLastFourSchema),
  },
  {
    title: 'Dispute-Payment-Method-Card',
    description: 'Object containing details of the card used for the payment.',
  },
)

export const DisputePaymentMethodGooglePaySchema = t.Object(
  {
    type: DisputePaymentMethodTypeSchema,
    card_brand: t.Optional(CardBrandV2Schema),
    card_last_four: t.Optional(CardLastFourSchema),
  },
  {
    title: 'Dispute-Payment-Method-Google-Pay',
    description: 'Object containing details of a card used via Google Pay.',
  },
)

export const DisputePaymentMethodRevolutPayAccountSchema = t.Object(
  { type: DisputePaymentMethodTypeSchema },
  {
    title: 'Dispute-Payment-Method-Revolut-Pay-Account',
    description: 'Object containing details of a payment made via Revolut Pay account.',
  },
)

export const DisputePaymentMethodRevolutPayCardSchema = t.Object(
  {
    type: DisputePaymentMethodTypeSchema,
    card_brand: t.Optional(CardBrandV2Schema),
    card_last_four: t.Optional(CardLastFourSchema),
  },
  {
    title: 'Dispute-Payment-Method-Revolut-Pay-Card',
    description: 'Object containing details of a card used via Revolut Pay.',
  },
)

export const DisputePaymentMethodSepaDirectDebitSchema = t.Object(
  {
    type: DisputePaymentMethodTypeSchema,
    debtor_iban_last_four: t.Optional(SepaDirectDebitDebtorIbanLastFourSchema),
    debtor_name: t.Optional(SepaDirectDebitDebtorNameSchema),
    mandate_reference: t.Optional(SepaDirectDebitMandateReferenceSchema),
  },
  {
    title: 'Dispute-Payment-Method-Sepa-Direct-Debit',
    description: 'Object containing details of a SEPA Direct Debit payment.',
  },
)

export const DisputePaymentMethodSchema = t.Union(
  [
    DisputePaymentMethodApplePaySchema,
    DisputePaymentMethodAppleTapToPaySchema,
    DisputePaymentMethodCardSchema,
    DisputePaymentMethodGooglePaySchema,
    DisputePaymentMethodRevolutPayAccountSchema,
    DisputePaymentMethodRevolutPayCardSchema,
    DisputePaymentMethodSepaDirectDebitSchema,
  ],
  {
    title: 'Dispute-Payment-Method',
    description:
      'Payment method used for the original payment.\n\nUse the `type` field to determine the specific payment method variant.',
  },
)

export const DisputePaymentSchema = t.Object(
  {
    id: t.Optional(DisputePaymentIdSchema),
    order_id: t.Optional(DisputePaymentOrderIdSchema),
    created_at: t.Optional(DisputePaymentCreatedAtSchema),
    arn: t.Optional(DisputePaymentArnSchema),
    amount: t.Optional(DisputePaymentAmountSchema),
    currency: t.Optional(CurrencySchema),
    payment_method: t.Optional(DisputePaymentMethodSchema),
  },
  {
    title: 'Dispute-Payment',
    description:
      'Object containing the details of the original payment associated with the dispute.',
  },
)

export const DisputeSchema = t.Object(
  {
    id: t.Optional(t.String({ format: 'uuid', description: 'Unique identifier of the dispute.' })),
    state: t.Optional(
      t.UnionEnum(['needs_response', 'under_review', 'won', 'lost'], {
        description:
          'Represents the state of the dispute.\n\nIt indicates either the final outcome of the dispute or if further action is required.\n\n| Parameter value | Description |\n| --------------- | ----------- |\n| `needs_response` | Indicates that the dispute requires a response or action from the merchant. |\n| `under_review` | Indicates that the dispute is currently under review, and the outcome is pending. |\n| `won` | Indicates that the dispute has been resolved in favor of the merchant. |\n| `lost` | Indicates that the dispute has been resolved against the merchant. |',
        default: undefined,
      }),
    ),
    substate: t.Optional(
      t.UnionEnum(
        [
          'arbitration',
          'lost_accepted',
          'lost_arbitration',
          'lost_expired',
          'lost_pre_arbitration',
          'lost_representment',
          'new',
          'pre_arbitration',
          'representment',
          'won_arbitration',
          'won_pre_arbitration',
          'won_representment',
          'won_reversal',
        ],
        {
          description:
            'Provides additional granularity about the dispute state.\n\nIt details the progression of the dispute process, showing the current stage or phase.\n\n| Parameter value | Description |\n| --------------- | ----------- |\n| `new` | The dispute has been recently created and is in the initial phase, awaiting further processing. |\n| `lost_expired` | The dispute has been lost due to expiration, likely because the merchant did not respond within the required timeframe. |\n| `pre_arbitration` | The dispute is in the pre-arbitration phase, where preliminary evidence is being gathered before a formal arbitration process. |\n| `won_pre_arbitration`| The merchant secured a win during the pre-arbitration phase based on the evidence provided. |\n| `lost_pre_arbitration` | The dispute was lost during the pre-arbitration phase, indicating that the preliminary review did not favor the merchant. |\n| `lost_accepted` | The loss has been accepted as final, implying that no further contestation is likely or needed. |\n| `arbitration` | The dispute has escalated to the arbitration stage, where a neutral third party is reviewing the evidence. |\n| `won_arbitration` | The merchant won the dispute during the arbitration process. |\n| `lost_arbitration` | The merchant lost the dispute during the arbitration process. |',
          default: undefined,
        },
      ),
    ),
    created_at: t.Optional(
      t.Date({
        description:
          '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time when the dispute was created.',
      }),
    ),
    updated_at: t.Optional(
      t.Date({
        description:
          '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time when the dispute was last updated.',
      }),
    ),
    response_due_date: t.Optional(
      t.Date({
        description:
          '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date and time until when the merchant needs to respond to the dispute.\n\nThe response time by default is 15 days after the dispute is created. If no response is provided by this date, the dispute transitions to:\n  - `state: lost`\n  - `substate: lost_expired` ',
      }),
    ),
    reason_code: t.Optional(
      t.String({
        description:
          'Dispute reason code from the payment scheme, following standard formats defined by individual providers.\n\n:::info\nFor complete, official lists of dispute codes, see:  \n- **Visa**: [Visa Core Rules and Visa Product and Service Rules](https://corporate.visa.com/content/dam/VCOM/download/about-visa/visa-rules-public.pdf) \n- **Mastercard**: [Chargeback Guide - Merchant Edition](https://www.mastercard.com/content/dam/public/mastercardcom/na/global-site/documents/chargeback-guide.pdf)\n- **American Express**: [Chargeback Codes](https://www.americanexpress.com/content/dam/amex/au/en/merchant/static/chargebackcodeguide.pdf)\n:::',
      }),
    ),
    reason_description: t.Optional(
      t.String({
        description: 'Provides a human-readable explanation for the dispute reason codes.',
      }),
    ),
    amount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Disputed amount expressed in minor currency units, according to the [ISO 4217 standard](https://en.wikipedia.org/wiki/ISO_4217). For example, `7034` in `EUR` corresponds to €70.34.\n\n:::info\nConversion between major and minor units varies by currency. For instance, `100` minor units equal £1.00 in `GBP`, whereas in `ISK` they represent 100 units. For more details, see the [ISO 4217 standard](https://en.wikipedia.org/wiki/ISO_4217).\n:::',
      }),
    ),
    currency: t.Optional(CurrencySchema),
    payment: t.Optional(DisputePaymentSchema),
  },
  {
    title: 'Dispute',
    description:
      'A dispute raised against a payment, including its state, reason, amount, and associated payment details.',
  },
)

export const DisputesSchema = t.Array(DisputeSchema, {
  title: 'Disputes',
  description: 'An array containing a list of disputes.',
})

export const DisputeEvidenceCreationSchema = t.Object(
  {
    file: t.File({
      description:
        'The single evidence file to upload, sent as a multipart form part named `file`.\n\nThe part must include a `Content-Type` header specifying the media type of the file. Allowed types: `application/pdf`, `image/png`, `image/jpeg`.\n\nMaximum file size: `10MB`.',
    }),
  },
  {
    title: 'Dispute-Evidence-Creation',
    description: 'Request body for uploading a single piece of dispute evidence.',
  },
)

export const DisputeEvidenceSchema = t.Object(
  {
    id: t.String({
      format: 'uuid',
      example: 'ad2ca3d0-67e9-4cea-b455-e39dd319113d',
      description: 'The ID of the uploaded evidence.',
    }),
  },
  { title: 'Dispute-Evidence', description: 'The ID of an uploaded piece of dispute evidence.' },
)

export const DisputeChallengeReasonSchema = t.UnionEnum(
  ['product_already_delivered', 'refund_already_issued', 'disagree_with_customers_claim'],
  {
    example: 'refund_already_issued',
    title: 'Dispute-Challenge-Reason',
    description: 'The reason for challenging the dispute.',
    default: undefined,
  },
)

export const DisputeChallengeCommentSchema = t.String({
  maxLength: 250,
  example: 'Refund PDF attached as evidence.',
  title: 'Dispute-Challenge-Comment',
  description: 'Additional explanation or comment for the challenge, if needed.',
})

export const DisputeChallengeEvidencesSchema = t.Array(
  t.String({ format: 'uuid', description: 'ID of a previously uploaded evidence file.' }),
  {
    minItems: 1,
    maxItems: 10,
    uniqueItems: true,
    example: ['121ac27c-b00a-44d0-9120-efeeec7c912d', '0010e98d-0653-4dbe-8a4f-70cd5e9491f2'],
    title: 'Dispute-Challenge-Evidences',
    description:
      'A list of IDs of previously uploaded evidence files to associate with this challenge.\n\n:::warning\nEach evidence ID can only be used for **a single challenge**. This means, that evidences already assigned to a challenge **cannot be reused** for other challenges.\n:::',
  },
)

export const DisputeChallengeSchema = t.Object(
  {
    reason: DisputeChallengeReasonSchema,
    comment: t.Optional(DisputeChallengeCommentSchema),
    evidences: DisputeChallengeEvidencesSchema,
  },
  {
    title: 'Dispute-Challenge',
    description:
      'A dispute challenge response submitted by the merchant, including reason, comment, and supporting evidence.',
  },
)

export const PaymentRetrievalV2Schema = t.Object(
  {
    order_id: t.Optional(
      t.String({ format: 'uuid', description: 'The ID of the associated order.' }),
    ),
    id: PaymentIdSchema,
    state: PaymentStateV2Schema,
    decline_reason: t.Optional(DeclineReasonV2Schema),
    bank_message: t.Optional(BankMessageSchema),
    created_at: PaymentCreatedSchema,
    updated_at: PaymentUpdatedSchema,
    token: t.Optional(PaymentTokenSchema),
    amount: PaymentAmountSchema,
    authorised_amount: t.Optional(PaymentAuthorisedAmountSchema),
    currency: t.Optional(CurrencySchema),
    settled_amount: t.Optional(PaymentSettledAmountSchema),
    settled_currency: t.Optional(PaymentSettledCurrencySchema),
    payment_method: t.Optional(PaymentMethodV2Schema),
    authentication_challenge: t.Optional(AuthenticationChallengeSchema),
    billing_address: t.Optional(AddressV2Schema),
    risk_level: t.Optional(PaymentRiskLevelSchema),
    fees: t.Optional(FeesSchema),
    payer: t.Optional(PayerSchema),
  },
  {
    title: 'Payment-Retrieval-v2',
    description:
      'Represents a payment for an order.\n\nFor pre-authorised payments, the `authorised_amount` field tracks the currently authorised amount, which may differ from `amount` during incremental authorisation processing.',
  },
)

export const SubscriptionPlanIdSchema = t.String({
  format: 'uuid',
  title: 'Subscription-Plan-Id',
  description: 'Unique identifier for the subscription plan.',
})

export const SubscriptionPlanNameSchema = t.String({
  minLength: 1,
  maxLength: 1024,
  title: 'Subscription-Plan-Name',
  description: 'The name of the subscription plan.',
})

export const SubscriptionPlanTrialDurationSchema = t.String({
  format: 'duration',
  pattern: '^P[0-9]+D$',
  example: 'P14D',
  title: 'Subscription-Plan-Trial-Duration',
  description:
    'The default trial period duration for this subscription plan in [ISO 8601 duration format](https://en.wikipedia.org/wiki/ISO_8601#Durations) (e.g., "P14D" for 14 days).\n\nThis value serves as the default trial duration for all subscriptions created from this plan. Individual subscriptions can override this value at creation time.\n\n:::note\nOnly days (`D`) are allowed. Time components such as hours, minutes, or seconds are not permitted.\n:::',
})

export const SubscriptionPlanStateSchema = t.UnionEnum(['active', 'deactivated'], {
  title: 'Subscription-Plan-State',
  description:
    'The state of the subscription plan.\n\n| State | Description |\n| ----- | ----------- |\n| `active` | The plan is active and can be used to create new subscriptions. |\n| `deactivated` | The plan has been deactivated and cannot be used for new subscriptions. |',
  default: undefined,
})

export const SubscriptionPlanCreatedSchema = t.Date({
  title: 'Subscription-Plan-Created',
  description:
    'The date and time the subscription plan was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
})

export const SubscriptionPlanUpdatedSchema = t.Date({
  title: 'Subscription-Plan-Updated',
  description:
    'The date and time the subscription plan was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
})

export const SubscriptionPlanVariationIdSchema = t.String({
  format: 'uuid',
  title: 'Subscription-Plan-Variation-Id',
  description: 'Unique identifier for the subscription plan variation.',
})

export const SubscriptionPlanPhaseIdSchema = t.String({
  format: 'uuid',
  title: 'Subscription-Plan-Phase-Id',
  description: 'Unique identifier for the subscription plan phase.',
})

export const SubscriptionPlanOrdinalSchema = t.Integer({
  minimum: 1,
  maximum: 9007199254740991,
  title: 'Subscription-Plan-Ordinal',
  description:
    'The sequential order of this phase in the subscription billing lifecycle.\n\nPhases execute in ascending order based on this value:\n- Phase with `ordinal=1` executes first\n- Phase with `ordinal=2` executes second, and so on\n\nWhen a phase completes its `cycle_count`, the subscription automatically progresses to the phase with the next `ordinal` value.\n\n**Example**: A subscription with phases ordered as `ordinal=1` (trial), `ordinal=2` (regular), `ordinal=3` (discounted) will progress through them in that sequence.',
})

export const CycleDurationSchema = t.String({
  format: 'duration',
  title: 'Cycle-Duration',
  description:
    'The length of each billing cycle for this phase in [ISO 8601 duration format](https://en.wikipedia.org/wiki/ISO_8601#Durations).\n\nThis determines how often the customer is billed during this phase. The total time spent in a phase is `cycle_duration × cycle_count`.\n\n**Common durations**:\n\n| Duration | Description |\n| -------- | ----------- |\n| `P1M` | 1 month |\n| `P1Y` | 1 year |\n| `P15D` | 15 days |\n| `P1W` | 1 week |\n| `PT2H` | 2 hours |\n\n**Example**: If `cycle_duration=P1M` and `cycle_count=12`, the customer will be billed monthly for 12 months (1 year total).',
})

export const CycleCountSchema = t.Union([
  t.Integer({
    minimum: 1,
    maximum: 9007199254740991,
    title: 'Cycle-Count',
    description:
      'Number of billing cycles for this phase before moving to the next phase.\n\n| Value | Behavior |\n| ----- | -------- |\n| `null` or omitted | Phase continues indefinitely. The subscription remains in this phase with no automatic progression. |\n| Specific number (e.g., `1`, `3`, `12`) | After completing this many billing cycles, the subscription automatically moves to the next phase as determined by the `ordinal` field. |\n\n**Example**: If `cycle_count=3` and `cycle_duration=P1M`, the subscription will complete 3 monthly cycles then move to the phase with the next highest `ordinal` value.\n\n:::note\nIf no next phase exists in after a cycle with a specific `cycle_count`, the subscription will automatically stop when it completes its cycles.\n:::',
  }),
  t.Null(),
])

export const SubscriptionAmountSchema = t.Integer({
  format: 'int64',
  minimum: 0,
  maximum: 9007199254740991,
  title: 'Subscription-Amount',
  description:
    'Subscription amount in minor currency units (e.g., cents for USD, pence for GBP).\n\nFor example, `9900` in `GBP` represents £99.00.\n\n:::info\nConversion between major and minor units varies by currency. For instance, `100` minor units equal £1.00 in `GBP`, whereas in `ISK` they represent 100 units. For more details, see the [ISO 4217 standard](https://en.wikipedia.org/wiki/ISO_4217).\n:::',
})

export const SubscriptionItemIdSchema = t.String({
  format: 'uuid',
  title: 'Subscription-Item-Id',
  description: 'The unique identifier of the subscription item.',
})

export const SubscriptionItemNameSchema = t.String({
  maxLength: 250,
  example: 'Base Subscription Fee',
  title: 'Subscription-Item-Name',
  description: 'The name of the subscription item.',
})

export const SubscriptionItemTypeSchema = t.UnionEnum(['flat', 'usage'], {
  example: 'flat',
  title: 'Subscription-Item-Type',
  description: 'The type of subscription item.',
  default: undefined,
})

export const SubscriptionItemPackageSizeSchema = t.Number({
  example: 1,
  title: 'Subscription-Item-Package-Size',
  description:
    'The number of units grouped together as a single billable package. Used to enable pricing of items that are too inexpensive to charge individually.\n\nFor example, a `package_size` of `1000` with a unit price of 10 minor units (£0.10 in GBP) lets you sell 1000 tokens for £0.10 — effectively pricing each token at £0.0001, below the minimum chargeable amount.\n\nSet to `1` to price each unit individually.',
})

export const SubscriptionItemUnitSchema = t.String({
  maxLength: 100,
  example: 'subscription',
  title: 'Subscription-Item-Unit',
  description: 'The unit of measurement for the item.',
})

export const SubscriptionItemQuantitySchema = t.Number({
  example: 1,
  title: 'Subscription-Item-Quantity',
  description: 'The quantity of the item.',
})

export const SubscriptionItemFlatSchema = t.Object(
  {
    id: SubscriptionItemIdSchema,
    name: SubscriptionItemNameSchema,
    type: SubscriptionItemTypeSchema,
    package_size: t.Optional(SubscriptionItemPackageSizeSchema),
    unit: SubscriptionItemUnitSchema,
    quantity: SubscriptionItemQuantitySchema,
    amount: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 9900,
      description: 'Amount in minor currency units (e.g., cents for USD).',
    }),
    currency: CurrencySchema,
  },
  { title: 'Subscription-Item-Flat', description: 'Object structure of flat subscription item.' },
)

export const SubscriptionItemTierSchema = t.Object(
  {
    upper_quantity_threshold: t.Optional(
      t.Union([
        t.Number({
          example: 100,
          description: 'The upper bound of the tier (exclusive). Null means unlimited.',
        }),
        t.Null(),
      ]),
    ),
    amount: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 500,
      description:
        "Per-unit amount in minor currency units (e.g., cents for USD) charged for usage within this tier's threshold range.",
    }),
  },
  {
    title: 'Subscription-Item-Tier',
    description:
      'A pricing tier for a subscription item, defining a per-unit amount within a quantity range.',
  },
)

export const SubscriptionItemCodeSchema = t.String({
  maxLength: 250,
  example: 'api_calls',
  title: 'Subscription-Item-Code',
  description:
    'A merchant-defined identifier for a usage-based subscription item. You set this code on each usage item when creating a subscription plan, and supply it when reporting consumption on [Create a subscription usage endpoint](https://developer.revolut.com/docs/api/merchant#create-subscription-usage) to target the correct metered item.\n\nThis allows a subscription with multiple usage items (e.g., `api_calls` and `storage_gb`) to receive consumption reports against the right item without relying on internal IDs.\n\nThe code must be unique within a plan phase.',
})

export const UsageAggregationMethodSchema = t.UnionEnum(['sum', 'latest', 'max'], {
  example: 'sum',
  title: 'Usage-Aggregation-Method',
  description:
    'The method used to aggregate usage events over a billing cycle to calculate the chargeable amount.\n\n| Value | Behaviour |\n| ----- | --------- |\n| `sum` | Totals all reported usage events during the cycle. Use for cumulative metrics (e.g., API calls, data transferred). |\n| `latest` | Uses the most recently reported value at the end of the cycle. If no usage is reported in a cycle, `0` is used — values do not carry over from previous cycles. Use for gauge-style metrics (e.g., active seats). |\n| `max` | Uses the peak value reported during the cycle. Use for capacity-based billing (e.g., max concurrent connections). |',
  default: undefined,
})

export const SubscriptionItemUsageSchema = t.Object(
  {
    id: SubscriptionItemIdSchema,
    name: SubscriptionItemNameSchema,
    type: SubscriptionItemTypeSchema,
    package_size: t.Optional(SubscriptionItemPackageSizeSchema),
    unit: SubscriptionItemUnitSchema,
    amount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 10,
        description:
          'Flat amount per unit in minor currency units. Mutually exclusive with `tiers`.',
      }),
    ),
    currency: CurrencySchema,
    tiers: t.Optional(
      t.Array(SubscriptionItemTierSchema, {
        description: 'Graduated pricing tiers. Mutually exclusive with `amount`.',
      }),
    ),
    code: SubscriptionItemCodeSchema,
    usage_aggregation_method: UsageAggregationMethodSchema,
  },
  { title: 'Subscription-Item-Usage', description: 'Object structure of usage subscription item.' },
)

export const SubscriptionItemSchema = t.Union(
  [SubscriptionItemFlatSchema, SubscriptionItemUsageSchema],
  {
    title: 'Subscription-Item',
    description:
      'A subscription item that defines a billing line within a plan phase. Can be either a fixed-fee (flat) item or a metered (usage) item.',
  },
)

export const SubscriptionItemsSchema = t.Array(SubscriptionItemSchema, {
  title: 'Subscription-Items',
  description: 'A list of subscription items for this phase.',
})

export const SubscriptionPlanPhaseSchema = t.Object(
  {
    id: SubscriptionPlanPhaseIdSchema,
    ordinal: SubscriptionPlanOrdinalSchema,
    cycle_duration: CycleDurationSchema,
    cycle_count: t.Optional(CycleCountSchema),
    amount: t.Optional(SubscriptionAmountSchema),
    currency: t.Optional(CurrencySchema),
    subscription_items: t.Optional(SubscriptionItemsSchema),
  },
  {
    title: 'Subscription-Plan-Phase',
    description:
      'A billing phase within a subscription plan variation, including its cycle duration, amount, and subscription items.',
  },
)

export const SubscriptionPlanVariationSchema = t.Object(
  {
    id: SubscriptionPlanVariationIdSchema,
    phases: t.Array(SubscriptionPlanPhaseSchema, {
      description: 'List of billing phases for this variation.',
    }),
  },
  {
    title: 'Subscription-Plan-Variation',
    description: 'A subscription plan variation, including its ID and billing phases.',
  },
)

export const SubscriptionPlanSchema = t.Object(
  {
    id: SubscriptionPlanIdSchema,
    name: SubscriptionPlanNameSchema,
    trial_duration: t.Optional(SubscriptionPlanTrialDurationSchema),
    state: SubscriptionPlanStateSchema,
    created_at: SubscriptionPlanCreatedSchema,
    updated_at: SubscriptionPlanUpdatedSchema,
    variations: t.Array(SubscriptionPlanVariationSchema, {
      description: 'List of subscription plan variations.',
    }),
  },
  {
    title: 'Subscription-Plan',
    description: 'A subscription plan, including its name, state, and pricing variations.',
  },
)

export const SubscriptionPlansSchema = t.Object(
  {
    next_page_token: t.Optional(
      t.Union([
        t.String({
          description:
            'Token for retrieving the next page of results.\n\nIf not present, there are no more results to retrieve.',
        }),
        t.Null(),
      ]),
    ),
    subscription_plans: t.Array(SubscriptionPlanSchema, {
      description: 'List of subscription plans.',
    }),
  },
  { title: 'Subscription-Plans', description: 'A paginated list of subscription plans.' },
)

export const SubscriptionItemFlatCreationSchema = t.Object(
  {
    name: SubscriptionItemNameSchema,
    type: SubscriptionItemTypeSchema,
    package_size: t.Optional(SubscriptionItemPackageSizeSchema),
    unit: SubscriptionItemUnitSchema,
    quantity: SubscriptionItemQuantitySchema,
    amount: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 9900,
      description: 'Amount in minor currency units (e.g., cents for USD).',
    }),
    currency: CurrencySchema,
  },
  {
    title: 'Subscription-Item-Flat-Creation',
    description: 'Object structure of flat subscription item.',
  },
)

export const SubscriptionItemUsageCreationSchema = t.Object(
  {
    name: SubscriptionItemNameSchema,
    type: SubscriptionItemTypeSchema,
    package_size: t.Optional(SubscriptionItemPackageSizeSchema),
    unit: SubscriptionItemUnitSchema,
    amount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 10,
        description:
          'Flat amount per unit in minor currency units. Mutually exclusive with `tiers`.',
      }),
    ),
    currency: CurrencySchema,
    tiers: t.Optional(
      t.Array(SubscriptionItemTierSchema, {
        description: 'Graduated pricing tiers. Mutually exclusive with `amount`.',
      }),
    ),
    code: SubscriptionItemCodeSchema,
    usage_aggregation_method: UsageAggregationMethodSchema,
  },
  {
    title: 'Subscription-Item-Usage-Creation',
    description: 'Object structure for usage subscription item.',
  },
)

export const SubscriptionItemCreationSchema = t.Union(
  [SubscriptionItemFlatCreationSchema, SubscriptionItemUsageCreationSchema],
  {
    title: 'Subscription-Item-Creation',
    description:
      'A subscription item for a plan phase. Can be either a fixed-fee (flat) item or a metered (usage) item.',
  },
)

export const SubscriptionItemsCreationSchema = t.Array(SubscriptionItemCreationSchema, {
  title: 'Subscription-Items-Creation',
  description: 'A list of subscription items for this phase.',
})

export const SubscriptionPlanPhaseCreationSchema = t.Object(
  {
    ordinal: SubscriptionPlanOrdinalSchema,
    cycle_duration: CycleDurationSchema,
    cycle_count: t.Optional(CycleCountSchema),
    amount: SubscriptionAmountSchema,
    currency: CurrencySchema,
    subscription_items: t.Optional(SubscriptionItemsCreationSchema),
  },
  {
    title: 'Subscription-Plan-Phase-Creation',
    description:
      'Request body for creating a billing phase within a subscription plan variation, including cycle duration, amount, and subscription items.',
  },
)

export const SubscriptionPlanVariationCreationSchema = t.Object(
  {
    phases: t.Array(SubscriptionPlanPhaseCreationSchema, {
      minItems: 1,
      description: 'List of billing phases for this variation.',
    }),
  },
  {
    title: 'Subscription-Plan-Variation-Creation',
    description:
      'Request body for creating a subscription plan variation, including its billing phases.',
  },
)

export const SubscriptionPlanCreationSchema = t.Object(
  {
    name: SubscriptionPlanNameSchema,
    trial_duration: t.Optional(SubscriptionPlanTrialDurationSchema),
    variations: t.Array(SubscriptionPlanVariationCreationSchema, {
      minItems: 1,
      description: 'List of subscription plan variations (e.g., monthly, yearly pricing options).',
    }),
  },
  {
    title: 'Subscription-Plan-Creation',
    description:
      'Request body for creating a subscription plan, including its name and pricing variations.',
  },
)

export const SubscriptionExternalReferenceSchema = t.String({
  maxLength: 1024,
  title: 'Subscription-External-Reference',
  description:
    "Optional external reference for the subscription.\n\nUse this field to store your own system's identifier for easy tracking and correlation.",
})

export const SubscriptionStateSchema = t.UnionEnum(
  ['pending', 'active', 'overdue', 'paused', 'cancelled', 'finished'],
  {
    title: 'Subscription-State',
    description:
      'The state of the subscription.\n\n| State | Description |\n| ----- | ----------- |\n| `pending` | The subscription has been created but is not yet active. This typically occurs when awaiting the first payment or setup completion. |\n| `active` | The subscription is currently active and billing cycles are processing normally. |\n| `overdue` | The subscription has a failed payment and is awaiting resolution. |\n| `paused` | The subscription has been temporarily paused and no billing will occur. |\n| `cancelled` | The subscription has been cancelled and will not renew. |\n| `finished` | The subscription has completed all billing cycles (for limited-duration subscriptions). |',
    default: undefined,
  },
)

export const SubscriptionPaymentMethodTypeSchema = t.UnionEnum(['automatic', 'manual'], {
  title: 'Subscription-Payment-Method-Type',
  description:
    "The type of payment method used for the subscription.\n\n| Type | Description |\n| ---- | ----------- |\n| `automatic` | Payments are automatically charged to the customer's saved payment method. |\n| `manual` | Payments require manual processing by the customer. |",
  default: undefined,
})

export const SubscriptionCreatedSchema = t.Date({
  title: 'Subscription-Created',
  description:
    'The date and time the subscription was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
})

export const SubscriptionUpdatedSchema = t.Date({
  title: 'Subscription-Updated',
  description:
    'The date and time the subscription was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
})

export const SubscriptionStartDateSchema = t.Union([
  t.Date({
    title: 'Subscription-Start-Date',
    description:
      'The date and time the subscription started in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n\nThis field is `null` until the subscription becomes active.',
  }),
  t.Null(),
])

export const SubscriptionCycleIdSchema = t.String({
  format: 'uuid',
  title: 'Subscription-Cycle-Id',
  description: 'Unique identifier for the subscription cycle.',
})

export const SubscriptionTrialDurationSchema = t.String({
  format: 'duration',
  pattern: '^P[0-9]+D$',
  example: 'P14D',
  title: 'Subscription-Trial-Duration',
  description:
    'The trial period duration for this subscription in [ISO 8601 duration format](https://en.wikipedia.org/wiki/ISO_8601#Durations) (e.g., "P14D" for 14 days).\n\n### Override plan defaults\n\nSubscription plans can define a default trial duration. When creating a subscription, you can use this field to override the plan\'s default trial period:\n\n| Field value | Behaviour | Example |\n| ----------- | -------- | ------- |\n| **Not provided** | Uses the trial duration defined in the plan (if any) | Plan has `"P7D"` → subscription gets 7-day trial |\n| **Different value** | Overrides the plan\'s default trial duration | Plan has `"P7D"` → set to `"P30D"` for promotional offer, or `"P3D"` to reduce |\n| **`"P0D"`** | Explicitly skips the trial period | Plan has `"P7D"` → set to `"P0D"` to skip trial entirely |\n\n:::note\nOnly days (`D`) are allowed. Time components such as hours, minutes, or seconds are not permitted.\n:::',
})

export const SubscriptionTrialEndDateSchema = t.Union([
  t.Date({
    example: '2025-06-19T21:00:00.036001Z',
    title: 'Subscription-Trial-End-Date',
    description:
      "The date and time when the subscription's trial period ends in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n\nThis value is automatically calculated by the system as: `start_date` + `trial_duration`\n\nThe `trial_duration` used in the calculation comes from either:\n- The subscription's custom `trial_duration` (if provided at creation time), or\n- The plan's default `trial_duration` (if no override was specified)\n\nThis field is `null` when the subscription has no trial period (e.g., when `trial_duration` is not set or is `\"P0D\"`).",
  }),
  t.Null(),
])

export const SetupOrderIdSchema = t.String({
  format: 'uuid',
  title: 'Setup-Order-Id',
  description:
    "The ID of the order created for handling the setup payment for the subscription.\n\nUse the [Retrieve an order](https://developer.revolut.com/docs/api/merchant#retrieve-order) endpoint with this ID to get order details, including the `checkout_url` for redirecting customers to the Hosted Payment Page or the `token` for widget integration.\n\n:::note\nThe order is created in parallel to the subscription and is used to collect the initial payment and save the customer's payment method for future billing cycles.\n:::",
})

export const SubscriptionScheduledActionTypeSchema = t.UnionEnum(
  ['cancel', 'change_plan_variation'],
  {
    example: 'change_plan_variation',
    title: 'Subscription-Scheduled-Action-Type',
    description:
      'The type of the scheduled action.\n\n| Value | Description |\n| ----- | ----------- |\n| `cancel` | A cancellation scheduled to take effect at the end of the current billing cycle. |\n| `change_plan_variation` | A plan variation change scheduled to take effect at the end of the current billing cycle. |',
    default: undefined,
  },
)

export const SubscriptionChangePlanReasonSchema = t.UnionEnum(
  ['customer_request', 'merchant_request'],
  {
    example: 'customer_request',
    title: 'Subscription-Change-Plan-Reason',
    description:
      'The reason for the scheduled action. This field is informational and does not affect how the action is processed.\n\n| Value | Description |\n| ----- | ----------- |\n| `customer_request` | The action was requested by the customer. |\n| `merchant_request` | The action was initiated by the merchant. |',
    default: 'merchant_request',
  },
)

export const SubscriptionScheduledActionCancelSchema = t.Object(
  { type: SubscriptionScheduledActionTypeSchema, reason: SubscriptionChangePlanReasonSchema },
  {
    title: 'Subscription-Scheduled-Action-Cancel',
    description: 'A cancellation scheduled to take effect at the end of the current billing cycle.',
  },
)

export const SubscriptionScheduledActionChangePlanSchema = t.Object(
  {
    type: SubscriptionScheduledActionTypeSchema,
    reason: SubscriptionChangePlanReasonSchema,
    plan_variation_id: SubscriptionPlanVariationIdSchema,
    plan_variation_phase_id: t.Optional(SubscriptionPlanPhaseIdSchema),
  },
  {
    title: 'Subscription-Scheduled-Action-Change-Plan',
    description:
      'A plan variation change scheduled to take effect at the end of the current billing cycle.',
  },
)

export const SubscriptionScheduledActionSchema = t.Union(
  [SubscriptionScheduledActionCancelSchema, SubscriptionScheduledActionChangePlanSchema],
  {
    title: 'Subscription-Scheduled-Action',
    description:
      'A pending scheduled action on the subscription, applied at the end of the current billing cycle.',
  },
)

export const SubscriptionSchema = t.Object(
  {
    id: SubscriptionIdSchema,
    external_reference: t.Optional(SubscriptionExternalReferenceSchema),
    state: SubscriptionStateSchema,
    customer_id: CustomerIdSchema,
    plan_id: SubscriptionPlanIdSchema,
    plan_variation_id: SubscriptionPlanVariationIdSchema,
    payment_method_type: SubscriptionPaymentMethodTypeSchema,
    payment_method_id: t.Optional(PaymentMethodIdSchema),
    created_at: SubscriptionCreatedSchema,
    updated_at: SubscriptionUpdatedSchema,
    start_date: t.Optional(SubscriptionStartDateSchema),
    current_cycle_id: SubscriptionCycleIdSchema,
    trial_duration: t.Optional(SubscriptionTrialDurationSchema),
    trial_end_date: t.Optional(SubscriptionTrialEndDateSchema),
    setup_order_id: t.Optional(SetupOrderIdSchema),
    scheduled_action: t.Optional(SubscriptionScheduledActionSchema),
  },
  {
    title: 'Subscription',
    description:
      'A subscription, including its state, plan, customer, payment method, and current billing cycle.',
  },
)

export const SubscriptionsSchema = t.Object(
  {
    next_page_token: t.Optional(NextPageTokenSchema),
    subscriptions: t.Array(SubscriptionSchema, { description: 'List of subscriptions.' }),
  },
  { title: 'Subscriptions', description: 'A paginated list of subscriptions.' },
)

export const SetupOrderRedirectURLSchema = t.String({
  format: 'uri',
  pattern: '^https?:\\/{2}.+',
  maxLength: 2000,
  title: 'Setup-Order-Redirect-URL',
  description:
    'The URL to which the customer is redirected after completing the setup order on the Revolut Hosted Payment Page.\n\nWhen provided, the response will include a `setup_order_id`. Use the [Retrieve an order](https://developer.revolut.com/docs/api/merchant#retrieve-order) endpoint with this `setup_order_id` to get the `checkout_url` for redirecting the customer to the Hosted Payment Page.\n\n:::warning\nRestrictions:\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be either `http` or `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::',
})

export const SubscriptionCreationSchema = t.Object(
  {
    plan_variation_id: SubscriptionPlanVariationIdSchema,
    customer_id: CustomerIdSchema,
    external_reference: t.Optional(SubscriptionExternalReferenceSchema),
    setup_order_redirect_url: t.Optional(SetupOrderRedirectURLSchema),
    trial_duration: t.Optional(SubscriptionTrialDurationSchema),
  },
  {
    title: 'Subscription-Creation',
    description:
      'Request body for creating a new subscription, including the plan variation, customer, and optional trial configuration.',
  },
)

export const SubscriptionUpdateSchema = t.Object(
  { external_reference: t.Optional(SubscriptionExternalReferenceSchema) },
  {
    title: 'Subscription-Update',
    description: "Request body for updating a subscription's external reference.",
  },
)

export const SubscriptionChangePlanSchema = t.Object(
  {
    plan_variation_id: SubscriptionPlanVariationIdSchema,
    plan_variation_phase_id: t.Optional(SubscriptionPlanPhaseIdSchema),
    scheduled: t.Literal('at_cycle_end', {
      example: 'at_cycle_end',
      description:
        'When the plan change should take effect.\n\n| Value | Description |\n| ----- | ----------- |\n| `at_cycle_end` | The change is applied at the end of the current billing cycle. |',
    }),
    reason: t.Optional(SubscriptionChangePlanReasonSchema),
  },
  {
    title: 'Subscription-Change-Plan',
    description:
      "Request body for changing a subscription's plan variation, including the new variation ID and scheduling.",
  },
)

export const SubscriptionUpdateRenewalDateSchema = t.Object(
  {
    renewal_date: t.Date({
      example: '2026-07-01T00:00:00Z',
      description:
        'The new renewal date for the subscription, expressed as a UTC date-time value.\n\nMust be set to a date later than the current renewal date; earlier dates are rejected.',
    }),
  },
  {
    title: 'Subscription-Update-Renewal-Date',
    description: "Request body for updating a subscription's renewal date.",
  },
)

export const CycleNumberSchema = t.Integer({
  minimum: 1,
  maximum: 9007199254740991,
  title: 'Cycle-Number',
  description:
    'The sequential cycle number within the subscription.\n\nStarts at `1` for the first cycle and increments with each new billing cycle.',
})

export const PreviousCycleIdSchema = t.Union([
  t.String({
    format: 'uuid',
    title: 'Previous-Cycle-Id',
    description:
      'The unique identifier of the previous billing cycle.\n\nThis field is `null` for the first cycle in a subscription.',
  }),
  t.Null(),
])

export const SubscriptionCycleStateSchema = t.UnionEnum(['pending', 'active', 'finished'], {
  title: 'Subscription-Cycle-State',
  description:
    'The state of the subscription cycle.\n\n| State | Description |\n| ----- | ----------- |\n| `pending` | The cycle has been created but has not yet started. A cycle can enter this state automatically when usage is reported for a future cycle via `POST /api/subscription-usages`. |\n| `active` | The cycle is currently active and in progress. |\n| `finished` | The cycle has completed. |',
  default: undefined,
})

export const SubscriptionCycleStartDateSchema = t.Date({
  title: 'Subscription-Cycle-Start-Date',
  description:
    'The date and time the subscription cycle starts in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
})

export const SubscriptionCycleEndDateSchema = t.Date({
  title: 'Subscription-Cycle-End-Date',
  description:
    'The date and time the subscription cycle ends in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
})

export const SubscriptionCycleUsageCutoffDateSchema = t.Date({
  title: 'Subscription-Cycle-Usage-Cutoff-Date',
  description:
    "The deadline for submitting or correcting usage records for this cycle, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n\nSet to 12 hours after the cycle's `end_date` by default. After this time, Revolut aggregates all reported usage records and creates the `post_billing_order_id` to initiate the charge.\n\n:::note\nOnly present for cycles that include usage-based subscription items.\n:::",
})

export const SubscriptionCyclePostBillingOrderIdSchema = t.String({
  format: 'uuid',
  title: 'Subscription-Cycle-Post-Billing-Order-Id',
  description:
    "The ID of the order created after the cycle's `usage_cutoff_date` to charge usage-based items accumulated during the cycle.\n\n| Scenario | Detail |\n| -------- | ------ |\n| Ongoing subscription | This order also acts as the next cycle's `order_id`, combining usage post-billing for the current cycle with pre-billing for the next. |\n| Last cycle | A standalone finishing order is created to charge all usage from this cycle. |\n| Subscription ended with unpaid cycles | The finishing order consolidates all outstanding usage charges, including any from previous cycles where payment failed. |\n\n:::note\nOnly present for cycles that include usage-based subscription items.\n:::",
})

export const SubscriptionCycleTrialSchema = t.Boolean({
  example: false,
  title: 'Subscription-Cycle-Trial',
  description:
    "Indicates whether this billing cycle occurs during the subscription's trial period.\n\nThis value is automatically calculated by the system based on the cycle's timing relative to the subscription's trial period. Returns `true` if the cycle is within the trial period (before `trial_end_date`), otherwise `false`. \n\nTrial cycles typically have different billing behavior, such as reduced or zero charges.",
  default: false,
})

export const SubscriptionCycleSchema = t.Object(
  {
    id: SubscriptionCycleIdSchema,
    subscription_id: SubscriptionIdSchema,
    plan_variation_id: SubscriptionPlanVariationIdSchema,
    plan_variation_phase_id: t.Optional(SubscriptionPlanPhaseIdSchema),
    number: CycleNumberSchema,
    previous_cycle_id: t.Optional(PreviousCycleIdSchema),
    state: SubscriptionCycleStateSchema,
    start_date: t.Optional(SubscriptionCycleStartDateSchema),
    end_date: t.Optional(SubscriptionCycleEndDateSchema),
    usage_cutoff_date: t.Optional(SubscriptionCycleUsageCutoffDateSchema),
    order_id: t.Optional(OrderIdSchema),
    post_billing_order_id: t.Optional(SubscriptionCyclePostBillingOrderIdSchema),
    trial: t.Optional(SubscriptionCycleTrialSchema),
  },
  {
    title: 'Subscription-Cycle',
    description:
      'A single billing cycle of a subscription, including its state, dates, and associated order.',
  },
)

export const SubscriptionCyclesSchema = t.Object(
  {
    next_page_token: t.Optional(
      t.Union([
        t.String({
          description:
            'Token for retrieving the next page of results.\n\nIf not present, there are no more results to retrieve.',
        }),
        t.Null(),
      ]),
    ),
    cycles: t.Array(SubscriptionCycleSchema, { description: 'List of subscription cycles.' }),
  },
  { title: 'Subscription-Cycles', description: 'A paginated list of subscription billing cycles.' },
)

export const SubscriptionUsageIdSchema = t.String({
  format: 'uuid',
  title: 'Subscription-Usage-Id',
  description: 'The unique identifier of the usage record.',
})

export const SubscriptionUsageDateSchema = t.Date({
  example: '2026-03-01T21:00:00Z',
  title: 'Subscription-Usage-Date',
  description:
    'The timestamp indicating when the consumption actually occurred.\n\n| Constraint | Detail |\n| ---------- | ------ |\n| Format | [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date-time string (e.g., `YYYY-MM-DDTHH:mm:ssZ`). |\n| Timezone | Must be UTC. |\n| Validation | Revolut uses this to identify the applicable billing cycle. Accepted for the active cycle (`start_date ≤ usage_date < end_date`), for a recently ended cycle before its `usage_cutoff_date`, and for the one next upcoming cycle. Other dates are rejected. |',
})

export const SubscriptionUsageQuantitySchema = t.Number({
  exclusiveMinimum: 0,
  example: 100.5,
  title: 'Subscription-Usage-Quantity',
  description:
    'The quantity of consumption to record for this usage report. \n\nSupports up to 20 digits before and 20 digits after the decimal point.',
})

export const SubscriptionUsageMetadataSchema = t.Record(
  t.String(),
  t.Union([t.String(), t.Number(), t.Boolean()]),
  {
    maxProperties: 50,
    example: { user_id: '12345', api_version: 'v2', usage_rate: 1.5, is_trial: true },
    title: 'Subscription-Usage-Metadata',
    description:
      'Key-value pairs you can attach to a usage record for your own tracking and reporting purposes.\n\n| Constraint | Detail |\n| ---------- | ------ |\n| Keys | Maximum 50 keys per record. |\n| Value types | String, number, or boolean only. |\n| Number precision | Up to 20 digits before and 20 digits after the decimal point. |',
  },
)

export const SubscriptionUsageCreatedDateSchema = t.Date({
  example: '2026-03-01T21:05:00Z',
  title: 'Subscription-Usage-Created-Date',
  description:
    'The date and time the usage record was created in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
})

export const SubscriptionUsageUpdatedDateSchema = t.Date({
  example: '2026-03-01T21:05:00Z',
  title: 'Subscription-Usage-Updated-Date',
  description:
    'The date and time the usage record was last updated in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
})

export const SubscriptionUsageSchema = t.Object(
  {
    id: SubscriptionUsageIdSchema,
    subscription_id: SubscriptionIdSchema,
    subscription_cycle_id: SubscriptionCycleIdSchema,
    subscription_item_code: SubscriptionItemCodeSchema,
    usage_date: SubscriptionUsageDateSchema,
    quantity: SubscriptionUsageQuantitySchema,
    metadata: t.Optional(SubscriptionUsageMetadataSchema),
    created_at: SubscriptionUsageCreatedDateSchema,
    updated_at: SubscriptionUsageUpdatedDateSchema,
  },
  {
    title: 'Subscription-Usage',
    description:
      'A recorded usage entry for a subscription item, including quantity, date, and metadata.',
  },
)

export const SubscriptionUsagesSchema = t.Object(
  {
    next_page_token: t.Optional(NextPageTokenSchema),
    subscription_usages: t.Optional(
      t.Array(SubscriptionUsageSchema, { description: 'List of subscription usages.' }),
    ),
  },
  { title: 'Subscription-Usages', description: 'A paginated list of subscription usage entries.' },
)

export const SubscriptionUsageCreationSchema = t.Object(
  {
    subscription_id: SubscriptionIdSchema,
    subscription_item_code: SubscriptionItemCodeSchema,
    usage_date: SubscriptionUsageDateSchema,
    quantity: SubscriptionUsageQuantitySchema,
    metadata: t.Optional(SubscriptionUsageMetadataSchema),
  },
  {
    title: 'Subscription-Usage-Creation',
    description:
      'Request body for recording usage against a subscription item, including the subscription ID, item code, date, and quantity.',
  },
)

export const SubscriptionUsageUpdateSchema = t.Object(
  {
    quantity: t.Optional(SubscriptionUsageQuantitySchema),
    metadata: t.Optional(SubscriptionUsageMetadataSchema),
  },
  {
    title: 'Subscription-Usage-Update',
    description:
      "Request body for updating a recorded subscription usage entry's quantity or metadata.",
  },
)

export const PayoutStateSchema = t.UnionEnum(['processing', 'completed', 'failed'], {
  title: 'Payout-State',
  description: 'The state of the payout.',
  default: undefined,
})

export const PayoutIdSchema = t.String({
  format: 'uuid',
  title: 'Payout-Id',
  description: 'Permanent payout ID used for payouts operations.',
})

export const PayoutDestinationTypeSchema = t.UnionEnum(['current_pocket', 'external_beneficiary'], {
  title: 'Payout-Destination-Type',
  description:
    'The destination of the payout funds when a merchant initiates a withdrawal from their merchant account.\n\n| Destination type | Description |\n| ---------------- | ----------- |\n| `current_pocket` | The funds were moved from the merchant account to the business account within the platform. This indicates an **internal transfer**, allowing the merchant to access the funds within their own business account. |\n| `external_beneficiary` | The funds were transferred to an external bank account or beneficiary outside the platform. This indicates a **transfer to an external account**, enabling the merchant to withdraw funds to external financial institutions. |',
  default: undefined,
})

export const PayoutAmountSchema = t.Integer({
  format: 'int64',
  minimum: 1,
  maximum: 9007199254740991,
  title: 'Payout-Amount',
  description:
    'The total amount of the payout in minor currency units. For example, `7034` represents €70.34.',
})

export const PayoutSchema = t.Object(
  {
    id: PayoutIdSchema,
    state: PayoutStateSchema,
    created_at: t.Date({ description: 'The date and time the payout was created.' }),
    destination_type: PayoutDestinationTypeSchema,
    amount: t.Optional(PayoutAmountSchema),
    currency: t.Optional(CurrencySchema),
  },
  {
    title: 'Payout',
    description:
      'A payout to a merchant, including its state, amount, currency, and destination type.',
  },
)

export const ReportRunFromSchema = t.Date({
  title: 'Report-Run-From',
  description:
    "This parameter specifies the start boundary for filtering report data. It accepts ETC/UTC date and time in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601) and includes all matching records on or after this timestamp.\n\nCombined with the `to` parameter, this determines the report's timeframe, including all matching records between the two values.\n\nFor example, by setting the `from` parameter to `2021-01-01T00:00:00Z`, the report will include matching records from the first second of January 1, 2021, UTC, and onwards.",
})

export const ReportRunToSchema = t.Date({
  title: 'Report-Run-To',
  description:
    'This parameter specifies the end boundary for filtering report data. It accepts ETC/UTC date and time in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601) and includes all matching records before this timestamp (exclusive).\n\nCombined with the `from` parameter, this determines the timeframe for the report, including all matching records between the two values.\n\nFor example, setting the `to` parameter to `2021-12-31T23:59:59Z` will include all matching records in the report up to, but not including, the last second of December 31, 2021, UTC.',
})

export const ReportRunEntityTypesSchema = t.Array(
  t.UnionEnum(['payment', 'refund', 'dispute'], { default: undefined }),
  {
    title: 'Report-Run-Entity-Types',
    description:
      'Select source entity families to be included in the report.\n\n| Value | Description |\n| ----- | ----------- |\n| `payment` | Include rows originating from payment settlement activity. |\n| `refund` | Include rows originating from refund activity. |\n| `dispute` | Include rows originating from dispute and chargeback activity. |\n\n:::note\nThese values are filter input categories. They do not map 1:1 to the CSV `type` output column. For example, a settlement report filtered with `payment`, `refund`, and `dispute` can still return CSV `type` values such as `SETTLEMENT`, `REFUND`, `CHARGEBACK`, and `CHARGEBACK_REVERSAL`.\n:::',
  },
)

export const ReportRunEntityStatesSchema = t.Array(
  t.UnionEnum(['completed', 'processing', 'cancelled', 'reverted'], { default: undefined }),
  {
    title: 'Report-Run-Entity-States',
    description:
      'Select transactions by state to be included in the report.\n\n| Value | Description |\n| ----- | ----------- |\n| `completed` | Include transactions that reached their final successful state. |\n| `processing` | Include transactions that are still being processed. |\n| `cancelled` | Include transactions that were cancelled before final completion. |\n| `reverted` | Include transactions that were reversed after initial creation. |\n\nIf not provided, only `completed` transactions will be included in the report.',
  },
)

export const ReportRunCurrencySchema = t.String({
  minLength: 3,
  maxLength: 3,
  example: 'GBP',
  title: 'Report-Run-Currency',
  description:
    'Select transactions with specific currencies to include in the report. Provide [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code in upper case.\n\n:::info\nFor more information about the supported currencies, see: [Help Center](https://help.revolut.com/business/help/merchant-accounts/payments/in-which-currencies-can-i-accept-payments/).\n:::',
})

export const ReportRunLocationIdSchema = t.String({
  format: 'uuid',
  title: 'Report-Run-Location-Id',
  description:
    'Select transactions by location ID to be included in the report.\n\n:::info\nFor more information, see: [Locations](https://developer.revolut.com/docs/api/merchant#tag-locations).\n:::        ',
})

export const ReportRunFilterSchema = t.Object(
  {
    from: ReportRunFromSchema,
    to: ReportRunToSchema,
    entity_types: t.Optional(ReportRunEntityTypesSchema),
    entity_states: t.Optional(ReportRunEntityStatesSchema),
    currency: t.Optional(ReportRunCurrencySchema),
    location_id: t.Optional(ReportRunLocationIdSchema),
  },
  {
    title: 'Report-Run-Filter',
    description:
      'Filtering parameters to be applied to the report.\n\n:::note\nFor `settlement_report` and `custom_report`, `from` and `to` are evaluated against the transaction `created_date`, not the original payment-start timeframe or the `payment_created_date` and `payment_captured_date` columns.\n:::',
  },
)

export const ReportRunFormatSchema = t.Literal('csv', {
  example: 'csv',
  title: 'Report-Run-Format',
  description: 'Format of the generated report file.',
})

export const ReportRunTypeSchema = t.UnionEnum(
  [
    'settlement_report',
    'custom_report',
    'payments_report',
    'payout_statement_report',
    'icpp_fee_breakdown_report',
  ],
  {
    example: 'settlement_report',
    title: 'Report-Run-Type',
    description:
      'Type of the report.\n\n  | Report type | Description |\n  | -------------- | ----------- |\n  | `settlement_report` | All settled transactions associated with a Merchant account, with a configurable set of columns. |\n  | `custom_report` | Settled and processing transactions associated with a Merchant account, with a configurable set of columns. |\n  | `payments_report` | Payments report provides details of all payments associated with a Merchant account, including failed and declined payments. Supports filtering by `from` and `to` creation timestamps, and optionally by `entity_states`. |\n  | `payout_statement_report`    | Payout statement Reports provide a detailed breakdown of all transactions contributing to a specific payout amount. It requires the additional parameter `filter.payout_id`, which should be obtained from the payout ID retrieved via the [payout list endpoint](https://developer.revolut.com/docs/api/merchant#retrieve-payout-list) or from [webhook events](https://developer.revolut.com/docs/api/merchant#webhook-webhook-event). |\n  | `icpp_fee_breakdown_report`  | IC++ fee breakdown reports provide a detailed breakdown of fees for each IC++ transaction related to a payout. It requires the additional parameter `filter.icpp_charge_id`, which should be obtained from the `related_icpp_charge_id` column in the Payout statement report. A separate report should be generated for each IC++ transaction. |',
    default: undefined,
  },
)

export const ReportRunTimezoneSchema = t.String({
  example: 'Europe/London',
  title: 'Report-Run-Timezone',
  description:
    'Defaults to `ETC/UTC`. Defines the output timezone for all timestamps displayed in the report.\n\nHas no effect on `from` or `to` parameters.',
})

export const ReportRunSettlementOptionsSchema = t.Object(
  {
    timezone: t.Optional(ReportRunTimezoneSchema),
    columns: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'transaction_id',
            'order_id',
            'original_order_id',
            'started_date',
            'updated_date',
            'completed_date',
            'payment_created_date',
            'payment_captured_date',
            'type',
            'state',
            'description',
            'merchant_order_ext_ref',
            'customer_id',
            'amount',
            'currency',
            'settlement_amount',
            'settlement_currency',
            'payment_method',
            'fee_amount',
            'fee_currency',
            'processing_fee_amount',
            'processing_fee_currency',
            'browser_url',
            'location_id',
          ],
          { default: undefined },
        ),
        {
          example: [
            'transaction_id',
            'type',
            'amount',
            'currency',
            'settlement_amount',
            'settlement_currency',
          ],
          description:
            "Names of the columns to be included in the report.\n\nIf the `columns` parameter is not defined in the request, all available columns will be included in the report. An empty array will return an error.\n\nAvailable columns:\n\n  | Column name | Description |\n  | ----------- | ----------- |\n  | `transaction_id` | Unique identifier of the ledger transaction related to an order. |\n  | `order_id` | Unique identifier of the order. |\n  | `original_order_id` | Unique identifier of the original order. For refunds and chargebacks, references the order being reversed. |\n  | `started_date` | Start timestamp shown on the row. For payment rows, this is the payment start timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction start timestamp. Separate from the report filter timeframe. |\n  | `updated_date` | Last update timestamp shown on the row. For payment rows, this is the payment update timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction update timestamp. Separate from the report filter timeframe. |\n  | `completed_date` | Completion timestamp shown on the row. For payment rows, this is the payment completion timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction completion timestamp. Separate from the report filter timeframe. |\n  | `payment_created_date` | Payment authorisation or creation timestamp for rows linked to a payment. Empty for refunds and non-payment-related rows where no payment timestamp applies. This is returned data, not the report filter key. |\n  | `payment_captured_date` | Payment capture timestamp for rows linked to a captured payment. Empty for refunds, non-payment-related rows, or payments not captured. This is returned data, not the report filter key. |\n  | `type` | Settlement report row type. A partial-settlement is represented by separate `SETTLEMENT` and `REFUND` rows, not a dedicated type. |\n  | `state` | State of the transaction. |\n  | `description` | Description of the order. |\n  | `merchant_order_ext_ref` | Merchant's order reference. The value of the `merchant_order_data.reference` field set when the order was created. |\n  | `customer_id` | Unique identifier of the customer. |\n  | `amount` | Total amount of the order. |\n  | `currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the order. |\n  | `settlement_amount` | Total amount settled on the merchant's account. |\n  | `settlement_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the settled amount. |\n  | `payment_method` | Type of the payment method the customer used to pay for the order. |\n  | `fee_amount` | Total fee amount applied to the order, aggregated across all fee components (acquiring markup + interchange + scheme fees). |\n  | `fee_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the total fee. |\n  | `processing_fee_amount` | Acquiring markup fee only — a subset of `fee_amount`. Represents Revolut's service fee, excluding interchange and scheme fees. |\n  | `processing_fee_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the acquiring markup fee. |\n  | `browser_url` | The URL where the customer initiated the payment. |\n  | `location_id` | Unique identifier of the location related to the transaction. |",
        },
      ),
    ),
  },
  {
    title: 'Report-Run-Settlement-Options',
    description: 'Further options to customise the report.',
  },
)

export const ReportRunSettlementReportSchema = t.Object(
  {
    filter: ReportRunFilterSchema,
    format: ReportRunFormatSchema,
    type: ReportRunTypeSchema,
    options: t.Optional(ReportRunSettlementOptionsSchema),
  },
  {
    title: 'Report-Run-Settlement-Report',
    description:
      'A settlement report contains all the query information for generating reports of settled transactions associated with a Merchant account.',
  },
)

export const ReportRunCustomOptionsSchema = t.Object(
  {
    timezone: t.Optional(ReportRunTimezoneSchema),
    columns: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'transaction_id',
            'related_transaction_id',
            'transaction_description',
            'payout_id',
            'dispute_id',
            'account_id',
            'account_balance',
            'order_id',
            'original_order_id',
            'original_order_ext_ref',
            'order_description',
            'order_channel',
            'order_customer_note',
            'order_tip_amount',
            'order_created_by',
            'payment_initiated_by',
            'order_line_items',
            'payout_reference',
            'invoice_reference',
            'started_date',
            'created_date',
            'updated_date',
            'completed_date',
            'payment_created_date',
            'payment_captured_date',
            'type',
            'legacy_type',
            'state',
            'description',
            'merchant_order_ext_ref',
            'customer_id',
            'amount',
            'currency',
            'settlement_amount',
            'settlement_currency',
            'exchange_rate',
            'refunded_amount',
            'statement_descriptor',
            'tip_amount',
            'terminal_hardware_id',
            'customer_name',
            'customer_email',
            'customer_card_number',
            'customer_card_brand',
            'customer_card_type',
            'customer_card_category',
            'payment_method',
            'fee_amount',
            'fee_currency',
            'processing_fee_amount',
            'processing_fee_currency',
            'fx_fee_amount',
            'fx_fee_currency',
            'browser_url',
            'beneficiary_name',
            'beneficiary_account_number',
            'location_id',
            'location_name',
            'surcharge_amount',
            'order_surcharge_amount',
            'order_custom_field_name',
            'order_custom_field_value',
            'offline_payment_state',
            'order_authorisation_type',
            'metadata.*',
          ],
          { default: undefined },
        ),
        {
          example: ['transaction_id', 'amount', 'currency', 'metadata.my_attribute'],
          description:
            "Names of the columns to include in the report.\n\nIf not specified, all available columns are included. An empty array returns an error.\n\nTo include custom order metadata, use `metadata.*` with the attribute name, for example `metadata.my_attribute`.\n\nAvailable columns:\n\n  | Column name | Description |\n  | ----------- | ----------- |\n  | `transaction_id` | Unique identifier of the ledger transaction. Matches `transaction_id` in the settlement and payout reports. Use `order_id` to cross-reference with the payments report. |\n  | `related_transaction_id` | For refund and chargeback transactions, the ledger transaction ID of the original payment. Corresponds to `original_transaction_id` in the payout report. |\n  | `transaction_description` | Description of the transaction. |\n  | `payout_id` | Unique identifier of the payout that this transaction contributed to. |\n  | `dispute_id` | Unique identifier of the dispute associated with this transaction, if applicable. |\n  | `account_id` | Unique identifier of the merchant account. |\n  | `account_balance` | Account balance at the time of the transaction. |\n  | `order_id` | Unique identifier of the order. Use to cross-reference with the payments or payout reports. |\n  | `original_order_id` | For refunds and chargebacks, the order ID of the original payment. For settlement transactions, matches `order_id`. |\n  | `original_order_ext_ref` | Merchant's order identifier of the original order for external reference. |\n  | `order_description` | Description of the order. |\n  | `order_channel` | Channel through which the order was created. |\n  | `order_customer_note` | Note added by the customer at the time of the order. |\n  | `order_tip_amount` | Tip amount set at the order level. |\n  | `order_created_by` | Identifier of the user who created the order. |\n  | `payment_initiated_by` | Identifier of who initiated the payment. |\n  | `order_line_items` | Line items included in the order, if any. |\n  | `payout_reference` | Reference of the payout transfer associated with the transaction. |\n  | `invoice_reference` | Invoice reference associated with the order, if any. |\n  | `started_date` | Start timestamp shown on the row. For payment rows, this is the payment start timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction start timestamp. Separate from the report filter timeframe. |\n  | `created_date` | Date and time the order was created. |\n  | `updated_date` | Last update timestamp shown on the row. For payment rows, this is the payment update timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction update timestamp. Separate from the report filter timeframe. |\n  | `completed_date` | Completion timestamp shown on the row. For payment rows, this is the payment completion timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction completion timestamp. Separate from the report filter timeframe. |\n  | `payment_created_date` | Payment authorisation or creation timestamp for rows linked to a payment. Empty for refunds and non-payment-related rows where no payment timestamp applies. This is returned data, not the report filter key. |\n  | `payment_captured_date` | Payment capture timestamp for rows linked to a captured payment. Empty for refunds, non-payment-related rows, or payments not captured. This is returned data, not the report filter key. |\n  | `type` | Category of the reported transaction row, indicating what kind of balance-affecting event the row represents. For the full list of returned values, see [Download report file](https://developer.revolut.com/docs/api/merchant#download-report-file). |\n  | `legacy_type` | Legacy type value for backwards compatibility. |\n  | `state` | State of the transaction. |\n  | `description` | Description of the transaction. |\n  | `merchant_order_ext_ref` | Merchant's order reference. The value of the `merchant_order_data.reference` field set when the order was created. |\n  | `customer_id` | Unique identifier of the customer. |\n  | `amount` | Total amount of the order. |\n  | `currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the order. |\n  | `settlement_amount` | Total amount settled on the merchant's account. |\n  | `settlement_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the settled amount. |\n  | `exchange_rate` | Exchange rate applied if currency conversion occurred. |\n  | `refunded_amount` | Amount refunded for the order. |\n  | `statement_descriptor` | Statement descriptor shown on the customer's bank statement. |\n  | `tip_amount` | Tip amount included in the transaction. |\n  | `terminal_hardware_id` | Identifier of the card reader hardware used, for in-person payments. |\n  | `customer_name` | Name of the customer. |\n  | `customer_email` | Email address of the customer. |\n  | `customer_card_number` | Masked card number used for the payment. |\n  | `customer_card_brand` | Card brand used for the payment. Derived from BIN data. Example values: `VISA`, `MASTERCARD`, `MASTERCARD_DEBIT`, `MAESTRO`, `AMEX`, `DINERS`, `DISCOVER`, `JCB`. |\n  | `customer_card_type` | Card funding type of the card used for the payment, for example debit, credit, prepaid, deferred debit, or charge. For the full list of returned values, see [Download report file](https://developer.revolut.com/docs/api/merchant#download-report-file). |\n  | `customer_card_category` | Card commercial category. Values: `consumer` (personal card) and `commercial` (business or corporate card). |\n  | `payment_method` | Payment method the customer used to pay for the order. |\n  | `fee_amount` | Total fee amount applied to the order, aggregated across all fee components (acquiring markup + interchange + scheme fees). |\n  | `fee_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the total fee. |\n  | `processing_fee_amount` | Acquiring markup fee only — a subset of `fee_amount`. Represents Revolut's service fee, excluding interchange and scheme fees. |\n  | `processing_fee_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the acquiring markup fee. |\n  | `fx_fee_amount` | Foreign exchange fee amount, if applicable. |\n  | `fx_fee_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the FX fee. |\n  | `browser_url` | The URL where the customer initiated the payment. |\n  | `beneficiary_name` | Name of the beneficiary, for bank transfer payments. |\n  | `beneficiary_account_number` | Account number of the beneficiary, for bank transfer payments. |\n  | `location_id` | Unique identifier of the location related to the transaction. |\n  | `location_name` | Name of the location related to the transaction. |\n  | `surcharge_amount` | Surcharge amount applied to the transaction. Omitted when no surcharge applies. |\n  | `order_surcharge_amount` | Surcharge amount set at the order level. |\n  | `order_custom_field_name` | Name of a custom field set on the order. |\n  | `order_custom_field_value` | Value of a custom field set on the order. |\n  | `offline_payment_state` | State of an offline payment, if applicable. |\n  | `order_authorisation_type` | Authorisation type of the order, for example `FULL` or `PRE_AUTH`. |\n  | `metadata.*` | Custom order metadata. Replace `*` with the attribute name, for example `metadata.my_attribute`. |",
        },
      ),
    ),
  },
  { title: 'Report-Run-Custom-Options', description: 'Further options to customise the report.' },
)

export const ReportRunCustomReportSchema = t.Object(
  {
    filter: ReportRunFilterSchema,
    format: ReportRunFormatSchema,
    type: ReportRunTypeSchema,
    options: t.Optional(ReportRunCustomOptionsSchema),
  },
  {
    title: 'Report-Run-Custom-Report',
    description:
      'A custom report contains all the query information for generating reports of selected transactions associated with a Merchant account.',
  },
)

export const ReportRunPaymentsEntityStatesSchema = t.Array(
  t.UnionEnum(['completed', 'failed', 'declined', 'cancelled'], { default: undefined }),
  {
    title: 'Report-Run-Payments-Entity-States',
    description:
      'Select payments by state to be included in the report.\n\n| Value | Description |\n| ----- | ----------- |\n| `completed` | Include payments that completed successfully. |\n| `failed` | Include payments that failed during processing. |\n| `declined` | Include payments rejected by the issuer or payment flow. |\n| `cancelled` | Include payments cancelled before completion. |\n\nIf not provided, payments in all states will be included in the report.',
  },
)

export const ReportRunPaymentsFilterSchema = t.Object(
  {
    from: ReportRunFromSchema,
    to: ReportRunToSchema,
    entity_states: t.Optional(ReportRunPaymentsEntityStatesSchema),
  },
  {
    title: 'Report-Run-Payments-Filter',
    description:
      'Filtering parameters to be applied to the report.\n\n:::note\nFor `payments_report`, `from` and `to` are evaluated against the payment `created_date`. The `captured_date` column is returned data and does not change the filter key.\n:::',
  },
)

export const ReportRunPaymentsOptionsSchema = t.Object(
  {
    timezone: t.Optional(ReportRunTimezoneSchema),
    columns: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'payment_id',
            'type',
            'description',
            'original_payment_id',
            'order_id',
            'state',
            'reason',
            'amount',
            'currency',
            'surcharge_amount',
            'tip_amount',
            'refunded_amount',
            'created_date',
            'captured_date',
            'merchant_order_ext_ref',
            'payment_method',
            'location_id',
            'customer_id',
            'customer_card_number',
            'customer_card_country',
            'customer_card_brand',
            'customer_card_type',
            'customer_card_category',
            'customer_email',
            'fee_amount',
            'fee_currency',
          ],
          { default: undefined },
        ),
        {
          example: ['payment_id', 'type', 'state', 'amount', 'currency'],
          description:
            "Names of the columns to be included in the report.\n\nIf the `columns` parameter is not defined in the request, all available columns will be included in the report. An empty array will return an error.\n\nAvailable columns:\n\n  | Column name | Description |\n  | ----------- | ----------- |\n  | `payment_id` | Unique identifier of the payment. |\n  | `type` | Category of the payment row, indicating whether the row represents a payment attempt or a refund. For the full list of returned values, see [Download report file](https://developer.revolut.com/docs/api/merchant#download-report-file). |\n  | `description` | Description of the payment. |\n  | `original_payment_id` | For refunds, the unique identifier of the original payment. |\n  | `order_id` | Unique identifier of the order associated with the payment. |\n  | `state` | Lifecycle state of the payment. For the full list of returned values, see [Download report file](https://developer.revolut.com/docs/api/merchant#download-report-file). |\n  | `reason` | Reason for a failed or declined payment, for example: `Insufficient Funds`. |\n  | `amount` | Total amount of the payment. |\n  | `currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the payment. |\n  | `surcharge_amount` | Surcharge amount applied to the payment, if any. |\n  | `tip_amount` | Tip amount included in the payment, if any. |\n  | `refunded_amount` | Amount refunded for the payment. |\n  | `created_date` | Date and time the payment was created. |\n  | `captured_date` | Date and time the payment was captured. Empty when the payment has not been captured. |\n  | `merchant_order_ext_ref` | Merchant's order reference. The value of the `merchant_order_data.reference` field set when the order was created. |\n  | `payment_method` | Payment method used, for example: `CARD` or `PAY_WITH_REVOLUT`. |\n  | `location_id` | Unique identifier of the location where the payment was made. |\n  | `customer_id` | Unique identifier of the customer. |\n  | `customer_card_number` | Masked card number used for the payment. |\n  | `customer_card_country` | Country of the card used for the payment, as an [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code. |\n  | `customer_card_brand` | Card brand used for the payment, for example: `VISA` or `MASTERCARD_DEBIT`. |\n  | `customer_card_type` | Card funding type of the card used for the payment. For the full list of returned values, see [Download report file](https://developer.revolut.com/docs/api/merchant#download-report-file). |\n  | `customer_card_category` | Card commercial category. Values: `consumer` (personal card) and `commercial` (business or corporate card). |\n  | `customer_email` | Email address of the customer. |\n  | `fee_amount` | Total fee amount charged for the payment. |\n  | `fee_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the fee. |",
        },
      ),
    ),
  },
  { title: 'Report-Run-Payments-Options', description: 'Further options to customise the report.' },
)

export const ReportRunPaymentsReportSchema = t.Object(
  {
    filter: ReportRunPaymentsFilterSchema,
    format: ReportRunFormatSchema,
    type: ReportRunTypeSchema,
    options: t.Optional(ReportRunPaymentsOptionsSchema),
  },
  {
    title: 'Report-Run-Payments-Report',
    description:
      'A payments report contains all the query information for generating reports of payments associated with a Merchant account, including failed and declined payments.',
  },
)

export const ReportRunPayoutFilterSchema = t.Object(
  { payout_id: PayoutIdSchema },
  {
    title: 'Report-Run-Payout-Filter',
    description: 'Filtering parameters to be applied to the report.',
  },
)

export const ReportRunPayoutOptionsSchema = t.Object(
  {
    timezone: t.Optional(ReportRunTimezoneSchema),
    columns: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'created_date',
            'completed_date',
            'payout_affected_date',
            'affected_payout_amount',
            'transaction_id',
            'order_id',
            'dispute_id',
            'merchant_order_reference',
            'type',
            'related_icpp_charge_id',
            'transaction_amount',
            'transaction_currency',
            'billing_amount',
            'billing_currency',
            'state',
            'original_transaction_id',
            'original_transaction_amount',
            'original_transaction_currency',
            'original_order_id',
            'original_order_channel',
            'original_merchant_order_reference',
            'fee_amount',
            'fee_currency',
            'settlement_amount',
            'settlement_currency',
            'location_id',
            'location_name',
            'submerchant_id',
            'payout_transfer_reference',
            'payout_total_amount',
            'payout_date',
          ],
          { default: undefined },
        ),
        {
          example: ['transaction_id', 'type', 'transaction_amount', 'transaction_currency'],
          description:
            "Names of the columns to be included in the report.\n\nIf the `columns` parameter is not defined in the request, all available columns will be included in the report. An empty array will return an error.\n\nAvailable columns:\n\n  | Column name | Description |\n  | ----------- | ----------- |\n  | `created_date` | Date and time the transaction was created. |\n  | `completed_date` | Date and time the transaction was completed. |\n  | `payout_affected_date` | Date and time the payout was affected by this transaction. |\n  | `affected_payout_amount` | Boolean flag indicating whether this transaction contributed to the payout amount (`true`) or not (`false`). Despite the name, this is not a monetary value. |\n  | `transaction_id` | Unique identifier of the transaction. |\n  | `order_id` | Unique identifier of the order associated with the transaction. |\n  | `dispute_id` | Unique identifier of the dispute associated with a chargeback or chargeback reversal transaction. Empty for rows not related to a dispute. |\n  | `merchant_order_reference` | Merchant's order reference. The value of the `merchant_order_data.reference` field set when the order was created. |\n  | `type` | Type of the payout-related ledger event the row represents. For the full list of returned values, see [Download report file](https://developer.revolut.com/docs/api/merchant#download-report-file). |\n  | `related_icpp_charge_id` | Unique identifier of the IC++ charge related to the transaction, if applicable. |\n  | `transaction_amount` | Amount of the transaction in the transaction currency. |\n  | `transaction_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the transaction. |\n  | `billing_amount` | Amount of the transaction in the billing currency. |\n  | `billing_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the billing amount. |\n  | `state` | State of the transaction. Possible values: `COMPLETED`, `PENDING`, `REVERTED`, `DECLINED`, `FAILED`. For `Irreducible balance hold` type transactions, only `PENDING` and `REVERTED` are possible. |\n  | `original_transaction_id` | Unique identifier of the original transaction. For refunds, references the transaction being refunded. |\n  | `original_transaction_amount` | Amount of the original transaction. |\n  | `original_transaction_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the original transaction. |\n  | `original_order_id` | Unique identifier of the original order. For refunds, references the order being refunded. |\n  | `original_order_channel` | Channel through which the original order was created. |\n  | `original_merchant_order_reference` | Merchant's order reference for the original order. The value of the `merchant_order_data.reference` field set when the original order was created. |\n  | `fee_amount` | Total fee amount charged for the transaction. |\n  | `fee_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the fee. |\n  | `settlement_amount` | Total amount settled on the merchant's account. |\n  | `settlement_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the settled amount. |\n  | `location_id` | Unique identifier of the location associated with the transaction. |\n  | `location_name` | Name of the location associated with the transaction. |\n  | `submerchant_id` | Unique identifier of the submerchant associated with the transaction. |\n  | `payout_transfer_reference` | Reference of the bank transfer for this payout. This value is the same across all rows in the report, as each report covers a single payout. |\n  | `payout_total_amount` | Total amount of this payout. This value is the same across all rows in the report, as each report covers a single payout. |\n  | `payout_date` | Date and time the payout covered by this report was created. This value is the same across all rows in the report, as each report covers a single payout. |",
        },
      ),
    ),
  },
  { title: 'Report-Run-Payout-Options', description: 'Further options to customise the report.' },
)

export const ReportRunPayoutReportSchema = t.Object(
  {
    filter: ReportRunPayoutFilterSchema,
    format: ReportRunFormatSchema,
    type: ReportRunTypeSchema,
    options: t.Optional(ReportRunPayoutOptionsSchema),
  },
  {
    title: 'Report-Run-Payout-Report',
    description:
      'A payout statement report contains all the query information for generating reports of a selected payout associated with a Merchant account.',
  },
)

export const IcppChargeIdSchema = t.String({
  format: 'uuid',
  title: 'Icpp-Charge-Id',
  description:
    'Permanent ID of of the IC++ fee related to a payout transaction.\n\nThis ID can be obtained from the `related_icpp_charge_id` column of a payout statement report.',
})

export const ReportRunIcppFilterSchema = t.Object(
  { icpp_charge_id: IcppChargeIdSchema },
  {
    title: 'Report-Run-Icpp-Filter',
    description: 'Filtering parameters to be applied to the report.',
  },
)

export const ReportRunIcppOptionsSchema = t.Object(
  {
    timezone: t.Optional(ReportRunTimezoneSchema),
    columns: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'id',
            'created_at',
            'operation',
            'amount',
            'currency',
            'settlement_amount',
            'settlement_currency',
            'payment_method',
            'card_scheme',
            'card_funding',
            'order_description',
            'order_merchant_external_ref',
            'original_operation_id',
            'acquiring_fee_amount',
            'card_interchange_fee_amount',
            'card_scheme_fee_amount',
            'card_type',
            'order_channel',
            'card_country',
          ],
          { default: undefined },
        ),
        {
          example: [
            'id',
            'operation',
            'acquiring_fee_amount',
            'card_interchange_fee_amount',
            'card_scheme_fee_amount',
          ],
          description:
            "Names of the columns to be included in the report.\n\nIf the `columns` parameter is not defined in the request, all available columns will be included in the report. An empty array will return an error.\n\nAvailable columns:\n\n  | Column name | Description |\n  | ----------- | ----------- |\n  | `id` | Unique identifier of the payment. |\n  | `created_at` | Date and time the payment was created. |\n  | `operation` | IC++ transaction type. Values: `SALE` (payment sale), `REFUND` (refund), and `DISPUTE` (dispute-related transaction). |\n  | `amount` | Transaction amount. |\n  | `currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the transaction. |\n  | `settlement_amount` | Amount settled on the merchant's account. |\n  | `settlement_currency` | The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the settled amount. |\n  | `payment_method` | Payment method used for the transaction. Returns `REVOLUT_PAY` for Revolut Pay payments, or the card scheme name for card payments. |\n  | `card_scheme` | Card BIN scheme. |\n  | `card_funding` | Card funding type, for example: `DEBIT` or `PREPAID`. |\n  | `order_description` | Description of the order. |\n  | `order_merchant_external_ref` | Merchant's order reference. The value of the `merchant_order_data.reference` field set when the order was created. |\n  | `original_operation_id` | Unique identifier of the related original transaction. |\n  | `acquiring_fee_amount` | IC++ acquiring markup fee component. |\n  | `card_interchange_fee_amount` | Interchange fee component. Omitted for Revolut Pay transactions. |\n  | `card_scheme_fee_amount` | Card scheme fee component. Omitted for Revolut Pay transactions. |\n  | `card_type` | Card commercial category. Values: `COMMERCIAL` (business or corporate card) and `CONSUMER` (personal card). |\n  | `order_channel` | Channel through which the order was created. |\n  | `card_country` | Country of the card, as an [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code. |",
        },
      ),
    ),
  },
  { title: 'Report-Run-Icpp-Options', description: 'Further options to customise the report.' },
)

export const ReportRunIcppReportSchema = t.Object(
  {
    filter: ReportRunIcppFilterSchema,
    format: ReportRunFormatSchema,
    type: ReportRunTypeSchema,
    options: t.Optional(ReportRunIcppOptionsSchema),
  },
  {
    title: 'Report-Run-Icpp-Report',
    description:
      'A IC++ fee breakdown report contains all the query information for generating reports of fees for each IC++ transaction related to a payout.',
  },
)

export const ReportRunSchema = t.Object(
  {
    report_run_id: t.String({
      format: 'uuid',
      description:
        'Unique ID used for accessing report details. Use this to check report generation status.',
    }),
    status: t.UnionEnum(['processing', 'completed', 'failed', 'expired'], {
      description:
        'Current status of the report run.\n\n| Value | Description |\n| ----- | ----------- |\n| `processing` | Report generation is still in progress. |\n| `completed` | Report generation finished successfully and the file is available to download for 24 hours via `file_url`. |\n| `failed` | Report generation failed and no report file is available. |\n| `expired` | Report generation previously completed, but the 24-hour file availability window has elapsed and the file can no longer be downloaded. |',
      default: undefined,
    }),
    file_url: t.Optional(
      t.String({
        description:
          'Use this link to download the report file. Available only when `status` is `completed`, and only for 24 hours after report generation finishes.',
      }),
    ),
  },
  {
    title: 'Report-Run',
    description:
      'The `ReportRunDetails` object contains all information associated with a specific report run, identified by the `report_run_id`.',
  },
)

export const ReportRunCsvSettlementSchema = t.Object(
  {
    transaction_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Unique identifier of the ledger transaction in the core settlement system. Matches `transaction_id` in the payout statement report for the same event. Not the same as `payment_id` in the payments report — a payment and its resulting ledger transaction have different UUIDs. Use `order_id` to cross-reference with the payments report.',
      }),
    ),
    order_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Unique identifier of the order. An order is the top-level entity that groups one or more payment attempts against it. `order_id` is consistent across all report types and can be used to cross-reference between the payments report and the settlement or payout reports.',
      }),
    ),
    original_order_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          "For refunds and chargebacks, the order ID of the original payment that this transaction reverses. Refunds and chargebacks create their own order in the system, so `order_id` refers to the refund or chargeback order while `original_order_id` points back to the original payment's order. For settlement transactions, matches `order_id`.",
      }),
    ),
    started_date: t.Optional(
      t.Date({
        description:
          "Date and time the row's source record was started. For payment rows, this is the payment start timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction start timestamp. This displayed value is separate from the report filter timeframe.",
      }),
    ),
    updated_date: t.Optional(
      t.Date({
        description:
          "Date and time the row's source record was last updated. For payment rows, this is the payment update timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction update timestamp. This displayed value is separate from the report filter timeframe.",
      }),
    ),
    completed_date: t.Optional(
      t.Date({
        description:
          "Date and time the row's source record was completed. For payment rows, this is the payment completion timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction completion timestamp. This displayed value is separate from the report filter timeframe.",
      }),
    ),
    payment_created_date: t.Optional(
      t.Date({
        description:
          'Payment authorisation or creation timestamp for rows linked to a payment, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) UTC date-time format. Empty for refunds and non-payment-related rows where no payment timestamp applies. This displayed value is separate from the report filter timeframe.',
      }),
    ),
    payment_captured_date: t.Optional(
      t.Date({
        description:
          'Payment capture timestamp for rows linked to a captured payment, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) UTC date-time format. Empty for refunds, non-payment-related rows, or payments not captured. This displayed value is separate from the report filter timeframe.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['SETTLEMENT', 'REFUND', 'CHARGEBACK', 'CHARGEBACK_REVERSAL'], {
        description:
          'Type of the settlement report row.\n\nA partial-settlement is represented by separate `SETTLEMENT` and `REFUND` rows instead of a dedicated type.\n\n| Value | Description |\n| ----- | ----------- |\n| `SETTLEMENT` | Settlement of a payment into the merchant balance. |\n| `REFUND` | Refund entry reducing the merchant balance. |\n| `CHARGEBACK` | Dispute withdrawal entry reducing the merchant balance. |\n| `CHARGEBACK_REVERSAL` | Reversal of a previous chargeback, restoring funds to the merchant balance. |',
        default: undefined,
      }),
    ),
    state: t.Optional(t.String({ description: 'State of the transaction.' })),
    description: t.Optional(t.String({ description: 'Description of the order.' })),
    merchant_order_ext_ref: t.Optional(
      t.String({
        description:
          "Merchant's order reference. The value of the `merchant_order_data.reference` field set when the order was created.",
      }),
    ),
    customer_id: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Unique identifier of the customer related to an order.',
      }),
    ),
    amount: t.Optional(t.Number({ description: 'Total amount of the order.' })),
    currency: t.Optional(
      t.String({
        example: 'GBP',
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code that represents the currency of the order.',
      }),
    ),
    settlement_amount: t.Optional(
      t.Number({ description: "Total amount settled on the merchant's account." }),
    ),
    settlement_currency: t.Optional(
      t.String({
        example: 'GBP',
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code that represents the currency of the settled amount.',
      }),
    ),
    payment_method: t.Optional(
      t.String({
        example: 'CARD',
        description: 'Type of the payment method the customer used to pay for the order.',
      }),
    ),
    fee_amount: t.Optional(
      t.Number({
        description:
          'Total fee amount applied to the order, aggregated across all fee components (acquiring markup + interchange + scheme fees).',
      }),
    ),
    fee_currency: t.Optional(
      t.String({
        example: 'GBP',
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code that represents the currency of the total fee.',
      }),
    ),
    processing_fee_amount: t.Optional(
      t.Number({
        description:
          "Acquiring markup fee only — a subset of `fee_amount`. Represents Revolut's service fee, excluding interchange and scheme fees.",
      }),
    ),
    processing_fee_currency: t.Optional(
      t.String({
        example: 'GBP',
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code that represents the currency of the acquiring markup fee.',
      }),
    ),
    browser_url: t.Optional(
      t.String({ format: 'uri', description: 'The URL where the customer initiated the payment.' }),
    ),
    location_id: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Unique identifier of the location related to the transaction.',
      }),
    ),
  },
  {
    title: 'Report-Run-Csv-Settlement',
    description:
      "CSV output for `settlement_report`. Contains settled transactions associated with a Merchant account.\n\nThe first row is a header row with column names. Subsequent rows contain transaction data, one row per transaction.\n\nA partial-settlement is represented by separate `SETTLEMENT` and `REFUND` rows instead of a dedicated type.\n\n:::note\nThe actual response is a raw `text/csv` string. The object schema below is a documentation convention only: OpenAPI's schema language (JSON Schema) describes JSON data shapes and has no native construct for typed CSV columns, so each property here corresponds to a CSV column header rather than a JSON field.\n:::",
  },
)

export const ReportRunCsvCustomSchema = t.Object(
  {
    transaction_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Unique identifier of the ledger transaction in the core settlement system. Matches `transaction_id` in the settlement and payout reports for the same event. Not the same as `payment_id` in the payments report — a payment and its resulting ledger transaction have different UUIDs. Use `order_id` to cross-reference with the payments report.',
      }),
    ),
    related_transaction_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'For refund and chargeback transactions, the ledger transaction ID of the original payment that this transaction reverses. Corresponds to `original_transaction_id` in the payout statement report.',
      }),
    ),
    transaction_description: t.Optional(
      t.String({ description: 'Description of the transaction.' }),
    ),
    order_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Unique identifier of the order. An order is the top-level entity that groups one or more payment attempts against it. `order_id` is consistent across all report types and can be used to cross-reference between the payments report and the settlement or payout reports.',
      }),
    ),
    original_order_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          "For refunds and chargebacks, the order ID of the original payment that this transaction reverses. Refunds and chargebacks create their own order in the system, so `order_id` refers to the refund or chargeback order while `original_order_id` points back to the original payment's order. For settlement transactions, matches `order_id`.",
      }),
    ),
    original_order_ext_ref: t.Optional(
      t.String({
        description: "Merchant's order identifier of the original order for external reference.",
      }),
    ),
    order_description: t.Optional(t.String({ description: 'Description of the order.' })),
    order_channel: t.Optional(
      t.String({
        description:
          'Channel through which the order was created.\n\nThe value depends on the order source and integration. It may reflect platform-specific or externally provided values, so the set of returned values should not be treated as a fixed enum.',
      }),
    ),
    order_customer_note: t.Optional(
      t.String({ description: 'Note added by the customer at the time of the order.' }),
    ),
    order_tip_amount: t.Optional(t.Number({ description: 'Tip amount set at the order level.' })),
    order_created_by: t.Optional(
      t.String({ description: 'Identifier of the user who created the order.' }),
    ),
    payment_initiated_by: t.Optional(
      t.String({ description: 'Identifier of who initiated the payment.' }),
    ),
    order_line_items: t.Optional(
      t.String({ description: 'Line items included in the order, if any.' }),
    ),
    payout_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Unique identifier of the payout that this transaction contributed to. Use to cross-reference with the payout statement report.',
      }),
    ),
    payout_reference: t.Optional(
      t.String({
        description: 'Reference of the payout transfer associated with the transaction.',
      }),
    ),
    invoice_reference: t.Optional(
      t.String({ description: 'Invoice reference associated with the order, if any.' }),
    ),
    dispute_id: t.Optional(
      t.String({ format: 'uuid', description: 'Unique identifier of the dispute, if applicable.' }),
    ),
    account_id: t.Optional(
      t.String({ format: 'uuid', description: 'Unique identifier of the merchant account.' }),
    ),
    account_balance: t.Optional(
      t.Number({ description: 'Account balance at the time of the transaction.' }),
    ),
    started_date: t.Optional(
      t.Date({
        description:
          "Date and time the row's source record was started. For payment rows, this is the payment start timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction start timestamp. This displayed value is separate from the report filter timeframe.",
      }),
    ),
    created_date: t.Optional(t.Date({ description: 'Date and time the order was created.' })),
    updated_date: t.Optional(
      t.Date({
        description:
          "Date and time the row's source record was last updated. For payment rows, this is the payment update timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction update timestamp. This displayed value is separate from the report filter timeframe.",
      }),
    ),
    completed_date: t.Optional(
      t.Date({
        description:
          "Date and time the row's source record was completed. For payment rows, this is the payment completion timestamp. For non-payment rows such as refunds and chargebacks, this is the transaction completion timestamp. This displayed value is separate from the report filter timeframe.",
      }),
    ),
    payment_created_date: t.Optional(
      t.Date({
        description:
          'Payment authorisation or creation timestamp for rows linked to a payment, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) UTC date-time format. Empty for refunds and non-payment-related rows where no payment timestamp applies. This displayed value is separate from the report filter timeframe.',
      }),
    ),
    payment_captured_date: t.Optional(
      t.Date({
        description:
          'Payment capture timestamp for rows linked to a captured payment, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) UTC date-time format. Empty for refunds, non-payment-related rows, or payments not captured. This displayed value is separate from the report filter timeframe.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'SETTLEMENT',
          'RESERVE',
          'REFUND',
          'TOPUP',
          'TOPUP_RETURN',
          'CHARGEBACK',
          'CHARGEBACK_REVERSAL',
          'CREDIT_REIMBURSEMENT',
          'FEE',
          'PAYOUT',
          'TRANSFER',
          'REVOLUT_REFUND',
          'REVOLUT_FEE',
          'WRITE_OFF',
          'CHARGE',
        ],
        {
          description:
            'Type of the transaction.\n\n| Value | Description |\n| ----- | ----------- |\n| `SETTLEMENT` | Settlement of a payment into the merchant balance. |\n| `RESERVE` | Reserve entry holding funds on the merchant balance. |\n| `REFUND` | Refund entry reducing the merchant balance. |\n| `TOPUP` | Balance top-up entry. |\n| `TOPUP_RETURN` | Reversal of a top-up entry. |\n| `CHARGEBACK` | Dispute withdrawal from the merchant balance. |\n| `CHARGEBACK_REVERSAL` | Reversal of a previous chargeback. |\n| `CREDIT_REIMBURSEMENT` | Credit reimbursement entry. |\n| `FEE` | Fee charged against the merchant balance. |\n| `PAYOUT` | Payout-related ledger entry. |\n| `TRANSFER` | Balance transfer entry. |\n| `REVOLUT_REFUND` | Refund-related entry specific to Revolut internal flows. |\n| `REVOLUT_FEE` | Fee-related entry specific to Revolut internal flows. |\n| `WRITE_OFF` | Write-off entry. |\n| `CHARGE` | Charge entry posted to the merchant balance. |',
          default: undefined,
        },
      ),
    ),
    legacy_type: t.Optional(
      t.String({ description: 'Legacy type value for backwards compatibility.' }),
    ),
    state: t.Optional(t.String({ description: 'State of the transaction.' })),
    description: t.Optional(t.String({ description: 'Description of the transaction.' })),
    merchant_order_ext_ref: t.Optional(
      t.String({
        description:
          "Merchant's order reference. The value of the `merchant_order_data.reference` field set when the order was created.",
      }),
    ),
    customer_id: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Unique identifier of the customer related to the order.',
      }),
    ),
    amount: t.Optional(t.Number({ description: 'Total amount of the order.' })),
    currency: t.Optional(
      t.String({
        example: 'GBP',
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the order.',
      }),
    ),
    settlement_amount: t.Optional(
      t.Number({ description: "Total amount settled on the merchant's account." }),
    ),
    settlement_currency: t.Optional(
      t.String({
        example: 'GBP',
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the settled amount.',
      }),
    ),
    exchange_rate: t.Optional(
      t.Number({ description: 'Exchange rate applied if currency conversion occurred.' }),
    ),
    refunded_amount: t.Optional(t.Number({ description: 'Amount refunded for the order.' })),
    statement_descriptor: t.Optional(
      t.String({ description: "Statement descriptor shown on the customer's bank statement." }),
    ),
    tip_amount: t.Optional(t.Number({ description: 'Tip amount included in the transaction.' })),
    surcharge_amount: t.Optional(
      t.Number({
        description:
          'Surcharge amount applied to the transaction. Omitted when no surcharge applies.',
      }),
    ),
    order_surcharge_amount: t.Optional(
      t.Number({ description: 'Surcharge amount set at the order level.' }),
    ),
    terminal_hardware_id: t.Optional(
      t.String({
        description: 'Identifier of the card reader hardware used, for in-person payments.',
      }),
    ),
    customer_name: t.Optional(t.String({ description: 'Name of the customer.' })),
    customer_email: t.Optional(
      t.String({ format: 'email', description: 'Email address of the customer.' }),
    ),
    customer_card_number: t.Optional(
      t.String({
        example: '492942******5709',
        description: 'Masked card number used for the payment.',
      }),
    ),
    customer_card_brand: t.Optional(
      t.String({
        example: 'VISA',
        description:
          'Card brand used for the payment. Derived from BIN data. Example values include `VISA`, `MASTERCARD`, `MASTERCARD_DEBIT`, `MAESTRO`, `AMEX`, `DINERS`, `DISCOVER`, `JCB`.',
      }),
    ),
    customer_card_type: t.Optional(
      t.UnionEnum(['DEBIT', 'CREDIT', 'PREPAID', 'DEFERRED_DEBIT', 'CHARGE'], {
        description:
          'Card funding type.\n\n| Value | Description |\n| ----- | ----------- |\n| `DEBIT` | Debit card. |\n| `CREDIT` | Credit card. |\n| `PREPAID` | Prepaid card. |\n| `DEFERRED_DEBIT` | Deferred debit card. |\n| `CHARGE` | Charge card. |',
        default: undefined,
      }),
    ),
    customer_card_category: t.Optional(
      t.UnionEnum(['consumer', 'commercial'], {
        description:
          'Card commercial category.\n\n| Value | Description |\n| ----- | ----------- |\n| `consumer` | Personal card. |\n| `commercial` | Business or corporate card. |',
        default: undefined,
      }),
    ),
    payment_method: t.Optional(
      t.String({
        example: 'CARD',
        description: 'Payment method the customer used to pay for the order.',
      }),
    ),
    fee_amount: t.Optional(
      t.Number({
        description:
          'Total fee amount applied to the order, aggregated across all fee components (acquiring markup + interchange + scheme fees).',
      }),
    ),
    fee_currency: t.Optional(
      t.String({
        example: 'GBP',
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the total fee.',
      }),
    ),
    processing_fee_amount: t.Optional(
      t.Number({
        description:
          "Acquiring markup fee only — a subset of `fee_amount`. Represents Revolut's service fee, excluding interchange and scheme fees.",
      }),
    ),
    processing_fee_currency: t.Optional(
      t.String({
        example: 'GBP',
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the acquiring markup fee.',
      }),
    ),
    fx_fee_amount: t.Optional(
      t.Number({ description: 'Foreign exchange fee amount, if applicable.' }),
    ),
    fx_fee_currency: t.Optional(
      t.String({
        example: 'GBP',
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the FX fee.',
      }),
    ),
    browser_url: t.Optional(
      t.String({ format: 'uri', description: 'The URL where the customer initiated the payment.' }),
    ),
    beneficiary_name: t.Optional(
      t.String({ description: 'Name of the beneficiary, for bank transfer payments.' }),
    ),
    beneficiary_account_number: t.Optional(
      t.String({ description: 'Account number of the beneficiary, for bank transfer payments.' }),
    ),
    location_id: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Unique identifier of the location related to the transaction.',
      }),
    ),
    location_name: t.Optional(
      t.String({ description: 'Name of the location related to the transaction.' }),
    ),
    order_custom_field_name: t.Optional(
      t.String({ description: 'Name of a custom field set on the order.' }),
    ),
    order_custom_field_value: t.Optional(
      t.String({ description: 'Value of a custom field set on the order.' }),
    ),
    offline_payment_state: t.Optional(
      t.String({ description: 'State of an offline payment, if applicable.' }),
    ),
    order_authorisation_type: t.Optional(
      t.String({
        description: 'Authorisation type of the order, for example `FULL` or `PRE_AUTH`.',
      }),
    ),
  },
  {
    title: 'Report-Run-Csv-Custom',
    description:
      "CSV output for `custom_report` report type. Contains settled and processing transactions with a configurable set of columns.\n\nThe first row is a header row with column names. Subsequent rows contain transaction data, one row per transaction.\n\nThe columns included in the response depend on the `options.columns` list specified in the request. If no columns list was provided, all available columns are included.\n\nCustom metadata columns can also be requested using the `metadata.` prefix, for example `metadata.custom_attribute`.\n\n:::note\nThe actual response is a raw `text/csv` string. The object schema below is a documentation convention only: OpenAPI's schema language (JSON Schema) describes JSON data shapes and has no native construct for typed CSV columns, so each property here corresponds to a CSV column header rather than a JSON field.\n:::",
  },
)

export const ReportRunCsvPaymentsSchema = t.Object(
  {
    payment_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Unique identifier of the payment attempt in the acquiring system. Corresponds to `id` in the IC++ fee breakdown report for the same payment. Not the same as `transaction_id` in the settlement or payout reports — a payment and its resulting ledger transaction have different UUIDs. Use `order_id` to cross-reference with the settlement or payout reports.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['PAYMENT', 'REFUND'], {
        description:
          'Type of the payment.\n\n| Value | Description |\n| ----- | ----------- |\n| `PAYMENT` | A payment attempt made against the order. |\n| `REFUND` | A refund record reversing a previously completed payment. |',
        default: undefined,
      }),
    ),
    description: t.Optional(t.String({ description: 'Description of the payment.' })),
    original_payment_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'For refunds, the acquiring ID of the original payment that this record reverses. Corresponds to `payment_id` on the original payment row. Populated only when `type` is `REFUND`.',
      }),
    ),
    order_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Unique identifier of the order associated with this payment. An order can have multiple payment attempts — for example, a retry after a declined payment. Use `order_id` to cross-reference with the settlement or payout reports.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['COMPLETED', 'FAILED', 'DECLINED', 'CANCELLED', 'PROCESSING'], {
        description:
          'State of the payment.\n\n| Value | Description |\n| ----- | ----------- |\n| `COMPLETED` | The payment completed successfully. |\n| `FAILED` | The payment failed during processing. |\n| `DECLINED` | The payment was rejected by the issuer or payment flow. |\n| `CANCELLED` | The payment was cancelled before completion. |\n| `PROCESSING` | The payment is still being processed. |',
        default: undefined,
      }),
    ),
    reason: t.Optional(
      t.String({
        description:
          'Reason code for a failed or declined payment. Present only when `state` is `FAILED` or `DECLINED`.\n\nExample values: `INSUFFICIENT_FUNDS`, `DO_NOT_HONOUR`, `EXPIRED_CARD`, `INVALID_CVV`, `THREE_DS_CHALLENGE_FAILED`, `SUSPECTED_FRAUD`, `LOST_CARD`, `STOLEN_CARD`, `TECHNICAL_ERROR`.',
      }),
    ),
    amount: t.Optional(t.Number({ description: 'Total amount of the payment.' })),
    currency: t.Optional(
      t.String({
        example: 'GBP',
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the payment.',
      }),
    ),
    surcharge_amount: t.Optional(
      t.Number({
        description:
          'Surcharge amount applied to the payment. Empty when no surcharge applies — this field is empty, not set to `0`.',
      }),
    ),
    tip_amount: t.Optional(
      t.Number({ description: 'Tip amount included in the payment, if any.' }),
    ),
    refunded_amount: t.Optional(t.Number({ description: 'Amount refunded for the payment.' })),
    created_date: t.Optional(t.Date({ description: 'Date and time the payment was created.' })),
    captured_date: t.Optional(
      t.Date({
        description:
          'Date and time the payment was captured, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) UTC date-time format. Empty when the payment has not been captured.',
      }),
    ),
    merchant_order_ext_ref: t.Optional(
      t.String({
        description:
          "Merchant's order reference. The value of the `merchant_order_data.reference` field set when the order was created.",
      }),
    ),
    payment_method: t.Optional(t.String({ example: 'CARD', description: 'Payment method used.' })),
    location_id: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Unique identifier of the location where the payment was made.',
      }),
    ),
    customer_id: t.Optional(
      t.String({ format: 'uuid', description: 'Unique identifier of the customer.' }),
    ),
    customer_card_number: t.Optional(
      t.String({
        example: '492942******5709',
        description: 'Masked card number used for the payment.',
      }),
    ),
    customer_card_country: t.Optional(
      t.String({
        example: 'GB',
        description:
          'Country of the card used for the payment, as an [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.',
      }),
    ),
    customer_card_brand: t.Optional(
      t.String({
        example: 'VISA',
        description:
          'Card brand used for the payment. Derived from BIN data. Example values include `VISA`, `MASTERCARD`, `MASTERCARD_DEBIT`, `MAESTRO`, `AMEX`, `DINERS`, `DISCOVER`, `JCB`.',
      }),
    ),
    customer_card_type: t.Optional(
      t.UnionEnum(['DEBIT', 'CREDIT', 'PREPAID', 'DEFERRED_DEBIT', 'CHARGE'], {
        description:
          'Card funding type.\n\n| Value | Description |\n| ----- | ----------- |\n| `DEBIT` | Debit card. |\n| `CREDIT` | Credit card. |\n| `PREPAID` | Prepaid card. |\n| `DEFERRED_DEBIT` | Deferred debit card. |\n| `CHARGE` | Charge card. |',
        default: undefined,
      }),
    ),
    customer_card_category: t.Optional(
      t.UnionEnum(['consumer', 'commercial'], {
        description:
          'Card commercial category.\n\n| Value | Description |\n| ----- | ----------- |\n| `consumer` | Personal card. |\n| `commercial` | Business or corporate card. |',
        default: undefined,
      }),
    ),
    customer_email: t.Optional(
      t.String({ format: 'email', description: 'Email address of the customer.' }),
    ),
    fee_amount: t.Optional(
      t.Number({
        description:
          'Total fee amount charged for the payment. Omitted for failed and declined payments.',
      }),
    ),
    fee_currency: t.Optional(
      t.String({
        example: 'GBP',
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the fee. Omitted for failed and declined payments.',
      }),
    ),
  },
  {
    title: 'Report-Run-Csv-Payments',
    description:
      "CSV output for `payments_report` report type. Contains all payments including failed and declined ones.\n\nThe first row is a header row with column names. Subsequent rows contain payment data, one row per payment.\n\nFor failed and declined payments, `fee_amount` and `fee_currency` are omitted. For payments made without a card, card-related columns are omitted.\n\n:::note\nThe actual response is a raw `text/csv` string. The object schema below is a documentation convention only: OpenAPI's schema language (JSON Schema) describes JSON data shapes and has no native construct for typed CSV columns, so each property here corresponds to a CSV column header rather than a JSON field.\n:::",
  },
)

export const ReportRunCsvPayoutSchema = t.Object(
  {
    created_date: t.Optional(t.Date({ description: 'Date and time the transaction was created.' })),
    completed_date: t.Optional(
      t.Date({ description: 'Date and time the transaction was completed.' }),
    ),
    payout_affected_date: t.Optional(
      t.Date({ description: 'Date and time the payout was affected by this transaction.' }),
    ),
    affected_payout_amount: t.Optional(
      t.Boolean({
        description:
          'Indicates whether this transaction contributed to the payout amount (`true`) or not (`false`).\n\n:::note\nDespite the name implying a monetary amount, this field is a boolean flag. The payout statement report only includes transactions where `affected_payout_amount` is `true` - transactions that did not affect the payout amount are excluded from the report.\n:::',
      }),
    ),
    transaction_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Unique identifier of the ledger transaction in the core settlement system. Matches `transaction_id` in the settlement report for the same event. Use `order_id` to cross-reference with the payments report.',
      }),
    ),
    order_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Unique identifier of the order associated with this transaction. Use `order_id` to cross-reference with the payments report or settlement report.',
      }),
    ),
    dispute_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Unique identifier of the dispute associated with a chargeback or chargeback reversal transaction. Empty for rows not related to a dispute.',
      }),
    ),
    merchant_order_reference: t.Optional(
      t.String({
        description:
          "Merchant's order reference. The value of the `merchant_order_data.reference` field set when the order was created.",
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'Settlement',
          'Refund',
          'External transfer money return',
          'Topup',
          'Topup Return',
          'Customer dispute - withdrawal',
          'Customer dispute - won',
          'Transfer from linked pocket',
          'Automatic negative balance recovery',
          'Payout',
          'Payout to an external account',
          'Transfer from linked pocket with FX',
          'Payout with FX',
          'Money reserve block',
          'Money reserve unblock',
          'IC++ post-billing fee',
          'Fee refund',
          'Unrecognised transaction',
          'Irreducible balance hold',
        ],
        {
          description:
            'Type of the transaction.\n\n| Value | Description |\n| ----- | ----------- |\n| `Settlement` | Settlement of a payment into the merchant balance. |\n| `Refund` | Refund entry reducing the merchant balance. |\n| `External transfer money return` | Return of an external transfer entry. |\n| `Topup` | Balance top-up entry. |\n| `Topup Return` | Reversal of a top-up entry. |\n| `Customer dispute - withdrawal` | Chargeback or dispute withdrawal from the merchant balance. |\n| `Customer dispute - won` | Reversal of a previous dispute withdrawal. |\n| `Transfer from linked pocket` | Transfer from a linked balance pocket. |\n| `Automatic negative balance recovery` | Automatic recovery entry for a negative balance. |\n| `Payout` | Payout-related ledger entry. |\n| `Payout to an external account` | Transfer of payout funds to an external account. |\n| `Transfer from linked pocket with FX` | Transfer from a linked pocket involving FX conversion. |\n| `Payout with FX` | Payout-related entry involving FX conversion. |\n| `Money reserve block` | Reserve block entry withholding funds. |\n| `Money reserve unblock` | Release of previously blocked reserve funds. |\n| `IC++ post-billing fee` | IC++ fee charged after billing. |\n| `Fee refund` | Reversal of a previously charged fee. |\n| `Unrecognised transaction` | Transaction that does not map to a more specific category. |\n| `Irreducible balance hold` | Temporary hold on the irreducible balance amount during payout processing. Only `PENDING` and `REVERTED` states are possible - this transaction never reaches `COMPLETED` state because it represents a temporary hold, not an actual transfer. |\n\n:::note [Irreducible balance hold lifecycle]\nThese transactions appear in pairs across consecutive payouts:\n\n- A `PENDING` row at payout time represents the current hold. Its `transaction_amount` is negative (funds held).\n- A `REVERTED` row at payout time represents the release of a hold placed at the previous payout. Its `transaction_amount` is positive (funds released).\n\nBoth rows have `affected_payout_amount` set to `true` - the hold directly reduces the payout amount by the irreducible balance amount.\n\nIf the merchant has not configured an irreducible balance, no rows of this type will appear in the report.\n:::',
          default: undefined,
        },
      ),
    ),
    related_icpp_charge_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Unique identifier of the IC++ charge related to the transaction, if applicable.',
      }),
    ),
    transaction_amount: t.Optional(
      t.Number({ description: 'Amount of the transaction in the transaction currency.' }),
    ),
    transaction_currency: t.Optional(
      t.String({
        example: 'GBP',
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the transaction.',
      }),
    ),
    billing_amount: t.Optional(
      t.Number({ description: 'Amount of the transaction in the billing currency.' }),
    ),
    billing_currency: t.Optional(
      t.String({
        example: 'GBP',
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the billing amount.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['COMPLETED', 'PENDING', 'REVERTED', 'DECLINED', 'FAILED'], {
        example: 'COMPLETED',
        description:
          'State of the transaction.\n\n| Value | Description |\n| ----- | ----------- |\n| `COMPLETED` | The transaction has completed successfully. |\n| `PENDING` | The transaction is pending. |\n| `REVERTED` | The transaction has been reverted. Only applicable to `Irreducible balance hold` type transactions - the hold from a previous payout is released. |\n| `DECLINED` | The transaction was declined. Rare - only appears if a declined transaction affected the payout balance. |\n| `FAILED` | The transaction failed. Rare - only appears if a failed transaction affected the payout balance. |\n\n:::note\n`Irreducible balance hold` transactions can only have `PENDING` or `REVERTED` states. They never reach `COMPLETED` state because they represent a temporary hold on funds during the payout process, not an actual transfer.\n:::',
        default: undefined,
      }),
    ),
    original_transaction_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'For refunds and chargebacks, the ledger transaction ID of the original payment that this transaction reverses. Corresponds to `transaction_id` on the original settlement row. \n\n:::note\nPopulated only for reversal-type rows - for example, when `type` is `Refund` or `Customer dispute - withdrawal`.\n:::',
      }),
    ),
    original_transaction_amount: t.Optional(
      t.Number({ description: 'Amount of the original transaction.' }),
    ),
    original_transaction_currency: t.Optional(
      t.String({
        example: 'GBP',
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the original transaction.',
      }),
    ),
    original_order_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          "For refunds and chargebacks, the order ID of the original payment that this transaction reverses. Refunds and chargebacks create their own order in the system, so `order_id` refers to the refund or chargeback order while `original_order_id` points back to the original payment's order. For settlement transactions, matches `order_id`.",
      }),
    ),
    original_order_channel: t.Optional(
      t.String({
        example: 'API',
        description:
          'Channel through which the original order was created.\n\nThe value depends on the original order source and integration. It may reflect platform-specific or externally provided values, so the set of returned values should not be treated as a fixed enum.',
      }),
    ),
    original_merchant_order_reference: t.Optional(
      t.String({
        description:
          "Merchant's order reference for the original order. The value of the `merchant_order_data.reference` field set when the original order was created.",
      }),
    ),
    fee_amount: t.Optional(
      t.Number({ description: 'Total fee amount charged for the transaction.' }),
    ),
    fee_currency: t.Optional(
      t.String({
        example: 'GBP',
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the fee.',
      }),
    ),
    settlement_amount: t.Optional(
      t.Number({ description: "Total amount settled on the merchant's account." }),
    ),
    settlement_currency: t.Optional(
      t.String({
        example: 'GBP',
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the settled amount.',
      }),
    ),
    location_id: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Unique identifier of the location associated with the transaction.',
      }),
    ),
    location_name: t.Optional(
      t.String({ description: 'Name of the location associated with the transaction.' }),
    ),
    submerchant_id: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Unique identifier of the submerchant associated with the transaction.',
      }),
    ),
    payout_transfer_reference: t.Optional(
      t.String({
        description:
          'Reference of the bank transfer for this payout. This value is the same across all rows in the report, as each report covers a single payout.',
      }),
    ),
    payout_total_amount: t.Optional(
      t.Number({
        description:
          'Total amount of this payout. This value is the same across all rows in the report, as each report covers a single payout.',
      }),
    ),
    payout_date: t.Optional(
      t.Date({
        description:
          'Date and time the payout covered by this report was created, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) UTC date-time format. This value is the same across all rows in the report, as each report covers a single payout.',
      }),
    ),
  },
  {
    title: 'Report-Run-Csv-Payout',
    description:
      "CSV output for `payout_statement_report` report type. Contains all transactions that contributed to a specific payout.\n\nThe first row is a header row with column names. Subsequent rows contain transaction data, one row per transaction.\n\n:::note\nThe actual response is a raw `text/csv` string. The object schema below is a documentation convention only: OpenAPI's schema language (JSON Schema) describes JSON data shapes and has no native construct for typed CSV columns, so each property here corresponds to a CSV column header rather than a JSON field.\n:::",
  },
)

export const ReportRunCsvIcppSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Unique identifier of the payment in the acquiring system. Corresponds to `payment_id` in the payments report for the same payment.',
      }),
    ),
    created_at: t.Optional(t.Date({ description: 'Date and time the payment was created.' })),
    operation: t.Optional(
      t.UnionEnum(['SALE', 'REFUND', 'DISPUTE'], {
        description:
          'Type of the IC++ transaction.\n\n| Value | Description |\n| ----- | ----------- |\n| `SALE` | Fee breakdown for a payment sale. |\n| `REFUND` | Fee breakdown for a refund. |\n| `DISPUTE` | Fee breakdown for a dispute-related transaction. |',
        default: undefined,
      }),
    ),
    amount: t.Optional(t.Number({ description: 'Transaction amount.' })),
    currency: t.Optional(
      t.String({
        example: 'GBP',
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the transaction.',
      }),
    ),
    settlement_amount: t.Optional(
      t.Number({ description: "Amount settled on the merchant's account." }),
    ),
    settlement_currency: t.Optional(
      t.String({
        example: 'GBP',
        description:
          'The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the settled amount.',
      }),
    ),
    payment_method: t.Optional(
      t.String({
        example: 'REVOLUT_PAY',
        description:
          'Payment method used. Returns `REVOLUT_PAY` for Revolut Pay, or the card scheme name for card payments.',
      }),
    ),
    card_scheme: t.Optional(t.String({ example: 'VISA', description: 'Card BIN scheme.' })),
    card_funding: t.Optional(t.String({ example: 'DEBIT', description: 'Card funding type.' })),
    order_description: t.Optional(t.String({ description: 'Description of the order.' })),
    order_merchant_external_ref: t.Optional(
      t.String({
        description:
          "Merchant's order reference. The value of the `merchant_order_data.reference` field set when the order was created.",
      }),
    ),
    original_operation_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'For refunds and disputes, the acquiring ID of the original payment. Corresponds to `original_payment_id` in the payments report.',
      }),
    ),
    acquiring_fee_amount: t.Optional(
      t.Number({ description: 'IC++ acquiring markup fee component.' }),
    ),
    card_interchange_fee_amount: t.Optional(
      t.Number({ description: 'Interchange fee component. Omitted for Revolut Pay transactions.' }),
    ),
    card_scheme_fee_amount: t.Optional(
      t.Number({ description: 'Card scheme fee component. Omitted for Revolut Pay transactions.' }),
    ),
    card_type: t.Optional(
      t.UnionEnum(['COMMERCIAL', 'CONSUMER'], {
        description:
          'Card commercial category.\n\n| Value | Description |\n| ----- | ----------- |\n| `COMMERCIAL` | Business or corporate card. |\n| `CONSUMER` | Personal card. |',
        default: undefined,
      }),
    ),
    order_channel: t.Optional(
      t.String({ example: 'API', description: 'Channel through which the order was created.' }),
    ),
    card_country: t.Optional(
      t.String({
        example: 'GB',
        description:
          'Country of the card, as an [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.',
      }),
    ),
  },
  {
    title: 'Report-Run-Csv-Icpp',
    description:
      "CSV output for `icpp_fee_breakdown_report` report type. Contains IC++ fee components broken down per transaction for a specific IC++ charge.\n\nThe first row is a header row with column names. Subsequent rows contain one row per transaction.\n\n`card_interchange_fee_amount` and `card_scheme_fee_amount` are omitted for Revolut Pay transactions.\n\n:::note\nThe actual response is a raw `text/csv` string. The object schema below is a documentation convention only: OpenAPI's schema language (JSON Schema) describes JSON data shapes and has no native construct for typed CSV columns, so each property here corresponds to a CSV column header rather than a JSON field.\n\n`payment_method` in this report returns `REVOLUT_PAY` for Revolut Pay transactions. Other reports use `PAY_WITH_REVOLUT` for the same payment method.\n:::",
  },
)

export const WebhookIdSchema = t.String({
  format: 'uuid',
  title: 'Webhook-Id',
  description: 'The ID of the webhook.',
})

export const WebhookUrlSchema = t.String({
  format: 'uri',
  pattern: '^https?:\\/{2}.+',
  maxLength: 2000,
  title: 'Webhook-Url',
  description:
    "Your webhook's URL to which event notifications will be sent. \n\nMust be a valid HTTP or HTTPS URL, capable of receiving `POST` requests.\n\n:::warning\nRestrictions:\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be either `http` or `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::",
})

export const WebhookEventsSchema = t.Array(
  t.UnionEnum(
    [
      'ORDER_COMPLETED',
      'ORDER_AUTHORISED',
      'ORDER_CANCELLED',
      'ORDER_FAILED',
      'ORDER_INCREMENTAL_AUTHORISATION_AUTHORISED',
      'ORDER_INCREMENTAL_AUTHORISATION_DECLINED',
      'ORDER_INCREMENTAL_AUTHORISATION_FAILED',
      'ORDER_PAYMENT_AUTHENTICATION_CHALLENGED',
      'ORDER_PAYMENT_AUTHENTICATED',
      'ORDER_PAYMENT_AUTHORISATION_STARTED',
      'ORDER_PAYMENT_DECLINED',
      'ORDER_PAYMENT_FAILED',
      'SUBSCRIPTION_INITIATED',
      'SUBSCRIPTION_FINISHED',
      'SUBSCRIPTION_CANCELLED',
      'SUBSCRIPTION_OVERDUE',
      'PAYOUT_INITIATED',
      'PAYOUT_COMPLETED',
      'PAYOUT_FAILED',
      'DISPUTE_ACTION_REQUIRED',
      'DISPUTE_UNDER_REVIEW',
      'DISPUTE_WON',
      'DISPUTE_LOST',
      'DISBURSEMENT_COMPLETED',
      'DISBURSEMENT_DECLINED',
      'DISBURSEMENT_REFUND_COMPLETED',
    ],
    { description: 'The available event types your can listen to.', default: undefined },
  ),
  {
    minItems: 1,
    title: 'Webhook-Events',
    description:
      'List of event types that the webhook is configured to listen to.\n\nEach event is related to status changes of a specific object in the Merchant API:\n\n  | Object | Event types |\n  | --------- | ----------- |\n  | `Order`   | <ul> <li>`ORDER_COMPLETED`</li> <li>`ORDER_AUTHORISED`</li> <li>`ORDER_CANCELLED`</li> <li>`ORDER_FAILED`</li> <li>`ORDER_INCREMENTAL_AUTHORISATION_AUTHORISED`</li> <li>`ORDER_INCREMENTAL_AUTHORISATION_DECLINED`</li> <li>`ORDER_INCREMENTAL_AUTHORISATION_FAILED`</li> </ul> |\n  | `Payment` | <ul> <li>`ORDER_PAYMENT_AUTHENTICATION_CHALLENGED`</li> <li>`ORDER_PAYMENT_AUTHENTICATED`</li> <li>`ORDER_PAYMENT_AUTHORISATION_STARTED`</li> <li>`ORDER_PAYMENT_DECLINED`</li> <li>`ORDER_PAYMENT_FAILED`</li> </ul> |\n  | `Subscription`  | <ul> <li>`SUBSCRIPTION_INITIATED`</li> <li>`SUBSCRIPTION_FINISHED`</li> <li>`SUBSCRIPTION_CANCELLED`</li> <li>`SUBSCRIPTION_OVERDUE`</li></ul> |\n  | `Payout`  | <ul> <li>`PAYOUT_INITIATED`</li> <li>`PAYOUT_COMPLETED`</li> <li>`PAYOUT_FAILED`</li> </ul> |\n  | `Dispute`  | <ul> <li>`DISPUTE_ACTION_REQUIRED`</li> <li>`DISPUTE_UNDER_REVIEW`</li> <li>`DISPUTE_WON`</li> <li>`DISPUTE_LOST`</li></ul> |\n  | `Disbursement`  | <ul> <li>`DISBURSEMENT_COMPLETED`</li> <li>`DISBURSEMENT_DECLINED`</li> </ul> |\n  | `Disbursement refund`  | <ul> <li>`DISBURSEMENT_REFUND_COMPLETED`</li> </ul> |',
  },
)

export const WebhookSigningSecretSchema = t.String({
  title: 'Webhook-Signing-Secret',
  description:
    "The signing secret for the webhook. Use it to verify the signature for the webhook request's payload.",
})

export const WebhookV2Schema = t.Object(
  {
    id: WebhookIdSchema,
    url: WebhookUrlSchema,
    events: WebhookEventsSchema,
    signing_secret: WebhookSigningSecretSchema,
  },
  {
    title: 'Webhook-v2',
    description:
      'A webhook object.\n\nUnlike the legacy API, `signing_secret` is included in all webhook responses, not only on creation.',
  },
)

export const WebhooksSchema = t.Object(
  { webhooks: t.Array(WebhookV2Schema, { maxItems: 10, description: 'List of webhooks.' }) },
  { title: 'Webhooks', description: 'A list of configured webhooks for the merchant.' },
)

export const WebhookCreationSchema = t.Object(
  { url: WebhookUrlSchema, events: WebhookEventsSchema },
  {
    title: 'Webhook-Creation',
    description:
      'Request body for creating or updating a webhook, including the endpoint URL and subscribed events.',
  },
)

export const WebhookUpdateSchema = t.Object(
  { url: t.Optional(WebhookUrlSchema), events: t.Optional(WebhookEventsSchema) },
  {
    title: 'Webhook-Update',
    description:
      'The request body for updating a webhook.\n\nAll fields are optional. Only the fields provided in the request will be updated.',
  },
)

export const SynchronousWebhookSchema = t.Object(
  {
    id: t.String({ format: 'uuid', description: 'The ID of the synchronous webhook object.' }),
    signing_key: t.String({
      pattern: '^swsk_[a-zA-Z0-9]{32}$',
      description:
        'A randomly generated signing key, which can be used by merchants to authenticate requests from Revolut by verifying the signature. For more information, see: [Payload Signature](https://developer.revolut.com/docs/api/merchant#authentication).',
    }),
    url: t.String({
      format: 'uri',
      pattern: '^https:\\/{2}.+',
      maxLength: 2000,
      description:
        'The valid URL of the endpoint, that uses HTTPS URL schema. Revolut sends the shipping address of the customer to this URL for validation.\n\n:::warning\nRestrictions:\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::',
    }),
    event_type: t.Literal('fast_checkout.validate_address', {
      description:
        'Type of event this synchronous webhook is configured for.\n\n:::note\nAt the moment, synchronous webhooks only support address validation events. \n:::',
    }),
    location_id: t.Optional(LocationIdSchema),
  },
  {
    title: 'Synchronous-Webhook',
    description:
      'A synchronous webhook configuration for real-time address validation during fast checkout.',
  },
)

export const SynchronousWebhookCreationSchema = t.Object(
  {
    event_type: t.Literal('fast_checkout.validate_address', {
      description:
        'Type of event this synchronous webhook is configured for.\n\n:::note\nAt the moment, synchronous webhooks only support address validation events. \n:::',
    }),
    url: t.String({
      format: 'uri',
      pattern: '^https:\\/{2}.+',
      maxLength: 2000,
      description:
        'The valid URL of the endpoint, that uses HTTPS URL schema. Revolut sends the shipping address of the customer to this URL for validation.\n\n:::warning\nRestrictions:\n- Must be a valid URI as defined by [RFC 3986](https://datatracker.ietf.org/doc/html/rfc3986)\n- URI scheme is required and must be `https`\n- URI host is required and cannot be `localhost` or an IP address\n- Max length: `2000`\n- Reserved or invalid characters must be percent-encoded (for example, use `%20` instead of a space)\n:::',
    }),
    location_id: t.Optional(LocationIdSchema),
  },
  {
    title: 'Synchronous-Webhook-Creation',
    description:
      'The `SynchronousWebhook` object allows merchants to register endpoints on their backend for receiving predefined event types. Currently, only address validation events are available.\n\nIn addition, merchants can specify locations representing their online stores, enabling them to set up different webhooks for different stores.',
  },
)

export const LocationNameSchema = t.String({
  title: 'Location-Name',
  description:
    "Name of the location. \n\n:::warning\nThe `name` parameter's value must be unique across all locations.\n:::",
})

export const LocationTypeSchema = t.UnionEnum(['online', 'physical'], {
  title: 'Location-Type',
  description:
    'Type of the location.\n\n| Value | Description |\n| ----- | ----------- |\n| `online` | Represents an online store. |\n| `physical` | Represents a physical point of sale. |',
  default: undefined,
})

export const LocationOnlineDetailsSchema = t.Object(
  {
    domain: t.String({
      description: 'Domain address of the location. Required for online locations.',
    }),
  },
  { title: 'Location-Online-Details', description: 'Additional details of the location.' },
)

export const LocationOnlineSchema = t.Object(
  {
    id: LocationIdSchema,
    name: LocationNameSchema,
    type: LocationTypeSchema,
    details: LocationOnlineDetailsSchema,
  },
  {
    title: 'Location-Online',
    description: 'An online merchant location, including its ID, name, type, and details.',
  },
)

export const GeoLocationSchema = t.Object(
  {
    lat: t.Number({
      format: 'double',
      minimum: -90,
      maximum: 90,
      description: 'The latitude of the location, in decimal degrees.',
    }),
    lon: t.Number({
      format: 'double',
      minimum: -180,
      maximum: 180,
      description: 'The longitude of the location, in decimal degrees.',
    }),
  },
  { title: 'Geo-Location', description: 'Coordinates of the location.' },
)

export const DayOpeningHoursSchema = t.Array(
  t.Object({
    from: t.String({
      format: 'time',
      example: '09:00:00',
      description:
        'The local time when the interval begins.\n\n:::note\nThe format is `hh:mm[:ss]`; seconds are optional and must be `00` if provided.\n:::',
    }),
    to: t.String({
      format: 'time',
      example: '18:00:00',
      description:
        'The local time when the interval ends.\n\n:::note\nThe format is `hh:mm[:ss]`; seconds are optional and must be `00` if provided.\n:::',
    }),
  }),
  {
    title: 'Day-Opening-Hours',
    description:
      'A list of one or more time intervals for a single day. \n\nA day can have multiple intervals (e.g., closing for a lunch break).',
  },
)

export const OpeningHoursSchema = t.Object(
  {
    monday: t.Optional(DayOpeningHoursSchema),
    tuesday: t.Optional(DayOpeningHoursSchema),
    wednesday: t.Optional(DayOpeningHoursSchema),
    thursday: t.Optional(DayOpeningHoursSchema),
    friday: t.Optional(DayOpeningHoursSchema),
    saturday: t.Optional(DayOpeningHoursSchema),
    sunday: t.Optional(DayOpeningHoursSchema),
  },
  {
    title: 'Opening-Hours',
    description:
      'An object containing the opening hours for each day of the week.\n\nA day can have multiple intervals (e.g., closing for a lunch break).',
  },
)

export const LocationPhysicalDetailsSchema = t.Object(
  {
    address: AddressV3Schema,
    geo_location: t.Optional(GeoLocationSchema),
    opening_hours: OpeningHoursSchema,
  },
  {
    title: 'Location-Physical-Details',
    description:
      'Additional details of a physical location, as returned in API responses.\n\n:::note\nThe `geo_location` field may be absent for locations created outside the API, for example in the Revolut Dashboard.\n:::',
  },
)

export const LocationPhysicalSchema = t.Object(
  {
    id: LocationIdSchema,
    name: LocationNameSchema,
    type: LocationTypeSchema,
    details: LocationPhysicalDetailsSchema,
  },
  {
    title: 'Location-Physical',
    description: 'A physical merchant location, including its ID, name, type, and details.',
  },
)

export const LocationSchema = t.Union([LocationOnlineSchema, LocationPhysicalSchema], {
  title: 'Location',
  description: 'Location object represents merchant locations depending on type.',
})

export const LocationCreationOnlineSchema = t.Object(
  { name: LocationNameSchema, type: LocationTypeSchema, details: LocationOnlineDetailsSchema },
  {
    title: 'Location-Creation-Online',
    description: 'Request body for creating an online merchant location.',
  },
)

export const LocationCreationPhysicalDetailsSchema = t.Object(
  { address: AddressV3Schema, geo_location: GeoLocationSchema, opening_hours: OpeningHoursSchema },
  {
    title: 'Location-Creation-Physical-Details',
    description: 'Additional details of the physical location to create. All fields are required.',
  },
)

export const LocationCreationPhysicalSchema = t.Object(
  {
    name: LocationNameSchema,
    type: LocationTypeSchema,
    details: LocationCreationPhysicalDetailsSchema,
  },
  {
    title: 'Location-Creation-Physical',
    description: 'Request body for creating a physical merchant location.',
  },
)

export const LocationCreationSchema = t.Union(
  [LocationCreationOnlineSchema, LocationCreationPhysicalSchema],
  {
    title: 'Location-Creation',
    description:
      'Request body for creating a location. The structure of the `details` object depends on the `type` of the location.',
  },
)

export const LocationUpdateOnlineDetailsSchema = t.Object(
  { domain: t.Optional(t.String({ description: 'Domain address of the location.' })) },
  {
    title: 'Location-Update-Online-Details',
    description:
      'Additional details of the online location to update. Only the fields provided in the request are updated; any omitted fields retain their current values.',
  },
)

export const LocationUpdateOnlineSchema = t.Object(
  {
    name: t.Optional(LocationNameSchema),
    type: t.Literal('online', { description: 'Type of the location to update.' }),
    details: t.Optional(LocationUpdateOnlineDetailsSchema),
  },
  {
    title: 'Location-Update-Online',
    description: 'Request body for updating an online merchant location.',
  },
)

export const LocationUpdatePhysicalDetailsSchema = t.Object(
  {
    address: t.Optional(AddressV3Schema),
    geo_location: t.Optional(GeoLocationSchema),
    opening_hours: t.Optional(OpeningHoursSchema),
  },
  {
    title: 'Location-Update-Physical-Details',
    description:
      'Additional details of the physical location to update. Only the fields provided in the request are updated; any omitted fields retain their current values.\n\nEach provided object replaces the stored value in full. For example, an `opening_hours` update replaces the complete weekly schedule; days not included in the request are removed.',
  },
)

export const LocationUpdatePhysicalSchema = t.Object(
  {
    name: t.Optional(LocationNameSchema),
    type: t.Literal('physical', { description: 'Type of the location to update.' }),
    details: t.Optional(LocationUpdatePhysicalDetailsSchema),
  },
  {
    title: 'Location-Update-Physical',
    description: 'Request body for updating a physical merchant location.',
  },
)

export const LocationUpdateSchema = t.Union(
  [LocationUpdateOnlineSchema, LocationUpdatePhysicalSchema],
  {
    title: 'Location-Update',
    description:
      'Request body for updating a location. The structure of the `details` object depends on the `type` of the location.',
  },
)

export const TerminalOperationModeSchema = t.UnionEnum(['pos', 'payment_acceptance'], {
  title: 'Terminal-Operation-Mode',
  description:
    'The operation mode of the terminal.\n\n  | Value | Description |\n|-------|-------------|\n| `pos` | Returns only terminals in Pay at Counter mode |\n| `payment_acceptance` | Returns only terminals in standard checkout mode |',
  default: undefined,
})

export const TerminalIdSchema = t.String({
  format: 'uuid',
  title: 'Terminal-Id',
  description: 'The unique identifier of the terminal.',
})

export const TerminalNameSchema = t.String({
  title: 'Terminal-Name',
  description: 'The name of the terminal device.',
})

export const TerminalTypeSchema = t.UnionEnum(
  ['youtransactor_ucube_touch', 'newland_n950', 'newland_n750', 'newland_r25p'],
  {
    title: 'Terminal-Type',
    description: 'The hardware type/model of the terminal device.',
    default: undefined,
  },
)

export const TerminalSerialNumberSchema = t.String({
  example: 'RT-00123456',
  title: 'Terminal-Serial-Number',
  description: 'The serial number of the terminal device.',
})

export const TerminalBatteryLevelSchema = t.Integer({
  minimum: 0,
  maximum: 100,
  title: 'Terminal-Battery-Level',
  description: 'The current battery level of the terminal as a percentage (0-100).',
})

export const TerminalOnlineSchema = t.Boolean({
  title: 'Terminal-Online',
  description:
    'Indicates whether the terminal is currently online and connected.\n\n| Value | Description |\n|-------|-------------|\n| `true` | Terminal is online and available |\n| `false` | Terminal is offline |',
})

export const TerminalLastOnlineAtSchema = t.Date({
  title: 'Terminal-Last-Online-At',
  description: 'The date and time when the terminal was last seen online.',
})

export const TerminalDeviceIdSchema = t.String({
  format: 'uuid',
  title: 'Terminal-Device-Id',
  description:
    'The unique identifier of the Revolut app installed on the terminal, assigned during device pairing. Only returned for Newland terminal types.',
})

export const TerminalSchema = t.Object(
  {
    id: TerminalIdSchema,
    name: t.Optional(TerminalNameSchema),
    type: TerminalTypeSchema,
    serial_number: TerminalSerialNumberSchema,
    battery_level: t.Optional(TerminalBatteryLevelSchema),
    online: TerminalOnlineSchema,
    last_online_at: t.Optional(TerminalLastOnlineAtSchema),
    device_id: t.Optional(TerminalDeviceIdSchema),
  },
  { title: 'Terminal', description: 'Represents a Revolut Terminal device.' },
)

export const TerminalsSchema = t.Array(TerminalSchema, {
  title: 'Terminals',
  description: 'List of terminal devices.',
})

export const TerminalsResponseSchema = t.Object(
  { terminals: TerminalsSchema },
  { title: 'Terminals-Response', description: 'Response containing a list of terminals.' },
)

export const PaymentIntentAmountSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  title: 'Payment-Intent-Amount',
  description:
    'The payment amount expressed in minor currency units, according to the [ISO 4217 standard](https://en.wikipedia.org/wiki/ISO_4217). For example, `7034` in `EUR` corresponds to €70.34.\n\n:::info\nConversion between major and minor units varies by currency. For instance, `100` minor units equal £1.00 in `GBP`, whereas in `ISK` they represent 100 units. For more details, see the [ISO 4217 standard](https://en.wikipedia.org/wiki/ISO_4217).\n:::',
})

export const PaymentIntentCreationSchema = t.Object(
  { amount: PaymentIntentAmountSchema, terminal_id: TerminalIdSchema },
  {
    title: 'Payment-Intent-Creation',
    description: 'Request body for creating a payment intent to push to a terminal.',
  },
)

export const PaymentIntentIdSchema = t.String({
  format: 'uuid',
  title: 'Payment-Intent-Id',
  description: 'The unique identifier of the payment intent.',
})

export const PaymentIntentStateSchema = t.UnionEnum(
  ['pending', 'processing', 'completed', 'cancelled', 'failed'],
  {
    title: 'Payment-Intent-State',
    description:
      'The current state of the payment intent.\n\n| State | Description |\n|-------|-------------|\n| `pending` | Payment intent created and sent to terminal, customer has not yet started interacting |\n| `processing` | Customer is actively interacting with the terminal (e.g., inserting card, entering PIN) |\n| `completed` | Payment authorization is complete, includes a `payment_id` in the response |\n| `cancelled` | Payment intent was cancelled (by system or customer) |\n| `failed` | Payment intent failed due to technical issues (timeout, terminal unavailable, network error) |',
    default: undefined,
  },
)

export const PaymentIntentSchema = t.Object(
  {
    id: PaymentIntentIdSchema,
    state: PaymentIntentStateSchema,
    terminal_id: TerminalIdSchema,
    order_id: OrderIdSchema,
    payment_id: t.Optional(PaymentIdSchema),
    amount: PaymentIntentAmountSchema,
    currency: CurrencySchema,
    created_at: t.Date({ description: 'The date and time the payment intent was created.' }),
    updated_at: t.Date({ description: 'The date and time the payment intent was last updated.' }),
  },
  {
    title: 'Payment-Intent',
    description:
      'Represents a payment intent that has been pushed to a Revolut Terminal device.\n\nWhen the payment intent reaches `completed` state, it includes a `payment_id` that can be used to [retrieve the final payment status](https://developer.revolut.com/docs/api/merchant#retrieve-payment-details).',
  },
)

export const WebhookCallbackEventSchema = t.UnionEnum(
  [
    'ORDER_COMPLETED',
    'ORDER_AUTHORISED',
    'ORDER_CANCELLED',
    'ORDER_FAILED',
    'ORDER_INCREMENTAL_AUTHORISATION_AUTHORISED',
    'ORDER_INCREMENTAL_AUTHORISATION_DECLINED',
    'ORDER_INCREMENTAL_AUTHORISATION_FAILED',
    'ORDER_PAYMENT_AUTHENTICATION_CHALLENGED',
    'ORDER_PAYMENT_AUTHENTICATED',
    'ORDER_PAYMENT_AUTHORISATION_STARTED',
    'ORDER_PAYMENT_DECLINED',
    'ORDER_PAYMENT_FAILED',
    'SUBSCRIPTION_INITIATED',
    'SUBSCRIPTION_FINISHED',
    'SUBSCRIPTION_CANCELLED',
    'SUBSCRIPTION_OVERDUE',
    'PAYOUT_INITIATED',
    'PAYOUT_COMPLETED',
    'PAYOUT_FAILED',
    'DISPUTE_ACTION_REQUIRED',
    'DISPUTE_UNDER_REVIEW',
    'DISPUTE_WON',
    'DISPUTE_LOST',
    'DISBURSEMENT_COMPLETED',
    'DISBURSEMENT_DECLINED',
    'DISBURSEMENT_REFUND_COMPLETED',
  ],
  {
    title: 'Webhook-Callback-Event',
    description:
      "The event type of the webhook notification that's sent by Revolut to your webhook URL.\n\nEach event is related to status changes of a specific object in the Merchant API:\n\n  | Object | Event types |\n  | --------- | ----------- |\n  | `Order`   | <ul> <li>`ORDER_COMPLETED`</li> <li>`ORDER_AUTHORISED`</li> <li>`ORDER_CANCELLED`</li> <li>`ORDER_FAILED`</li> <li>`ORDER_INCREMENTAL_AUTHORISATION_AUTHORISED`</li> <li>`ORDER_INCREMENTAL_AUTHORISATION_DECLINED`</li> <li>`ORDER_INCREMENTAL_AUTHORISATION_FAILED`</li> </ul> |\n  | `Payment` | <ul> <li>`ORDER_PAYMENT_AUTHENTICATION_CHALLENGED`</li> <li>`ORDER_PAYMENT_AUTHENTICATED`</li> <li>`ORDER_PAYMENT_AUTHORISATION_STARTED`</li> <li>`ORDER_PAYMENT_DECLINED`</li> <li>`ORDER_PAYMENT_FAILED`</li> </ul> |\n  | `Subscription`  | <ul> <li>`SUBSCRIPTION_INITIATED`</li> <li>`SUBSCRIPTION_FINISHED`</li> <li>`SUBSCRIPTION_CANCELLED`</li> <li>`SUBSCRIPTION_OVERDUE`</li></ul> |\n  | `Payout`  | <ul> <li>`PAYOUT_INITIATED`</li> <li>`PAYOUT_COMPLETED`</li> <li>`PAYOUT_FAILED`</li> </ul> |\n  | `Dispute`  | <ul> <li>`DISPUTE_ACTION_REQUIRED`</li> <li>`DISPUTE_UNDER_REVIEW`</li> <li>`DISPUTE_WON`</li> <li>`DISPUTE_LOST`</li></ul> |\n  | `Disbursement`  | <ul> <li>`DISBURSEMENT_COMPLETED`</li> <li>`DISBURSEMENT_DECLINED`</li> </ul> |\n  | `Disbursement refund`  | <ul> <li>`DISBURSEMENT_REFUND_COMPLETED`</li> </ul> |",
    default: undefined,
  },
)

export const WebhookOrderEventSchema = t.Object(
  {
    event: WebhookCallbackEventSchema,
    order_id: t.String({
      format: 'uuid',
      description: 'The ID of the order the event is related to.',
    }),
    merchant_order_ext_ref: t.Optional(
      t.String({
        description:
          'The information sent during order creation in the\n`merchant_order_data.reference` field.',
      }),
    ),
    incremental_authorisation_ext_reference: t.Optional(
      t.String({
        description:
          'The reference sent in the `reference` field of the [Increment authorisation](https://developer.revolut.com/docs/api/merchant#increment-authorisation) request. Only present for incremental authorisation events.',
      }),
    ),
  },
  {
    title: 'Webhook-Order-Event',
    description:
      'A webhook event payload for order-related events, including the order ID and optional reference fields.',
  },
)

export const WebhookSubscriptionEventSchema = t.Object(
  {
    event: WebhookCallbackEventSchema,
    subscription_id: t.String({
      format: 'uuid',
      description: 'The ID of the subscription the event is related to.',
    }),
    external_reference: t.Optional(
      t.String({
        description:
          'The information sent in the `external_reference` field of the [Create a subscription](https://developer.revolut.com/docs/api/merchant#create-subscription) request.',
      }),
    ),
  },
  {
    title: 'Webhook-Subscription-Event',
    description:
      'A webhook event payload for subscription-related events, including the subscription ID and external reference.',
  },
)

export const WebhookPayoutEventSchema = t.Object(
  {
    event: WebhookCallbackEventSchema,
    payout_id: t.String({
      format: 'uuid',
      description: 'The ID of the payout the event is related to.',
    }),
  },
  {
    title: 'Webhook-Payout-Event',
    description: 'A webhook event payload for payout-related events, including the payout ID.',
  },
)

export const WebhookDisputeEventSchema = t.Object(
  {
    event: WebhookCallbackEventSchema,
    dispute_id: t.String({
      format: 'uuid',
      description: 'The ID of the dispute the event is related to.',
    }),
  },
  {
    title: 'Webhook-Dispute-Event',
    description: 'A webhook event payload for dispute-related events, including the dispute ID.',
  },
)

export const DisbursementReferenceSchema = t.String({
  maxLength: 200,
  title: 'Disbursement-Reference',
  description:
    'A custom reference for the disbursement, useful for reconciliation. For example, a withdrawal ID from your system.',
})

export const WebhookDisbursementEventSchema = t.Object(
  {
    event: WebhookCallbackEventSchema,
    id: t.String({
      format: 'uuid',
      description: 'The ID of the disbursement the event is related to.',
    }),
    reference: t.Optional(DisbursementReferenceSchema),
  },
  {
    title: 'Webhook-Disbursement-Event',
    description:
      'A webhook event payload for disbursement-related events, including the disbursement ID.',
  },
)

export const WebhookDisbursementRefundEventSchema = t.Object(
  {
    event: WebhookCallbackEventSchema,
    id: t.String({
      format: 'uuid',
      description: 'The ID of the disbursement refund the event is related to.',
    }),
    original_disbursement_id: t.String({
      format: 'uuid',
      description: 'The ID of the disbursement that was refunded.',
    }),
    original_reference: t.Optional(DisbursementReferenceSchema),
  },
  {
    title: 'Webhook-Disbursement-Refund-Event',
    description:
      'A webhook event payload for disbursement-refund-related events, including the disbursement refund ID.',
  },
)
