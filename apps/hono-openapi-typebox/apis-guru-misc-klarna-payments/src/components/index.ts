import { Type, type Static } from 'typebox'

export const AuthorizedPaymentMethodSchema = Type.Object(
  {
    number_of_days: Type.Optional(Type.Integer()),
    number_of_installments: Type.Optional(Type.Integer()),
    type: Type.Union([
      Type.Literal('invoice'),
      Type.Literal('fixed_amount'),
      Type.Literal('base_account'),
      Type.Literal('direct_debit'),
      Type.Literal('direct_bank_transfer'),
      Type.Literal('b2b_invoice'),
      Type.Literal('card'),
      Type.Literal('slice_it_by_card'),
      Type.Literal('pay_later_by_card'),
      Type.Literal('pay_by_card'),
      Type.Literal('fixed_sum_credit'),
    ]),
  },
  { ref: 'authorized_payment_method' },
)

export type AuthorizedPaymentMethod = Static<typeof AuthorizedPaymentMethodSchema>

export const ErrorV2Schema = Type.Object(
  {
    authorized_payment_method: Type.Optional(AuthorizedPaymentMethodSchema),
    correlation_id: Type.Optional(Type.String()),
    error_code: Type.Optional(Type.String()),
    error_messages: Type.Optional(Type.Array(Type.String())),
    fraud_status: Type.Optional(Type.String()),
    reason: Type.Optional(Type.String()),
  },
  { ref: 'ErrorV2' },
)

export type ErrorV2 = Static<typeof ErrorV2Schema>

export const AddressSchema = Type.Object(
  {
    attention: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 99,
        description: '‘Attn.’ (if applicable). Only applicable for B2B customers.',
        examples: ['Attn'],
      }),
    ),
    city: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 99,
        description: 'Customer’s city.',
        examples: ['London'],
      }),
    ),
    country: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z]{2,2}$',
        description:
          'Customer’s country. This value overrides the purchase country if they are different. Should follow the standard of ISO 3166 alpha-2. E.g. GB, US, DE, SE.',
        examples: ['GB'],
      }),
    ),
    email: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 99,
        description: 'Customer’s email address.',
        examples: ['test.sam@test.com'],
      }),
    ),
    family_name: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 99,
        description:
          "Customers family name in UTF-8 encoding.\nCannot be only numbers, must be more than 1 character.\nAllowed special characters: -'’.\nMore information can be found [in this link](https://docs.klarna.com/klarna-payments/in-depth-knowledge/customer-data-requirements/#details-needed-per-market)",
        examples: ['Andersson'],
      }),
    ),
    given_name: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 99,
        description:
          "Customers given name in UTF-8 encoding.\nCannot be only numbers, must be more than 1 character.\nAllowed special characters: -'’.\nMore information can be found [in this link](https://docs.klarna.com/klarna-payments/in-depth-knowledge/customer-data-requirements/#details-needed-per-market)",
        examples: ['Adam'],
      }),
    ),
    organization_name: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 99,
        description: 'Organization name (if applicable). Only applicable for B2B customers.',
      }),
    ),
    phone: Type.Optional(
      Type.String({
        minLength: 5,
        maxLength: 99,
        description: 'Phone number. Preferably a mobile phone number.',
        examples: ['+44795465131'],
      }),
    ),
    postal_code: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 10,
        description:
          'Customer’s postal code. Validation according to Universal Postal Union addressing systems.\nE.g. 12345, W1G OPW.',
        examples: ['W1G 0PW'],
      }),
    ),
    region: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 99,
        description:
          'Customer’s region or state - Mandatory for US and AU market. Validations according to ISO 3166-2 format, e.g. OH, NJ, etc.',
        examples: ['OH'],
      }),
    ),
    street_address: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 99,
        description:
          'Customer’s street address. Regional formatting is required, as follows:\nUK/US/FR: 33 Cavendish Square\nRest of EU: De Ruijterkade 7',
        examples: ['33 Cavendish Square'],
      }),
    ),
    street_address2: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 99,
        description: 'Customer’s street address. Second Line. ',
        examples: ['Floor 22 / Flat 2'],
      }),
    ),
    title: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 20,
        description:
          'Customer’s Title. Allowed values per country:\nUK - "Mr", "Ms"\nDE - "Herr", "Frau"\nAT: "Herr, "Frau"\nCH: de-CH: "Herr, "Frau" it-CH: "Sig.", "Sig.ra" fr-CH: "M", "Mme" \nBE: "Dhr.", "Mevr."\nNL: "Dhr.", "Mevr."',
        examples: ['Mr.'],
      }),
    ),
  },
  { ref: 'address' },
)

export type Address = Static<typeof AddressSchema>

export const AssetUrlsSchema = Type.Object(
  {
    descriptive: Type.Optional(
      Type.String({
        description:
          'URL of the descriptive asset. Using this dynamic asset will make sure that any copy update of Klarna will automatically be propagated.',
        examples: ['https://x.klarnacdn.net/payment-method/assets/badges/generic/klarna.svg'],
      }),
    ),
    standard: Type.Optional(
      Type.String({
        description:
          'URL of the standard asset. Using this dynamic asset will make sure that any copy update of Klarna will automatically be propagated.',
        examples: ['https://x.klarnacdn.net/payment-method/assets/badges/generic/klarna.svg'],
      }),
    ),
  },
  { ref: 'asset_urls' },
)

export type AssetUrls = Static<typeof AssetUrlsSchema>

export const AttachmentSchema = Type.Object(
  {
    body: Type.String({
      description:
        'The content of the extra merchant data should be presented as a string inside this property. The body should be an object containing any of the keys and sub-objects described below serialized to JSON. More information on that object can be found [here](https://developers.klarna.com/api/#attachment-schema).',
      examples: [
        '{"customer_account_info":[{"unique_account_identifier":"test@gmail.com","account_registration_date":"2017-02-13T10:49:20Z","account_last_modified":"2019-03-13T11:45:27Z"}]}',
      ],
    }),
    content_type: Type.String({
      description:
        'The content type of the body. It is usually represented as "application/vnd.klarna.internal.emd-v2+json"',
      examples: ['application/vnd.klarna.internal.emd-v2+json'],
    }),
  },
  { ref: 'attachment' },
)

export type Attachment = Static<typeof AttachmentSchema>

export const CustomerSchema = Type.Object(
  {
    date_of_birth: Type.Optional(
      Type.String({
        description: 'Customer’s date of birth. The format is ‘yyyy-mm-dd’',
        examples: ['1978-12-31'],
      }),
    ),
    gender: Type.Optional(
      Type.String({ description: 'Customer’s gender - ‘male’ or ‘female’', examples: ['male'] }),
    ),
    last_four_ssn: Type.Optional(
      Type.String({
        pattern: '^([0-9]{4}|[0-9]{9})$',
        description:
          "Last four digits of the customer's social security number. This value is available for US customers.",
      }),
    ),
    national_identification_number: Type.Optional(
      Type.String({
        description:
          "The customer's national identification number. This value is available for EU customers utilizing national identification numbers.",
      }),
    ),
    organization_entity_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('LIMITED_COMPANY'),
          Type.Literal('PUBLIC_LIMITED_COMPANY'),
          Type.Literal('ENTREPRENEURIAL_COMPANY'),
          Type.Literal('LIMITED_PARTNERSHIP_LIMITED_COMPANY'),
          Type.Literal('LIMITED_PARTNERSHIP'),
          Type.Literal('GENERAL_PARTNERSHIP'),
          Type.Literal('REGISTERED_SOLE_TRADER'),
          Type.Literal('SOLE_TRADER'),
          Type.Literal('CIVIL_LAW_PARTNERSHIP'),
          Type.Literal('PUBLIC_INSTITUTION'),
          Type.Literal('OTHER'),
        ],
        { description: 'Organization entity type. Only applicable for B2B customers.' },
      ),
    ),
    organization_registration_id: Type.Optional(
      Type.String({
        description: 'Organization registration id. Only applicable for B2B customers.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'Customer’s Title. Allowed values per country:\nUK - "Mr", "Ms"\nDE - "Herr", "Frau"\nAT: "Herr, "Frau"\nCH: de-CH: "Herr, "Frau" it-CH: "Sig.", "Sig.ra" fr-CH: "M", "Mme" \nBE: "Dhr.", "Mevr."\nNL: "Dhr.", "Mevr."',
        examples: ['Mr.'],
      }),
    ),
    type: Type.Optional(
      Type.String({
        pattern: '^(person|organization)$',
        description:
          'Type of customer in the session. If nothing is added, a B2C session will be the default. If it is a b2b-session, you should enter organization to trigger a B2B session.',
        examples: ['organization'],
      }),
    ),
    vat_id: Type.Optional(
      Type.String({ description: 'VAT ID. Only applicable for B2B customers.' }),
    ),
  },
  { ref: 'customer' },
)

export type Customer = Static<typeof CustomerSchema>

export const MerchantUrlsSchema = Type.Object(
  {
    authorization: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 2000,
        description:
          'URL for receiving the authorization token when payment is completed. Used for Authorization Callback.',
        examples: ['https://www.example-url.com/authorization'],
      }),
    ),
    confirmation: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 2000,
        description:
          'URL of the merchant confirmation page. The consumer will be redirected back to the confirmation page if the consumer is sent to the redirect URL after placing the order. Insert {session.id} and/or {order.id} as placeholder to connect either of those IDs to the URL(max 2000 characters).',
        examples: ['https://www.example-url.com/confirmation'],
      }),
    ),
    notification: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 2000,
        description:
          'URL for notifications on pending orders. Insert {session.id} and/or {order.id} as placeholder to connect either of those IDs to the URL (max 2000 characters).',
        examples: ['https://www.example-url.com/notification'],
      }),
    ),
    push: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 2000,
        description:
          'URL that will be requested when an order is completed. Should be different than checkout and confirmation URLs. Insert {session.id} and/or {order.id} as placeholder to connect either of those IDs to the URL (max 2000 characters).',
        examples: ['https://www.example-url.com/push'],
      }),
    ),
  },
  { ref: 'merchant_urls' },
)

export type MerchantUrls = Static<typeof MerchantUrlsSchema>

export const ProductIdentifiersSchema = Type.Object(
  {
    brand: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 70,
        description:
          "The product's brand name as generally recognized by consumers. If no brand is available for a product, do not supply any value.",
        examples: ['shoe-brand'],
      }),
    ),
    category_path: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 750,
        description:
          "The product's category path as used in the merchant's webshop. Include the full and most detailed category and separate the segments with ' > '",
        examples: ['Shoes > Running'],
      }),
    ),
    color: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 64,
        description: 'Color to be shown to the end customer (max 64 characters).',
        examples: ['white'],
      }),
    ),
    global_trade_item_number: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 50,
        description:
          "The product's Global Trade Item Number (GTIN). Common types of GTIN are EAN, ISBN or UPC. Exclude dashes and spaces, where possible",
        examples: ['4912345678904'],
      }),
    ),
    manufacturer_part_number: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 70,
        description:
          "The product's Manufacturer Part Number (MPN), which - together with the brand - uniquely identifies a product. Only submit MPNs assigned by a manufacturer and use the most specific MPN possible",
        examples: ['AD6654412-334.22'],
      }),
    ),
    size: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 64,
        description: 'Size to be shown to the end customer (max 64 characters).',
        examples: ['small'],
      }),
    ),
  },
  { ref: 'product_identifiers' },
)

export type ProductIdentifiers = Static<typeof ProductIdentifiersSchema>

export const SubscriptionSchema = Type.Object(
  {
    interval: Type.Union(
      [Type.Literal('DAY'), Type.Literal('WEEK'), Type.Literal('MONTH'), Type.Literal('YEAR')],
      { description: 'The cadence unit for this.' },
    ),
    interval_count: Type.Integer({ minimum: 1, description: 'The number of intervals' }),
    name: Type.String({
      minLength: 1,
      maxLength: 255,
      description: 'The name of the subscription product',
    }),
  },
  { ref: 'subscription' },
)

export type Subscription = Static<typeof SubscriptionSchema>

export const OrderLineSchema = Type.Object(
  {
    image_url: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 1024,
        description:
          "URL to an image that can be later embedded in communications between Klarna and the customer. (max 1024 characters).\n A minimum of 250x250 px resolution is recommended for the image to look good in the Klarna app, and below 50x50 px won't even show. We recommend using a good sized image (650x650 px or more), however the file size must not exceed 12MB.",
        examples: ['https://www.exampleobjects.com/logo.png'],
      }),
    ),
    merchant_data: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 1024,
        description:
          "Used for storing merchant's internal order number or other reference. Pass through field. (max 1024 characters)",
        examples: [
          '{"customer_account_info":[{"unique_account_identifier":"test@gmail.com","account_registration_date":"2017-02-13T10:49:20Z","account_last_modified":"2019-03-13T11:45:27Z"}]}',
        ],
      }),
    ),
    name: Type.String({
      minLength: 1,
      maxLength: 255,
      description: 'Descriptive name of the order line item.',
      examples: ['Running shoe'],
    }),
    product_identifiers: Type.Optional(ProductIdentifiersSchema),
    product_url: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 1024,
        description:
          'URL to the product in the merchant’s webshop that can be later used in communications between Klarna and the customer. (max 1024 characters)',
        examples: ['https://.../AD6654412.html'],
      }),
    ),
    quantity: Type.Integer({
      minimum: 0,
      description: 'Quantity of the order line item. Must be a non-negative number.',
      examples: [1],
    }),
    quantity_unit: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 8,
        description:
          'Unit used to describe the quantity, e.g. kg, pcs, etc. If defined the value has to be 1-8 characters.',
        examples: ['pcs'],
      }),
    ),
    reference: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 256,
        description: 'Client facing article number, SKU or similar. Max length is 256 characters.',
        examples: ['AD6654412'],
      }),
    ),
    subscription: Type.Optional(SubscriptionSchema),
    tax_rate: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 10000,
        description:
          'Tax rate of the order line. Non-negative value. The percentage value is represented with two implicit decimals. I.e 1900 = 19%.',
        examples: [1900],
      }),
    ),
    total_amount: Type.Integer({
      maximum: 100000000,
      description:
        'Total amount of the order line. Must be defined as minor units. Includes tax and discount. Eg: 2500=25 euros\nValue = (quantity x unit_price) - total_discount_amount. \n(max value: 100000000)',
      examples: [2500],
    }),
    total_discount_amount: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'Non-negative minor units. Includes tax. Eg: 500=5 euros',
        examples: [500],
      }),
    ),
    total_tax_amount: Type.Optional(
      Type.Integer({
        description:
          'Total tax amount of the order line. Must be within ±1 of total_amount - total_amount 10000 / (10000 + tax_rate). Negative when type is discount.',
        examples: [475],
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Type of the order line item. The possible values are:\n\nphysical\ndiscount\nshipping_fee\nsales_tax\ndigital\ngift_card\nstore_credit\nsurcharge',
        examples: ['physical'],
      }),
    ),
    unit_price: Type.Integer({
      maximum: 100000000,
      description:
        'Price for a single unit of the order line. Must be defined as minor units. Includes tax, excludes discount. (max value: 100000000)',
      examples: [2500],
    }),
  },
  { ref: 'order_line' },
)

export type OrderLine = Static<typeof OrderLineSchema>

export const PaymentMethodCategorySchema = Type.Object(
  {
    asset_urls: Type.Optional(AssetUrlsSchema),
    identifier: Type.Optional(
      Type.String({
        description:
          'ID of the payment method category to be used while loading the widget later.\nThe possible values are:<ul><li>klarna</li><li>pay_later</li><li>pay_now</li><li>pay_over_time</li><li>direct_bank_transfer</li><li>direct_debit</li></ul>',
        examples: ['klarna'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the payment method category. These names are dynamic depending on what payment method is in the category. Using this dynamic asset will make sure that any copy update of Klarna will automatically be propagated, or any updates of included payment methods by you.',
        examples: ['Pay with Klarna'],
      }),
    ),
  },
  { ref: 'payment_method_category' },
)

export type PaymentMethodCategory = Static<typeof PaymentMethodCategorySchema>

export const CreateOrderRequestSchema = Type.Object(
  {
    authorization_token: Type.Optional(
      Type.String({ description: 'Authorization token.', readOnly: true }),
    ),
    auto_capture: Type.Optional(
      Type.Boolean({ description: 'Allow merchant to trigger auto capturing.', default: false }),
    ),
    billing_address: Type.Optional(AddressSchema),
    custom_payment_method_ids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Promo codes - The array could be used to define which of the configured payment options within a payment category (pay_later, pay_over_time, etc.) should be shown for this purchase. Discuss with the delivery manager to know about the promo codes that will be configured for your account. The feature could also be used to provide promotional offers to specific customers (eg: 0% financing). Please be informed that the usage of this feature can have commercial implications. ',
      }),
    ),
    customer: Type.Optional(CustomerSchema),
    locale: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$',
        description:
          'Used to define the language and region of the customer. The locale follows the format of (RFC 1766)[https://datatracker.ietf.org/doc/rfc1766/], meaning its value consists of language-country.\nThe following values are applicable:\n\nAT: "de-AT", "de-DE", "en-DE"\nBE: "be-BE", "nl-BE", "fr-BE", "en-BE"\nCH: "it-CH", "de-CH", "fr-CH", "en-CH"\nDE: "de-DE", "de-AT", "en-DE"\nDK: "da-DK", "en-DK"\nES: "es-ES", "ca-ES", "en-ES"\nFI: "fi-FI", "sv-FI", "en-FI"\nGB: "en-GB"\nIT: "it-IT", "en-IT"\nNL: "nl-NL", "en-NL"\nNO: "nb-NO", "en-NO"\nPL: "pl-PL", "en-PL"\nSE: "sv-SE", "en-SE"\nUS: "en-US".',
        examples: ['en-GB'],
      }),
    ),
    merchant_data: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 6000,
        description:
          'Pass through field to send any information about the order to be used later for reference while retrieving the order details (max 6000 characters)',
        examples: [
          '{"order_specific":[{"substore":"Women\'s Fashion","product_name":"Women Sweatshirt"}]}',
        ],
      }),
    ),
    merchant_reference1: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 255,
        description: "Used for storing merchant's internal order number or other reference.",
        examples: ['ON4711'],
      }),
    ),
    merchant_reference2: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 255,
        description:
          "Used for storing merchant's internal order number or other reference. The value is available in the settlement files. (max 255 characters).",
        examples: ['hdt53h-zdgg6-hdaff2'],
      }),
    ),
    merchant_urls: Type.Optional(MerchantUrlsSchema),
    order_amount: Type.Integer({
      minimum: 0,
      description:
        'Total amount of the order including tax and any available discounts. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
      examples: [2500],
    }),
    order_lines: Type.Array(OrderLineSchema, {
      minItems: 1,
      maxItems: 1000,
      description:
        'The array containing list of line items that are part of this order. Maximum of 1000 line items could be processed in a single order.',
    }),
    order_tax_amount: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total tax amount of the order. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
        examples: [475],
      }),
    ),
    payment_method_categories: Type.Optional(
      Type.Array(PaymentMethodCategorySchema, {
        uniqueItems: true,
        description: 'Available payment method categories',
        readOnly: true,
      }),
    ),
    purchase_country: Type.String({
      pattern: '^[A-Za-z]{2,2}$',
      description:
        'The purchase country of the customer. The billing country always overrides purchase country if the values are different. Formatted according to ISO 3166 alpha-2 standard, e.g. GB, SE, DE, US, etc.',
      examples: ['GB'],
    }),
    purchase_currency: Type.String({
      pattern: '^[A-Za-z]{3,3}$',
      description:
        'The purchase currency of the order. Formatted according to ISO 4217 standard, e.g. USD, EUR, SEK, GBP, etc.',
      examples: ['GBP'],
    }),
    shipping_address: Type.Optional(AddressSchema),
    status: Type.Optional(
      Type.Union([Type.Literal('complete'), Type.Literal('incomplete')], {
        description:
          "The current status of the session. Possible values: 'complete', 'incomplete' where 'complete' is set when the order has been placed.",
        examples: ['complete'],
        readOnly: true,
      }),
    ),
  },
  { ref: 'create_order_request' },
)

export type CreateOrderRequest = Static<typeof CreateOrderRequestSchema>

export const CustomerReadSchema = Type.Object(
  {
    date_of_birth: Type.Optional(
      Type.String({
        description: 'Customer’s date of birth. The format is ‘yyyy-mm-dd’',
        examples: ['1978-12-31'],
      }),
    ),
    gender: Type.Optional(
      Type.String({ description: 'Customer’s gender - ‘male’ or ‘female’', examples: ['male'] }),
    ),
    organization_entity_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('LIMITED_COMPANY'),
          Type.Literal('PUBLIC_LIMITED_COMPANY'),
          Type.Literal('ENTREPRENEURIAL_COMPANY'),
          Type.Literal('LIMITED_PARTNERSHIP_LIMITED_COMPANY'),
          Type.Literal('LIMITED_PARTNERSHIP'),
          Type.Literal('GENERAL_PARTNERSHIP'),
          Type.Literal('REGISTERED_SOLE_TRADER'),
          Type.Literal('SOLE_TRADER'),
          Type.Literal('CIVIL_LAW_PARTNERSHIP'),
          Type.Literal('PUBLIC_INSTITUTION'),
          Type.Literal('OTHER'),
        ],
        { description: 'Organization entity type. Only applicable for B2B customers.' },
      ),
    ),
    organization_registration_id: Type.Optional(
      Type.String({
        description: 'Organization registration id. Only applicable for B2B customers.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'Customer’s Title. Allowed values per country:\nUK - "Mr", "Ms"\nDE - "Herr", "Frau"\nAT: "Herr, "Frau"\nCH: de-CH: "Herr, "Frau" it-CH: "Sig.", "Sig.ra" fr-CH: "M", "Mme" \nBE: "Dhr.", "Mevr."\nNL: "Dhr.", "Mevr."',
        examples: ['Mr.'],
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Type of customer in the session. If nothing is added, a B2C session will be the default. If it is a b2b-session, you should enter organization to trigger a B2B session.',
        examples: ['organization'],
      }),
    ),
    vat_id: Type.Optional(
      Type.String({ description: 'VAT ID. Only applicable for B2B customers.' }),
    ),
  },
  { ref: 'customer_read' },
)

export type CustomerRead = Static<typeof CustomerReadSchema>

export const CustomerReadCreateTokenSchema = Type.Object(
  {
    date_of_birth: Type.Optional(
      Type.String({
        description: 'Customer’s date of birth. The format is ‘yyyy-mm-dd’',
        examples: ['1978-12-31'],
      }),
    ),
    gender: Type.Optional(
      Type.String({ description: 'Customer’s gender - ‘male’ or ‘female’', examples: ['male'] }),
    ),
  },
  { ref: 'customer_read_create_token' },
)

export type CustomerReadCreateToken = Static<typeof CustomerReadCreateTokenSchema>

export const CustomerTokenCreationRequestSchema = Type.Object(
  {
    billing_address: Type.Optional(AddressSchema),
    customer: Type.Optional(CustomerSchema),
    description: Type.String({
      maxLength: 255,
      description: 'Description of the purpose of the token.',
    }),
    intended_use: Type.Literal('SUBSCRIPTION', { description: 'Intended use for the token.' }),
    locale: Type.String({
      pattern: '^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$',
      description: "RFC 1766 customer's locale.",
      examples: ['en-GB'],
    }),
    purchase_country: Type.String({
      pattern: '^[A-Za-z]{2,2}$',
      description: 'ISO 3166 alpha-2 purchase country.',
      examples: ['GB'],
    }),
    purchase_currency: Type.String({
      pattern: '^[A-Za-z]{3,3}$',
      description: 'ISO 4217 purchase currency.',
      examples: ['GBP'],
    }),
  },
  { ref: 'customer_token_creation_request' },
)

export type CustomerTokenCreationRequest = Static<typeof CustomerTokenCreationRequestSchema>

export const CustomerTokenCreationResponseSchema = Type.Object(
  {
    billing_address: Type.Optional(AddressSchema),
    customer: Type.Optional(CustomerReadCreateTokenSchema),
    payment_method_reference: Type.Optional(
      Type.String({
        description: 'Used to connect customers with payment method when it is present.',
        examples: ['0b1d9815-165e-42e2-8867-35bc03789e00'],
      }),
    ),
    redirect_url: Type.Optional(
      Type.String({
        description:
          'URL to redirect the customer to after placing the order. This is a Klarna URL where Klarna will place a cookie in the customer’s browser (if redirected) and redirect the customer back to the confirmation URL provided by the merchant. This is not a mandatory step but a recommended one to improve the returning customer’s experience.',
        examples: [
          'https://credit.klarna.com/v1/sessions/0b1d9815-165e-42e2-8867-35bc03789e00/redirect',
        ],
      }),
    ),
    token_id: Type.String({
      description:
        'Generated customer token. This token will be used to create a new order for the subscription using the Create a New order using token API.',
      examples: ['0b1d9815-165e-42e2-8867-35bc03789e00'],
    }),
  },
  { ref: 'customer_token_creation_response' },
)

export type CustomerTokenCreationResponse = Static<typeof CustomerTokenCreationResponseSchema>

export const MerchantSessionSchema = Type.Object(
  {
    client_token: Type.String({
      minLength: 0,
      maxLength: 4096,
      description:
        'Client token to be passed to the JS client while initializing the JS SDK in the next step.',
      examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.ewogICJzZXNzaW9uX2lkIiA6ICIw'],
    }),
    payment_method_categories: Type.Optional(
      Type.Array(PaymentMethodCategorySchema, {
        uniqueItems: true,
        description: 'Available payment method categories for this particular session',
      }),
    ),
    session_id: Type.String({
      minLength: 0,
      maxLength: 255,
      description:
        'ID of the created session. Please use this ID to share with Klarna for identifying any issues during integration.',
      examples: ['0b1d9815-165e-42e2-8867-35bc03789e00'],
    }),
  },
  { ref: 'merchant_session' },
)

export type MerchantSession = Static<typeof MerchantSessionSchema>

export const OptionsSchema = Type.Object(
  {
    color_border: Type.Optional(
      Type.String({
        pattern: '^#[A-Fa-f0-9]{6}$',
        description:
          'Color for the border of elements within the iFrame. Value should be a CSS hex color, e.g. "#FF9900"',
        examples: ['#FF9900'],
      }),
    ),
    color_border_selected: Type.Optional(
      Type.String({
        pattern: '^#[A-Fa-f0-9]{6}$',
        description:
          'Color for the border of elements within the iFrame when selected by the customer. Value should be a CSS hex color, e.g. "#FF9900"',
        examples: ['#FF9900'],
      }),
    ),
    color_details: Type.Optional(
      Type.String({
        pattern: '^#[A-Fa-f0-9]{6}$',
        description:
          'Color for the bullet points within the iFrame. Value should be a CSS hex color, e.g. "#FF9900"',
        examples: ['#FF9900'],
      }),
    ),
    color_text: Type.Optional(
      Type.String({
        pattern: '^#[A-Fa-f0-9]{6}$',
        description:
          'Color for the texts within the iFrame. Value should be a CSS hex color, e.g. "#FF9900"',
        examples: ['#FF9900'],
      }),
    ),
    radius_border: Type.Optional(
      Type.String({
        description: 'Radius for the border of elements within the iFrame.',
        examples: ['5px'],
      }),
    ),
  },
  { ref: 'options' },
)

export type Options = Static<typeof OptionsSchema>

export const OrderSchema = Type.Object(
  {
    authorized_payment_method: Type.Optional(AuthorizedPaymentMethodSchema),
    fraud_status: Type.Optional(
      Type.String({
        description:
          'Fraud status for the order. Either ACCEPTED or PENDING. If ACCEPTED, the order could be captured. If PENDING, please wait till you receive the notification from Klarna in the notification URL that the order has been approved. You can find additional information here.',
      }),
    ),
    order_id: Type.String({
      description:
        'Unique order ID of the transaction. This ID will be used for all order management processes.',
    }),
    redirect_url: Type.Optional(
      Type.String({
        description:
          'URL to redirect the customer to after placing the order. This is a Klarna URL to which the merchant should redirect the customer to. Klarna will place a cookie in the customer’s browser (if redirected) and redirect the customer back to the confirmation URL provided by the merchant. This is not a mandatory step but a recommended one to improve the returning customer’s experience. It is a spontaneous step and does not harm the customer’s experience.',
        examples: [
          'https://credit.klarna.com/v1/sessions/0b1d9815-165e-42e2-8867-35bc03789e00/redirect',
        ],
      }),
    ),
  },
  { ref: 'order' },
)

export type Order = Static<typeof OrderSchema>

export const SessionSchema = Type.Object(
  {
    acquiring_channel: Type.Optional(
      Type.Union([Type.Literal('ECOMMERCE'), Type.Literal('IN_STORE'), Type.Literal('TELESALES')], {
        description:
          'The acquiring channel in which the session takes place. Ecommerce is default unless specified. Any other values should be defined in the agreement.',
        examples: ['ECOMMERCE'],
      }),
    ),
    attachment: Type.Optional(AttachmentSchema),
    authorization_token: Type.Optional(
      Type.String({ description: 'Authorization token.', readOnly: true }),
    ),
    billing_address: Type.Optional(AddressSchema),
    client_token: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 4096,
        description: 'Token to be passed to the JS client',
        examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.ewogICJzZXNzaW9uX2lkIiA6ICIw'],
        readOnly: true,
      }),
    ),
    custom_payment_method_ids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Promo codes - The array could be used to define which of the configured payment options within a payment category (pay_later, pay_over_time, etc.) should be shown for this purchase. Discuss with the delivery manager to know about the promo codes that will be configured for your account. The feature could also be used to provide promotional offers to specific customers (eg: 0% financing). Please be informed that the usage of this feature can have commercial implications. ',
      }),
    ),
    customer: Type.Optional(CustomerSchema),
    design: Type.Optional(
      Type.String({
        description:
          'Design package to use in the session. This can only by used if a custom design has been implemented for Klarna Payments and agreed upon in the agreement. It might have a financial impact. Delivery manager will provide the value for the parameter.',
      }),
    ),
    expires_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Session expiration date',
        examples: ['2038-01-19T03:14:07.000Z'],
        readOnly: true,
      }),
    ),
    intent: Type.Optional(
      Type.Union(
        [Type.Literal('buy'), Type.Literal('tokenize'), Type.Literal('buy_and_tokenize')],
        {
          description:
            'Intent for the session. The field is designed to let partners inform Klarna of the purpose of the customer’s session.',
          examples: ['buy'],
        },
      ),
    ),
    locale: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$',
        description:
          'Used to define the language and region of the customer. The locale follows the format of (RFC 1766)[https://datatracker.ietf.org/doc/rfc1766/], meaning its value consists of language-country.\nThe following values are applicable:\n\nAT: "de-AT", "de-DE", "en-DE"\nBE: "be-BE", "nl-BE", "fr-BE", "en-BE"\nCH: "it-CH", "de-CH", "fr-CH", "en-CH"\nDE: "de-DE", "de-AT", "en-DE"\nDK: "da-DK", "en-DK"\nES: "es-ES", "ca-ES", "en-ES"\nFI: "fi-FI", "sv-FI", "en-FI"\nGB: "en-GB"\nIT: "it-IT", "en-IT"\nNL: "nl-NL", "en-NL"\nNO: "nb-NO", "en-NO"\nPL: "pl-PL", "en-PL"\nSE: "sv-SE", "en-SE"\nUS: "en-US".',
        examples: ['en-GB'],
      }),
    ),
    merchant_data: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 6000,
        description:
          'Pass through field to send any information about the order to be used later for reference while retrieving the order details (max 6000 characters)',
        examples: [
          '{"order_specific":[{"substore":"Women\'s Fashion","product_name":"Women Sweatshirt"}]}',
        ],
      }),
    ),
    merchant_reference1: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 255,
        description: "Used for storing merchant's internal order number or other reference.",
        examples: ['ON4711'],
      }),
    ),
    merchant_reference2: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 255,
        description:
          "Used for storing merchant's internal order number or other reference. The value is available in the settlement files. (max 255 characters).",
        examples: ['hdt53h-zdgg6-hdaff2'],
      }),
    ),
    merchant_urls: Type.Optional(MerchantUrlsSchema),
    options: Type.Optional(OptionsSchema),
    order_amount: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total amount of the order including tax and any available discounts. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
        examples: [2500],
      }),
    ),
    order_lines: Type.Optional(
      Type.Array(OrderLineSchema, {
        minItems: 1,
        maxItems: 1000,
        description:
          'The array containing list of line items that are part of this order. Maximum of 1000 line items could be processed in a single order.',
      }),
    ),
    order_tax_amount: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total tax amount of the order. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
        examples: [475],
      }),
    ),
    payment_method_categories: Type.Optional(
      Type.Array(PaymentMethodCategorySchema, {
        uniqueItems: true,
        description: 'Available payment method categories',
        readOnly: true,
      }),
    ),
    purchase_country: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z]{2,2}$',
        description:
          'The purchase country of the customer. The billing country always overrides purchase country if the values are different. Formatted according to ISO 3166 alpha-2 standard, e.g. GB, SE, DE, US, etc.',
        examples: ['GB'],
      }),
    ),
    purchase_currency: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z]{3,3}$',
        description:
          'The purchase currency of the order. Formatted according to ISO 4217 standard, e.g. USD, EUR, SEK, GBP, etc.',
        examples: ['GBP'],
      }),
    ),
    shipping_address: Type.Optional(AddressSchema),
    status: Type.Optional(
      Type.Union([Type.Literal('complete'), Type.Literal('incomplete')], {
        description:
          "The current status of the session. Possible values: 'complete', 'incomplete' where 'complete' is set when the order has been placed.",
        examples: ['complete'],
        readOnly: true,
      }),
    ),
  },
  { ref: 'session' },
)

export type Session = Static<typeof SessionSchema>

export const SessionCreateSchema = Type.Object(
  {
    acquiring_channel: Type.Optional(
      Type.Union([Type.Literal('ECOMMERCE'), Type.Literal('IN_STORE'), Type.Literal('TELESALES')], {
        description:
          'The acquiring channel in which the session takes place. Ecommerce is default unless specified. Any other values should be defined in the agreement.',
        examples: ['ECOMMERCE'],
      }),
    ),
    attachment: Type.Optional(AttachmentSchema),
    authorization_token: Type.Optional(
      Type.String({ description: 'Authorization token.', readOnly: true }),
    ),
    billing_address: Type.Optional(AddressSchema),
    client_token: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 4096,
        description: 'Token to be passed to the JS client',
        examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.ewogICJzZXNzaW9uX2lkIiA6ICIw'],
        readOnly: true,
      }),
    ),
    custom_payment_method_ids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Promo codes - The array could be used to define which of the configured payment options within a payment category (pay_later, pay_over_time, etc.) should be shown for this purchase. Discuss with the delivery manager to know about the promo codes that will be configured for your account. The feature could also be used to provide promotional offers to specific customers (eg: 0% financing). Please be informed that the usage of this feature can have commercial implications. ',
      }),
    ),
    customer: Type.Optional(CustomerSchema),
    design: Type.Optional(
      Type.String({
        description:
          'Design package to use in the session. This can only by used if a custom design has been implemented for Klarna Payments and agreed upon in the agreement. It might have a financial impact. Delivery manager will provide the value for the parameter.',
      }),
    ),
    expires_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Session expiration date',
        examples: ['2038-01-19T03:14:07.000Z'],
        readOnly: true,
      }),
    ),
    intent: Type.Optional(
      Type.Union(
        [Type.Literal('buy'), Type.Literal('tokenize'), Type.Literal('buy_and_tokenize')],
        {
          description:
            'Intent for the session. The field is designed to let partners inform Klarna of the purpose of the customer’s session.',
          examples: ['buy'],
        },
      ),
    ),
    locale: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$',
        description:
          'Used to define the language and region of the customer. The locale follows the format of (RFC 1766)[https://datatracker.ietf.org/doc/rfc1766/], meaning its value consists of language-country.\nThe following values are applicable:\n\nAT: "de-AT", "de-DE", "en-DE"\nBE: "be-BE", "nl-BE", "fr-BE", "en-BE"\nCH: "it-CH", "de-CH", "fr-CH", "en-CH"\nDE: "de-DE", "de-AT", "en-DE"\nDK: "da-DK", "en-DK"\nES: "es-ES", "ca-ES", "en-ES"\nFI: "fi-FI", "sv-FI", "en-FI"\nGB: "en-GB"\nIT: "it-IT", "en-IT"\nNL: "nl-NL", "en-NL"\nNO: "nb-NO", "en-NO"\nPL: "pl-PL", "en-PL"\nSE: "sv-SE", "en-SE"\nUS: "en-US". Default value is "en-US".',
        examples: ['en-US'],
      }),
    ),
    merchant_data: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 6000,
        description:
          'Pass through field to send any information about the order to be used later for reference while retrieving the order details (max 6000 characters)',
        examples: [
          '{"order_specific":[{"substore":"Women\'s Fashion","product_name":"Women Sweatshirt"}]}',
        ],
      }),
    ),
    merchant_reference1: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 255,
        description: "Used for storing merchant's internal order number or other reference.",
        examples: ['ON4711'],
      }),
    ),
    merchant_reference2: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 255,
        description:
          "Used for storing merchant's internal order number or other reference. The value is available in the settlement files. (max 255 characters).",
        examples: ['hdt53h-zdgg6-hdaff2'],
      }),
    ),
    merchant_urls: Type.Optional(MerchantUrlsSchema),
    options: Type.Optional(OptionsSchema),
    order_amount: Type.Integer({
      minimum: 0,
      description:
        'Total amount of the order including tax and any available discounts. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
      examples: [2500],
    }),
    order_lines: Type.Array(OrderLineSchema, {
      minItems: 1,
      maxItems: 1000,
      description:
        'The array containing list of line items that are part of this order. Maximum of 1000 line items could be processed in a single order.',
    }),
    order_tax_amount: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total tax amount of the order. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
        examples: [475],
      }),
    ),
    payment_method_categories: Type.Optional(
      Type.Array(PaymentMethodCategorySchema, {
        uniqueItems: true,
        description: 'Available payment method categories',
        readOnly: true,
      }),
    ),
    purchase_country: Type.String({
      pattern: '^[A-Za-z]{2,2}$',
      description:
        'The purchase country of the customer. The billing country always overrides purchase country if the values are different. Formatted according to ISO 3166 alpha-2 standard, e.g. GB, SE, DE, US, etc.',
      examples: ['GB'],
    }),
    purchase_currency: Type.String({
      pattern: '^[A-Za-z]{3,3}$',
      description:
        'The purchase currency of the order. Formatted according to ISO 4217 standard, e.g. USD, EUR, SEK, GBP, etc.',
      examples: ['GBP'],
    }),
    shipping_address: Type.Optional(AddressSchema),
    status: Type.Optional(
      Type.Union([Type.Literal('complete'), Type.Literal('incomplete')], {
        description:
          "The current status of the session. Possible values: 'complete', 'incomplete' where 'complete' is set when the order has been placed.",
        examples: ['complete'],
        readOnly: true,
      }),
    ),
  },
  { ref: 'session_create' },
)

export type SessionCreate = Static<typeof SessionCreateSchema>

export const SessionReadSchema = Type.Object(
  {
    acquiring_channel: Type.Optional(
      Type.Union([Type.Literal('ECOMMERCE'), Type.Literal('IN_STORE'), Type.Literal('TELESALES')], {
        description:
          'The acquiring channel in which the session takes place. Ecommerce is default unless specified. Any other values should be defined in the agreement.',
        examples: ['ECOMMERCE'],
      }),
    ),
    attachment: Type.Optional(AttachmentSchema),
    authorization_token: Type.Optional(
      Type.String({ description: 'Authorization token.', readOnly: true }),
    ),
    billing_address: Type.Optional(AddressSchema),
    client_token: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 4096,
        description: 'Token to be passed to the JS client',
        examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.ewogICJzZXNzaW9uX2lkIiA6ICIw'],
        readOnly: true,
      }),
    ),
    custom_payment_method_ids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Promo codes - The array could be used to define which of the configured payment options within a payment category (pay_later, pay_over_time, etc.) should be shown for this purchase. Discuss with the delivery manager to know about the promo codes that will be configured for your account. The feature could also be used to provide promotional offers to specific customers (eg: 0% financing). Please be informed that the usage of this feature can have commercial implications. ',
      }),
    ),
    customer: Type.Optional(CustomerReadSchema),
    design: Type.Optional(
      Type.String({
        description:
          'Design package to use in the session. This can only by used if a custom design has been implemented for Klarna Payments and agreed upon in the agreement. It might have a financial impact. Delivery manager will provide the value for the parameter.',
      }),
    ),
    expires_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Session expiration date',
        examples: ['2038-01-19T03:14:07.000Z'],
        readOnly: true,
      }),
    ),
    intent: Type.Optional(
      Type.Union(
        [Type.Literal('buy'), Type.Literal('tokenize'), Type.Literal('buy_and_tokenize')],
        {
          description:
            'Intent for the session. The field is designed to let partners inform Klarna of the purpose of the customer’s session.',
          examples: ['buy'],
        },
      ),
    ),
    locale: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$',
        description:
          'Used to define the language and region of the customer. The locale follows the format of (RFC 1766)[https://datatracker.ietf.org/doc/rfc1766/], meaning its value consists of language-country.\nThe following values are applicable:\n\nAT: "de-AT", "de-DE", "en-DE"\nBE: "be-BE", "nl-BE", "fr-BE", "en-BE"\nCH: "it-CH", "de-CH", "fr-CH", "en-CH"\nDE: "de-DE", "de-AT", "en-DE"\nDK: "da-DK", "en-DK"\nES: "es-ES", "ca-ES", "en-ES"\nFI: "fi-FI", "sv-FI", "en-FI"\nGB: "en-GB"\nIT: "it-IT", "en-IT"\nNL: "nl-NL", "en-NL"\nNO: "nb-NO", "en-NO"\nPL: "pl-PL", "en-PL"\nSE: "sv-SE", "en-SE"\nUS: "en-US".',
        examples: ['en-GB'],
      }),
    ),
    merchant_data: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 6000,
        description:
          'Pass through field to send any information about the order to be used later for reference while retrieving the order details (max 6000 characters)',
        examples: [
          '{"order_specific":[{"substore":"Women\'s Fashion","product_name":"Women Sweatshirt"}]}',
        ],
      }),
    ),
    merchant_reference1: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 255,
        description: "Used for storing merchant's internal order number or other reference.",
        examples: ['ON4711'],
      }),
    ),
    merchant_reference2: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 255,
        description:
          "Used for storing merchant's internal order number or other reference. The value is available in the settlement files. (max 255 characters).",
        examples: ['hdt53h-zdgg6-hdaff2'],
      }),
    ),
    merchant_urls: Type.Optional(MerchantUrlsSchema),
    options: Type.Optional(OptionsSchema),
    order_amount: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total amount of the order including tax and any available discounts. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
        examples: [2500],
      }),
    ),
    order_lines: Type.Optional(
      Type.Array(OrderLineSchema, {
        minItems: 1,
        maxItems: 1000,
        description:
          'The array containing list of line items that are part of this order. Maximum of 1000 line items could be processed in a single order.',
      }),
    ),
    order_tax_amount: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total tax amount of the order. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
        examples: [475],
      }),
    ),
    payment_method_categories: Type.Optional(
      Type.Array(PaymentMethodCategorySchema, {
        uniqueItems: true,
        description: 'Available payment method categories',
        readOnly: true,
      }),
    ),
    purchase_country: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z]{2,2}$',
        description:
          'The purchase country of the customer. The billing country always overrides purchase country if the values are different. Formatted according to ISO 3166 alpha-2 standard, e.g. GB, SE, DE, US, etc.',
        examples: ['GB'],
      }),
    ),
    purchase_currency: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z]{3,3}$',
        description:
          'The purchase currency of the order. Formatted according to ISO 4217 standard, e.g. USD, EUR, SEK, GBP, etc.',
        examples: ['GBP'],
      }),
    ),
    shipping_address: Type.Optional(AddressSchema),
    status: Type.Optional(
      Type.Union([Type.Literal('complete'), Type.Literal('incomplete')], {
        description:
          "The current status of the session. Possible values: 'complete', 'incomplete' where 'complete' is set when the order has been placed.",
        examples: ['complete'],
        readOnly: true,
      }),
    ),
  },
  { ref: 'session_read' },
)

export type SessionRead = Static<typeof SessionReadSchema>
