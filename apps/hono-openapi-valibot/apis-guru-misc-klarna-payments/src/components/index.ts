import * as v from 'valibot'

export const AuthorizedPaymentMethodSchema = v.pipe(
  v.object({
    number_of_days: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    number_of_installments: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    type: v.picklist([
      'invoice',
      'fixed_amount',
      'base_account',
      'direct_debit',
      'direct_bank_transfer',
      'b2b_invoice',
      'card',
      'slice_it_by_card',
      'pay_later_by_card',
      'pay_by_card',
      'fixed_sum_credit',
    ]),
  }),
  v.metadata({ ref: 'authorized_payment_method' }),
)

export type AuthorizedPaymentMethod = v.InferOutput<typeof AuthorizedPaymentMethodSchema>

export const ErrorV2Schema = v.pipe(
  v.partial(
    v.object({
      authorized_payment_method: AuthorizedPaymentMethodSchema,
      correlation_id: v.string(),
      error_code: v.string(),
      error_messages: v.array(v.string()),
      fraud_status: v.string(),
      reason: v.string(),
    }),
  ),
  v.metadata({ ref: 'ErrorV2' }),
)

export type ErrorV2 = v.InferOutput<typeof ErrorV2Schema>

export const AddressSchema = v.pipe(
  v.partial(
    v.object({
      attention: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(99)),
        v.description('‘Attn.’ (if applicable). Only applicable for B2B customers.'),
        v.metadata({ examples: ['Attn'] }),
      ),
      city: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(99)),
        v.description('Customer’s city.'),
        v.metadata({ examples: ['London'] }),
      ),
      country: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Za-z]{2,2}$/)),
        v.description(
          'Customer’s country. This value overrides the purchase country if they are different. Should follow the standard of ISO 3166 alpha-2. E.g. GB, US, DE, SE.',
        ),
        v.metadata({ examples: ['GB'] }),
      ),
      email: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(99)),
        v.description('Customer’s email address.'),
        v.metadata({ examples: ['test.sam@test.com'] }),
      ),
      family_name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(99)),
        v.description(
          "Customers family name in UTF-8 encoding.\nCannot be only numbers, must be more than 1 character.\nAllowed special characters: -'’.\nMore information can be found [in this link](https://docs.klarna.com/klarna-payments/in-depth-knowledge/customer-data-requirements/#details-needed-per-market)",
        ),
        v.metadata({ examples: ['Andersson'] }),
      ),
      given_name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(99)),
        v.description(
          "Customers given name in UTF-8 encoding.\nCannot be only numbers, must be more than 1 character.\nAllowed special characters: -'’.\nMore information can be found [in this link](https://docs.klarna.com/klarna-payments/in-depth-knowledge/customer-data-requirements/#details-needed-per-market)",
        ),
        v.metadata({ examples: ['Adam'] }),
      ),
      organization_name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(99)),
        v.description('Organization name (if applicable). Only applicable for B2B customers.'),
      ),
      phone: v.pipe(
        v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(99)),
        v.description('Phone number. Preferably a mobile phone number.'),
        v.metadata({ examples: ['+44795465131'] }),
      ),
      postal_code: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(10)),
        v.description(
          'Customer’s postal code. Validation according to Universal Postal Union addressing systems.\nE.g. 12345, W1G OPW.',
        ),
        v.metadata({ examples: ['W1G 0PW'] }),
      ),
      region: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(99)),
        v.description(
          'Customer’s region or state - Mandatory for US and AU market. Validations according to ISO 3166-2 format, e.g. OH, NJ, etc.',
        ),
        v.metadata({ examples: ['OH'] }),
      ),
      street_address: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(99)),
        v.description(
          'Customer’s street address. Regional formatting is required, as follows:\nUK/US/FR: 33 Cavendish Square\nRest of EU: De Ruijterkade 7',
        ),
        v.metadata({ examples: ['33 Cavendish Square'] }),
      ),
      street_address2: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(99)),
        v.description('Customer’s street address. Second Line. '),
        v.metadata({ examples: ['Floor 22 / Flat 2'] }),
      ),
      title: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(20)),
        v.description(
          'Customer’s Title. Allowed values per country:\nUK - "Mr", "Ms"\nDE - "Herr", "Frau"\nAT: "Herr, "Frau"\nCH: de-CH: "Herr, "Frau" it-CH: "Sig.", "Sig.ra" fr-CH: "M", "Mme" \nBE: "Dhr.", "Mevr."\nNL: "Dhr.", "Mevr."',
        ),
        v.metadata({ examples: ['Mr.'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'address' }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const AssetUrlsSchema = v.pipe(
  v.partial(
    v.object({
      descriptive: v.pipe(
        v.string(),
        v.description(
          'URL of the descriptive asset. Using this dynamic asset will make sure that any copy update of Klarna will automatically be propagated.',
        ),
        v.metadata({
          examples: ['https://x.klarnacdn.net/payment-method/assets/badges/generic/klarna.svg'],
        }),
      ),
      standard: v.pipe(
        v.string(),
        v.description(
          'URL of the standard asset. Using this dynamic asset will make sure that any copy update of Klarna will automatically be propagated.',
        ),
        v.metadata({
          examples: ['https://x.klarnacdn.net/payment-method/assets/badges/generic/klarna.svg'],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'asset_urls' }),
)

export type AssetUrls = v.InferOutput<typeof AssetUrlsSchema>

export const AttachmentSchema = v.pipe(
  v.object({
    body: v.pipe(
      v.string(),
      v.description(
        'The content of the extra merchant data should be presented as a string inside this property. The body should be an object containing any of the keys and sub-objects described below serialized to JSON. More information on that object can be found [here](https://developers.klarna.com/api/#attachment-schema).',
      ),
      v.metadata({
        examples: [
          '{"customer_account_info":[{"unique_account_identifier":"test@gmail.com","account_registration_date":"2017-02-13T10:49:20Z","account_last_modified":"2019-03-13T11:45:27Z"}]}',
        ],
      }),
    ),
    content_type: v.pipe(
      v.string(),
      v.description(
        'The content type of the body. It is usually represented as "application/vnd.klarna.internal.emd-v2+json"',
      ),
      v.metadata({ examples: ['application/vnd.klarna.internal.emd-v2+json'] }),
    ),
  }),
  v.metadata({ ref: 'attachment' }),
)

export type Attachment = v.InferOutput<typeof AttachmentSchema>

export const CustomerSchema = v.pipe(
  v.partial(
    v.object({
      date_of_birth: v.pipe(
        v.string(),
        v.description('Customer’s date of birth. The format is ‘yyyy-mm-dd’'),
        v.metadata({ examples: ['1978-12-31'] }),
      ),
      gender: v.pipe(
        v.string(),
        v.description('Customer’s gender - ‘male’ or ‘female’'),
        v.metadata({ examples: ['male'] }),
      ),
      last_four_ssn: v.pipe(
        v.pipe(v.string(), v.regex(/^([0-9]{4}|[0-9]{9})$/)),
        v.description(
          "Last four digits of the customer's social security number. This value is available for US customers.",
        ),
      ),
      national_identification_number: v.pipe(
        v.string(),
        v.description(
          "The customer's national identification number. This value is available for EU customers utilizing national identification numbers.",
        ),
      ),
      organization_entity_type: v.pipe(
        v.picklist([
          'LIMITED_COMPANY',
          'PUBLIC_LIMITED_COMPANY',
          'ENTREPRENEURIAL_COMPANY',
          'LIMITED_PARTNERSHIP_LIMITED_COMPANY',
          'LIMITED_PARTNERSHIP',
          'GENERAL_PARTNERSHIP',
          'REGISTERED_SOLE_TRADER',
          'SOLE_TRADER',
          'CIVIL_LAW_PARTNERSHIP',
          'PUBLIC_INSTITUTION',
          'OTHER',
        ]),
        v.description('Organization entity type. Only applicable for B2B customers.'),
      ),
      organization_registration_id: v.pipe(
        v.string(),
        v.description('Organization registration id. Only applicable for B2B customers.'),
      ),
      title: v.pipe(
        v.string(),
        v.description(
          'Customer’s Title. Allowed values per country:\nUK - "Mr", "Ms"\nDE - "Herr", "Frau"\nAT: "Herr, "Frau"\nCH: de-CH: "Herr, "Frau" it-CH: "Sig.", "Sig.ra" fr-CH: "M", "Mme" \nBE: "Dhr.", "Mevr."\nNL: "Dhr.", "Mevr."',
        ),
        v.metadata({ examples: ['Mr.'] }),
      ),
      type: v.pipe(
        v.pipe(v.string(), v.regex(/^(person|organization)$/)),
        v.description(
          'Type of customer in the session. If nothing is added, a B2C session will be the default. If it is a b2b-session, you should enter organization to trigger a B2B session.',
        ),
        v.metadata({ examples: ['organization'] }),
      ),
      vat_id: v.pipe(v.string(), v.description('VAT ID. Only applicable for B2B customers.')),
    }),
  ),
  v.metadata({ ref: 'customer' }),
)

export type Customer = v.InferOutput<typeof CustomerSchema>

export const MerchantUrlsSchema = v.pipe(
  v.partial(
    v.object({
      authorization: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2000)),
        v.description(
          'URL for receiving the authorization token when payment is completed. Used for Authorization Callback.',
        ),
        v.metadata({ examples: ['https://www.example-url.com/authorization'] }),
      ),
      confirmation: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2000)),
        v.description(
          'URL of the merchant confirmation page. The consumer will be redirected back to the confirmation page if the consumer is sent to the redirect URL after placing the order. Insert {session.id} and/or {order.id} as placeholder to connect either of those IDs to the URL(max 2000 characters).',
        ),
        v.metadata({ examples: ['https://www.example-url.com/confirmation'] }),
      ),
      notification: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2000)),
        v.description(
          'URL for notifications on pending orders. Insert {session.id} and/or {order.id} as placeholder to connect either of those IDs to the URL (max 2000 characters).',
        ),
        v.metadata({ examples: ['https://www.example-url.com/notification'] }),
      ),
      push: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2000)),
        v.description(
          'URL that will be requested when an order is completed. Should be different than checkout and confirmation URLs. Insert {session.id} and/or {order.id} as placeholder to connect either of those IDs to the URL (max 2000 characters).',
        ),
        v.metadata({ examples: ['https://www.example-url.com/push'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'merchant_urls' }),
)

export type MerchantUrls = v.InferOutput<typeof MerchantUrlsSchema>

export const ProductIdentifiersSchema = v.pipe(
  v.partial(
    v.object({
      brand: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(70)),
        v.description(
          "The product's brand name as generally recognized by consumers. If no brand is available for a product, do not supply any value.",
        ),
        v.metadata({ examples: ['shoe-brand'] }),
      ),
      category_path: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(750)),
        v.description(
          "The product's category path as used in the merchant's webshop. Include the full and most detailed category and separate the segments with ' > '",
        ),
        v.metadata({ examples: ['Shoes > Running'] }),
      ),
      color: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
        v.description('Color to be shown to the end customer (max 64 characters).'),
        v.metadata({ examples: ['white'] }),
      ),
      global_trade_item_number: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(50)),
        v.description(
          "The product's Global Trade Item Number (GTIN). Common types of GTIN are EAN, ISBN or UPC. Exclude dashes and spaces, where possible",
        ),
        v.metadata({ examples: ['4912345678904'] }),
      ),
      manufacturer_part_number: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(70)),
        v.description(
          "The product's Manufacturer Part Number (MPN), which - together with the brand - uniquely identifies a product. Only submit MPNs assigned by a manufacturer and use the most specific MPN possible",
        ),
        v.metadata({ examples: ['AD6654412-334.22'] }),
      ),
      size: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
        v.description('Size to be shown to the end customer (max 64 characters).'),
        v.metadata({ examples: ['small'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'product_identifiers' }),
)

export type ProductIdentifiers = v.InferOutput<typeof ProductIdentifiersSchema>

export const SubscriptionSchema = v.pipe(
  v.object({
    interval: v.pipe(
      v.picklist(['DAY', 'WEEK', 'MONTH', 'YEAR']),
      v.description('The cadence unit for this.'),
    ),
    interval_count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('The number of intervals'),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('The name of the subscription product'),
    ),
  }),
  v.metadata({ ref: 'subscription' }),
)

export type Subscription = v.InferOutput<typeof SubscriptionSchema>

export const OrderLineSchema = v.pipe(
  v.object({
    image_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
        v.description(
          "URL to an image that can be later embedded in communications between Klarna and the customer. (max 1024 characters).\n A minimum of 250x250 px resolution is recommended for the image to look good in the Klarna app, and below 50x50 px won't even show. We recommend using a good sized image (650x650 px or more), however the file size must not exceed 12MB.",
        ),
        v.metadata({ examples: ['https://www.exampleobjects.com/logo.png'] }),
      ),
    ),
    merchant_data: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
        v.description(
          "Used for storing merchant's internal order number or other reference. Pass through field. (max 1024 characters)",
        ),
        v.metadata({
          examples: [
            '{"customer_account_info":[{"unique_account_identifier":"test@gmail.com","account_registration_date":"2017-02-13T10:49:20Z","account_last_modified":"2019-03-13T11:45:27Z"}]}',
          ],
        }),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('Descriptive name of the order line item.'),
      v.metadata({ examples: ['Running shoe'] }),
    ),
    product_identifiers: v.optional(ProductIdentifiersSchema),
    product_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
        v.description(
          'URL to the product in the merchant’s webshop that can be later used in communications between Klarna and the customer. (max 1024 characters)',
        ),
        v.metadata({ examples: ['https://.../AD6654412.html'] }),
      ),
    ),
    quantity: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      v.description('Quantity of the order line item. Must be a non-negative number.'),
      v.metadata({ examples: [1] }),
    ),
    quantity_unit: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8)),
        v.description(
          'Unit used to describe the quantity, e.g. kg, pcs, etc. If defined the value has to be 1-8 characters.',
        ),
        v.metadata({ examples: ['pcs'] }),
      ),
    ),
    reference: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
        v.description(
          'Client facing article number, SKU or similar. Max length is 256 characters.',
        ),
        v.metadata({ examples: ['AD6654412'] }),
      ),
    ),
    subscription: v.optional(SubscriptionSchema),
    tax_rate: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(10000n),
        ),
        v.description(
          'Tax rate of the order line. Non-negative value. The percentage value is represented with two implicit decimals. I.e 1900 = 19%.',
        ),
        v.metadata({ examples: [1900] }),
      ),
    ),
    total_amount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(100000000n),
      ),
      v.description(
        'Total amount of the order line. Must be defined as minor units. Includes tax and discount. Eg: 2500=25 euros\nValue = (quantity x unit_price) - total_discount_amount. \n(max value: 100000000)',
      ),
      v.metadata({ examples: [2500] }),
    ),
    total_discount_amount: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        v.description('Non-negative minor units. Includes tax. Eg: 500=5 euros'),
        v.metadata({ examples: [500] }),
      ),
    ),
    total_tax_amount: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Total tax amount of the order line. Must be within ±1 of total_amount - total_amount 10000 / (10000 + tax_rate). Negative when type is discount.',
        ),
        v.metadata({ examples: [475] }),
      ),
    ),
    type: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Type of the order line item. The possible values are:\n\nphysical\ndiscount\nshipping_fee\nsales_tax\ndigital\ngift_card\nstore_credit\nsurcharge',
        ),
        v.metadata({ examples: ['physical'] }),
      ),
    ),
    unit_price: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(100000000n),
      ),
      v.description(
        'Price for a single unit of the order line. Must be defined as minor units. Includes tax, excludes discount. (max value: 100000000)',
      ),
      v.metadata({ examples: [2500] }),
    ),
  }),
  v.metadata({ ref: 'order_line' }),
)

export type OrderLine = v.InferOutput<typeof OrderLineSchema>

export const PaymentMethodCategorySchema = v.pipe(
  v.partial(
    v.object({
      asset_urls: AssetUrlsSchema,
      identifier: v.pipe(
        v.string(),
        v.description(
          'ID of the payment method category to be used while loading the widget later.\nThe possible values are:<ul><li>klarna</li><li>pay_later</li><li>pay_now</li><li>pay_over_time</li><li>direct_bank_transfer</li><li>direct_debit</li></ul>',
        ),
        v.metadata({ examples: ['klarna'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of the payment method category. These names are dynamic depending on what payment method is in the category. Using this dynamic asset will make sure that any copy update of Klarna will automatically be propagated, or any updates of included payment methods by you.',
        ),
        v.metadata({ examples: ['Pay with Klarna'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'payment_method_category' }),
)

export type PaymentMethodCategory = v.InferOutput<typeof PaymentMethodCategorySchema>

export const CreateOrderRequestSchema = v.pipe(
  v.object({
    authorization_token: v.optional(
      v.pipe(v.string(), v.description('Authorization token.'), v.metadata({ readOnly: true })),
    ),
    auto_capture: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Allow merchant to trigger auto capturing.'),
    ),
    billing_address: v.optional(AddressSchema),
    custom_payment_method_ids: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Promo codes - The array could be used to define which of the configured payment options within a payment category (pay_later, pay_over_time, etc.) should be shown for this purchase. Discuss with the delivery manager to know about the promo codes that will be configured for your account. The feature could also be used to provide promotional offers to specific customers (eg: 0% financing). Please be informed that the usage of this feature can have commercial implications. ',
        ),
      ),
    ),
    customer: v.optional(CustomerSchema),
    locale: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$/)),
        v.description(
          'Used to define the language and region of the customer. The locale follows the format of (RFC 1766)[https://datatracker.ietf.org/doc/rfc1766/], meaning its value consists of language-country.\nThe following values are applicable:\n\nAT: "de-AT", "de-DE", "en-DE"\nBE: "be-BE", "nl-BE", "fr-BE", "en-BE"\nCH: "it-CH", "de-CH", "fr-CH", "en-CH"\nDE: "de-DE", "de-AT", "en-DE"\nDK: "da-DK", "en-DK"\nES: "es-ES", "ca-ES", "en-ES"\nFI: "fi-FI", "sv-FI", "en-FI"\nGB: "en-GB"\nIT: "it-IT", "en-IT"\nNL: "nl-NL", "en-NL"\nNO: "nb-NO", "en-NO"\nPL: "pl-PL", "en-PL"\nSE: "sv-SE", "en-SE"\nUS: "en-US".',
        ),
        v.metadata({ examples: ['en-GB'] }),
      ),
    ),
    merchant_data: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(6000)),
        v.description(
          'Pass through field to send any information about the order to be used later for reference while retrieving the order details (max 6000 characters)',
        ),
        v.metadata({
          examples: [
            '{"order_specific":[{"substore":"Women\'s Fashion","product_name":"Women Sweatshirt"}]}',
          ],
        }),
      ),
    ),
    merchant_reference1: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
        v.description("Used for storing merchant's internal order number or other reference."),
        v.metadata({ examples: ['ON4711'] }),
      ),
    ),
    merchant_reference2: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
        v.description(
          "Used for storing merchant's internal order number or other reference. The value is available in the settlement files. (max 255 characters).",
        ),
        v.metadata({ examples: ['hdt53h-zdgg6-hdaff2'] }),
      ),
    ),
    merchant_urls: v.optional(MerchantUrlsSchema),
    order_amount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      v.description(
        'Total amount of the order including tax and any available discounts. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
      ),
      v.metadata({ examples: [2500] }),
    ),
    order_lines: v.pipe(
      v.pipe(v.array(OrderLineSchema), v.minLength(1), v.maxLength(1000)),
      v.description(
        'The array containing list of line items that are part of this order. Maximum of 1000 line items could be processed in a single order.',
      ),
    ),
    order_tax_amount: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        v.description(
          'Total tax amount of the order. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
        ),
        v.metadata({ examples: [475] }),
      ),
    ),
    payment_method_categories: v.optional(
      v.pipe(
        v.pipe(
          v.array(PaymentMethodCategorySchema),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Available payment method categories'),
        v.metadata({ readOnly: true }),
      ),
    ),
    purchase_country: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z]{2,2}$/)),
      v.description(
        'The purchase country of the customer. The billing country always overrides purchase country if the values are different. Formatted according to ISO 3166 alpha-2 standard, e.g. GB, SE, DE, US, etc.',
      ),
      v.metadata({ examples: ['GB'] }),
    ),
    purchase_currency: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z]{3,3}$/)),
      v.description(
        'The purchase currency of the order. Formatted according to ISO 4217 standard, e.g. USD, EUR, SEK, GBP, etc.',
      ),
      v.metadata({ examples: ['GBP'] }),
    ),
    shipping_address: v.optional(AddressSchema),
    status: v.optional(
      v.pipe(
        v.picklist(['complete', 'incomplete']),
        v.description(
          "The current status of the session. Possible values: 'complete', 'incomplete' where 'complete' is set when the order has been placed.",
        ),
        v.metadata({ examples: ['complete'], readOnly: true }),
      ),
    ),
  }),
  v.metadata({ ref: 'create_order_request' }),
)

export type CreateOrderRequest = v.InferOutput<typeof CreateOrderRequestSchema>

export const CustomerReadSchema = v.pipe(
  v.partial(
    v.object({
      date_of_birth: v.pipe(
        v.string(),
        v.description('Customer’s date of birth. The format is ‘yyyy-mm-dd’'),
        v.metadata({ examples: ['1978-12-31'] }),
      ),
      gender: v.pipe(
        v.string(),
        v.description('Customer’s gender - ‘male’ or ‘female’'),
        v.metadata({ examples: ['male'] }),
      ),
      organization_entity_type: v.pipe(
        v.picklist([
          'LIMITED_COMPANY',
          'PUBLIC_LIMITED_COMPANY',
          'ENTREPRENEURIAL_COMPANY',
          'LIMITED_PARTNERSHIP_LIMITED_COMPANY',
          'LIMITED_PARTNERSHIP',
          'GENERAL_PARTNERSHIP',
          'REGISTERED_SOLE_TRADER',
          'SOLE_TRADER',
          'CIVIL_LAW_PARTNERSHIP',
          'PUBLIC_INSTITUTION',
          'OTHER',
        ]),
        v.description('Organization entity type. Only applicable for B2B customers.'),
      ),
      organization_registration_id: v.pipe(
        v.string(),
        v.description('Organization registration id. Only applicable for B2B customers.'),
      ),
      title: v.pipe(
        v.string(),
        v.description(
          'Customer’s Title. Allowed values per country:\nUK - "Mr", "Ms"\nDE - "Herr", "Frau"\nAT: "Herr, "Frau"\nCH: de-CH: "Herr, "Frau" it-CH: "Sig.", "Sig.ra" fr-CH: "M", "Mme" \nBE: "Dhr.", "Mevr."\nNL: "Dhr.", "Mevr."',
        ),
        v.metadata({ examples: ['Mr.'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'Type of customer in the session. If nothing is added, a B2C session will be the default. If it is a b2b-session, you should enter organization to trigger a B2B session.',
        ),
        v.metadata({ examples: ['organization'] }),
      ),
      vat_id: v.pipe(v.string(), v.description('VAT ID. Only applicable for B2B customers.')),
    }),
  ),
  v.metadata({ ref: 'customer_read' }),
)

export type CustomerRead = v.InferOutput<typeof CustomerReadSchema>

export const CustomerReadCreateTokenSchema = v.pipe(
  v.partial(
    v.object({
      date_of_birth: v.pipe(
        v.string(),
        v.description('Customer’s date of birth. The format is ‘yyyy-mm-dd’'),
        v.metadata({ examples: ['1978-12-31'] }),
      ),
      gender: v.pipe(
        v.string(),
        v.description('Customer’s gender - ‘male’ or ‘female’'),
        v.metadata({ examples: ['male'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'customer_read_create_token' }),
)

export type CustomerReadCreateToken = v.InferOutput<typeof CustomerReadCreateTokenSchema>

export const CustomerTokenCreationRequestSchema = v.pipe(
  v.object({
    billing_address: v.optional(AddressSchema),
    customer: v.optional(CustomerSchema),
    description: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('Description of the purpose of the token.'),
    ),
    intended_use: v.pipe(v.literal('SUBSCRIPTION'), v.description('Intended use for the token.')),
    locale: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$/)),
      v.description("RFC 1766 customer's locale."),
      v.metadata({ examples: ['en-GB'] }),
    ),
    purchase_country: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z]{2,2}$/)),
      v.description('ISO 3166 alpha-2 purchase country.'),
      v.metadata({ examples: ['GB'] }),
    ),
    purchase_currency: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z]{3,3}$/)),
      v.description('ISO 4217 purchase currency.'),
      v.metadata({ examples: ['GBP'] }),
    ),
  }),
  v.metadata({ ref: 'customer_token_creation_request' }),
)

export type CustomerTokenCreationRequest = v.InferOutput<typeof CustomerTokenCreationRequestSchema>

export const CustomerTokenCreationResponseSchema = v.pipe(
  v.object({
    billing_address: v.optional(AddressSchema),
    customer: v.optional(CustomerReadCreateTokenSchema),
    payment_method_reference: v.optional(
      v.pipe(
        v.string(),
        v.description('Used to connect customers with payment method when it is present.'),
        v.metadata({ examples: ['0b1d9815-165e-42e2-8867-35bc03789e00'] }),
      ),
    ),
    redirect_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'URL to redirect the customer to after placing the order. This is a Klarna URL where Klarna will place a cookie in the customer’s browser (if redirected) and redirect the customer back to the confirmation URL provided by the merchant. This is not a mandatory step but a recommended one to improve the returning customer’s experience.',
        ),
        v.metadata({
          examples: [
            'https://credit.klarna.com/v1/sessions/0b1d9815-165e-42e2-8867-35bc03789e00/redirect',
          ],
        }),
      ),
    ),
    token_id: v.pipe(
      v.string(),
      v.description(
        'Generated customer token. This token will be used to create a new order for the subscription using the Create a New order using token API.',
      ),
      v.metadata({ examples: ['0b1d9815-165e-42e2-8867-35bc03789e00'] }),
    ),
  }),
  v.metadata({ ref: 'customer_token_creation_response' }),
)

export type CustomerTokenCreationResponse = v.InferOutput<
  typeof CustomerTokenCreationResponseSchema
>

export const MerchantSessionSchema = v.pipe(
  v.object({
    client_token: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4096)),
      v.description(
        'Client token to be passed to the JS client while initializing the JS SDK in the next step.',
      ),
      v.metadata({
        examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.ewogICJzZXNzaW9uX2lkIiA6ICIw'],
      }),
    ),
    payment_method_categories: v.optional(
      v.pipe(
        v.pipe(
          v.array(PaymentMethodCategorySchema),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Available payment method categories for this particular session'),
      ),
    ),
    session_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
      v.description(
        'ID of the created session. Please use this ID to share with Klarna for identifying any issues during integration.',
      ),
      v.metadata({ examples: ['0b1d9815-165e-42e2-8867-35bc03789e00'] }),
    ),
  }),
  v.metadata({ ref: 'merchant_session' }),
)

export type MerchantSession = v.InferOutput<typeof MerchantSessionSchema>

export const OptionsSchema = v.pipe(
  v.partial(
    v.object({
      color_border: v.pipe(
        v.pipe(v.string(), v.regex(/^#[A-Fa-f0-9]{6}$/)),
        v.description(
          'Color for the border of elements within the iFrame. Value should be a CSS hex color, e.g. "#FF9900"',
        ),
        v.metadata({ examples: ['#FF9900'] }),
      ),
      color_border_selected: v.pipe(
        v.pipe(v.string(), v.regex(/^#[A-Fa-f0-9]{6}$/)),
        v.description(
          'Color for the border of elements within the iFrame when selected by the customer. Value should be a CSS hex color, e.g. "#FF9900"',
        ),
        v.metadata({ examples: ['#FF9900'] }),
      ),
      color_details: v.pipe(
        v.pipe(v.string(), v.regex(/^#[A-Fa-f0-9]{6}$/)),
        v.description(
          'Color for the bullet points within the iFrame. Value should be a CSS hex color, e.g. "#FF9900"',
        ),
        v.metadata({ examples: ['#FF9900'] }),
      ),
      color_text: v.pipe(
        v.pipe(v.string(), v.regex(/^#[A-Fa-f0-9]{6}$/)),
        v.description(
          'Color for the texts within the iFrame. Value should be a CSS hex color, e.g. "#FF9900"',
        ),
        v.metadata({ examples: ['#FF9900'] }),
      ),
      radius_border: v.pipe(
        v.string(),
        v.description('Radius for the border of elements within the iFrame.'),
        v.metadata({ examples: ['5px'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'options' }),
)

export type Options = v.InferOutput<typeof OptionsSchema>

export const OrderSchema = v.pipe(
  v.object({
    authorized_payment_method: v.optional(AuthorizedPaymentMethodSchema),
    fraud_status: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Fraud status for the order. Either ACCEPTED or PENDING. If ACCEPTED, the order could be captured. If PENDING, please wait till you receive the notification from Klarna in the notification URL that the order has been approved. You can find additional information here.',
        ),
      ),
    ),
    order_id: v.pipe(
      v.string(),
      v.description(
        'Unique order ID of the transaction. This ID will be used for all order management processes.',
      ),
    ),
    redirect_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'URL to redirect the customer to after placing the order. This is a Klarna URL to which the merchant should redirect the customer to. Klarna will place a cookie in the customer’s browser (if redirected) and redirect the customer back to the confirmation URL provided by the merchant. This is not a mandatory step but a recommended one to improve the returning customer’s experience. It is a spontaneous step and does not harm the customer’s experience.',
        ),
        v.metadata({
          examples: [
            'https://credit.klarna.com/v1/sessions/0b1d9815-165e-42e2-8867-35bc03789e00/redirect',
          ],
        }),
      ),
    ),
  }),
  v.metadata({ ref: 'order' }),
)

export type Order = v.InferOutput<typeof OrderSchema>

export const SessionSchema = v.pipe(
  v.partial(
    v.object({
      acquiring_channel: v.pipe(
        v.picklist(['ECOMMERCE', 'IN_STORE', 'TELESALES']),
        v.description(
          'The acquiring channel in which the session takes place. Ecommerce is default unless specified. Any other values should be defined in the agreement.',
        ),
        v.metadata({ examples: ['ECOMMERCE'] }),
      ),
      attachment: AttachmentSchema,
      authorization_token: v.pipe(
        v.string(),
        v.description('Authorization token.'),
        v.metadata({ readOnly: true }),
      ),
      billing_address: AddressSchema,
      client_token: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4096)),
        v.description('Token to be passed to the JS client'),
        v.metadata({
          examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.ewogICJzZXNzaW9uX2lkIiA6ICIw'],
          readOnly: true,
        }),
      ),
      custom_payment_method_ids: v.pipe(
        v.array(v.string()),
        v.description(
          'Promo codes - The array could be used to define which of the configured payment options within a payment category (pay_later, pay_over_time, etc.) should be shown for this purchase. Discuss with the delivery manager to know about the promo codes that will be configured for your account. The feature could also be used to provide promotional offers to specific customers (eg: 0% financing). Please be informed that the usage of this feature can have commercial implications. ',
        ),
      ),
      customer: CustomerSchema,
      design: v.pipe(
        v.string(),
        v.description(
          'Design package to use in the session. This can only by used if a custom design has been implemented for Klarna Payments and agreed upon in the agreement. It might have a financial impact. Delivery manager will provide the value for the parameter.',
        ),
      ),
      expires_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Session expiration date'),
        v.metadata({ examples: ['2038-01-19T03:14:07.000Z'], readOnly: true }),
      ),
      intent: v.pipe(
        v.picklist(['buy', 'tokenize', 'buy_and_tokenize']),
        v.description(
          'Intent for the session. The field is designed to let partners inform Klarna of the purpose of the customer’s session.',
        ),
        v.metadata({ examples: ['buy'] }),
      ),
      locale: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$/)),
        v.description(
          'Used to define the language and region of the customer. The locale follows the format of (RFC 1766)[https://datatracker.ietf.org/doc/rfc1766/], meaning its value consists of language-country.\nThe following values are applicable:\n\nAT: "de-AT", "de-DE", "en-DE"\nBE: "be-BE", "nl-BE", "fr-BE", "en-BE"\nCH: "it-CH", "de-CH", "fr-CH", "en-CH"\nDE: "de-DE", "de-AT", "en-DE"\nDK: "da-DK", "en-DK"\nES: "es-ES", "ca-ES", "en-ES"\nFI: "fi-FI", "sv-FI", "en-FI"\nGB: "en-GB"\nIT: "it-IT", "en-IT"\nNL: "nl-NL", "en-NL"\nNO: "nb-NO", "en-NO"\nPL: "pl-PL", "en-PL"\nSE: "sv-SE", "en-SE"\nUS: "en-US".',
        ),
        v.metadata({ examples: ['en-GB'] }),
      ),
      merchant_data: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(6000)),
        v.description(
          'Pass through field to send any information about the order to be used later for reference while retrieving the order details (max 6000 characters)',
        ),
        v.metadata({
          examples: [
            '{"order_specific":[{"substore":"Women\'s Fashion","product_name":"Women Sweatshirt"}]}',
          ],
        }),
      ),
      merchant_reference1: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
        v.description("Used for storing merchant's internal order number or other reference."),
        v.metadata({ examples: ['ON4711'] }),
      ),
      merchant_reference2: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
        v.description(
          "Used for storing merchant's internal order number or other reference. The value is available in the settlement files. (max 255 characters).",
        ),
        v.metadata({ examples: ['hdt53h-zdgg6-hdaff2'] }),
      ),
      merchant_urls: MerchantUrlsSchema,
      options: OptionsSchema,
      order_amount: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        v.description(
          'Total amount of the order including tax and any available discounts. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
        ),
        v.metadata({ examples: [2500] }),
      ),
      order_lines: v.pipe(
        v.pipe(v.array(OrderLineSchema), v.minLength(1), v.maxLength(1000)),
        v.description(
          'The array containing list of line items that are part of this order. Maximum of 1000 line items could be processed in a single order.',
        ),
      ),
      order_tax_amount: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        v.description(
          'Total tax amount of the order. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
        ),
        v.metadata({ examples: [475] }),
      ),
      payment_method_categories: v.pipe(
        v.pipe(
          v.array(PaymentMethodCategorySchema),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Available payment method categories'),
        v.metadata({ readOnly: true }),
      ),
      purchase_country: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Za-z]{2,2}$/)),
        v.description(
          'The purchase country of the customer. The billing country always overrides purchase country if the values are different. Formatted according to ISO 3166 alpha-2 standard, e.g. GB, SE, DE, US, etc.',
        ),
        v.metadata({ examples: ['GB'] }),
      ),
      purchase_currency: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Za-z]{3,3}$/)),
        v.description(
          'The purchase currency of the order. Formatted according to ISO 4217 standard, e.g. USD, EUR, SEK, GBP, etc.',
        ),
        v.metadata({ examples: ['GBP'] }),
      ),
      shipping_address: AddressSchema,
      status: v.pipe(
        v.picklist(['complete', 'incomplete']),
        v.description(
          "The current status of the session. Possible values: 'complete', 'incomplete' where 'complete' is set when the order has been placed.",
        ),
        v.metadata({ examples: ['complete'], readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'session' }),
)

export type Session = v.InferOutput<typeof SessionSchema>

export const SessionCreateSchema = v.pipe(
  v.object({
    acquiring_channel: v.optional(
      v.pipe(
        v.picklist(['ECOMMERCE', 'IN_STORE', 'TELESALES']),
        v.description(
          'The acquiring channel in which the session takes place. Ecommerce is default unless specified. Any other values should be defined in the agreement.',
        ),
        v.metadata({ examples: ['ECOMMERCE'] }),
      ),
    ),
    attachment: v.optional(AttachmentSchema),
    authorization_token: v.optional(
      v.pipe(v.string(), v.description('Authorization token.'), v.metadata({ readOnly: true })),
    ),
    billing_address: v.optional(AddressSchema),
    client_token: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4096)),
        v.description('Token to be passed to the JS client'),
        v.metadata({
          examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.ewogICJzZXNzaW9uX2lkIiA6ICIw'],
          readOnly: true,
        }),
      ),
    ),
    custom_payment_method_ids: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Promo codes - The array could be used to define which of the configured payment options within a payment category (pay_later, pay_over_time, etc.) should be shown for this purchase. Discuss with the delivery manager to know about the promo codes that will be configured for your account. The feature could also be used to provide promotional offers to specific customers (eg: 0% financing). Please be informed that the usage of this feature can have commercial implications. ',
        ),
      ),
    ),
    customer: v.optional(CustomerSchema),
    design: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Design package to use in the session. This can only by used if a custom design has been implemented for Klarna Payments and agreed upon in the agreement. It might have a financial impact. Delivery manager will provide the value for the parameter.',
        ),
      ),
    ),
    expires_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Session expiration date'),
        v.metadata({ examples: ['2038-01-19T03:14:07.000Z'], readOnly: true }),
      ),
    ),
    intent: v.optional(
      v.pipe(
        v.picklist(['buy', 'tokenize', 'buy_and_tokenize']),
        v.description(
          'Intent for the session. The field is designed to let partners inform Klarna of the purpose of the customer’s session.',
        ),
        v.metadata({ examples: ['buy'] }),
      ),
    ),
    locale: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$/)),
        v.description(
          'Used to define the language and region of the customer. The locale follows the format of (RFC 1766)[https://datatracker.ietf.org/doc/rfc1766/], meaning its value consists of language-country.\nThe following values are applicable:\n\nAT: "de-AT", "de-DE", "en-DE"\nBE: "be-BE", "nl-BE", "fr-BE", "en-BE"\nCH: "it-CH", "de-CH", "fr-CH", "en-CH"\nDE: "de-DE", "de-AT", "en-DE"\nDK: "da-DK", "en-DK"\nES: "es-ES", "ca-ES", "en-ES"\nFI: "fi-FI", "sv-FI", "en-FI"\nGB: "en-GB"\nIT: "it-IT", "en-IT"\nNL: "nl-NL", "en-NL"\nNO: "nb-NO", "en-NO"\nPL: "pl-PL", "en-PL"\nSE: "sv-SE", "en-SE"\nUS: "en-US". Default value is "en-US".',
        ),
        v.metadata({ examples: ['en-US'] }),
      ),
    ),
    merchant_data: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(6000)),
        v.description(
          'Pass through field to send any information about the order to be used later for reference while retrieving the order details (max 6000 characters)',
        ),
        v.metadata({
          examples: [
            '{"order_specific":[{"substore":"Women\'s Fashion","product_name":"Women Sweatshirt"}]}',
          ],
        }),
      ),
    ),
    merchant_reference1: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
        v.description("Used for storing merchant's internal order number or other reference."),
        v.metadata({ examples: ['ON4711'] }),
      ),
    ),
    merchant_reference2: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
        v.description(
          "Used for storing merchant's internal order number or other reference. The value is available in the settlement files. (max 255 characters).",
        ),
        v.metadata({ examples: ['hdt53h-zdgg6-hdaff2'] }),
      ),
    ),
    merchant_urls: v.optional(MerchantUrlsSchema),
    options: v.optional(OptionsSchema),
    order_amount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      v.description(
        'Total amount of the order including tax and any available discounts. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
      ),
      v.metadata({ examples: [2500] }),
    ),
    order_lines: v.pipe(
      v.pipe(v.array(OrderLineSchema), v.minLength(1), v.maxLength(1000)),
      v.description(
        'The array containing list of line items that are part of this order. Maximum of 1000 line items could be processed in a single order.',
      ),
    ),
    order_tax_amount: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        v.description(
          'Total tax amount of the order. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
        ),
        v.metadata({ examples: [475] }),
      ),
    ),
    payment_method_categories: v.optional(
      v.pipe(
        v.pipe(
          v.array(PaymentMethodCategorySchema),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Available payment method categories'),
        v.metadata({ readOnly: true }),
      ),
    ),
    purchase_country: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z]{2,2}$/)),
      v.description(
        'The purchase country of the customer. The billing country always overrides purchase country if the values are different. Formatted according to ISO 3166 alpha-2 standard, e.g. GB, SE, DE, US, etc.',
      ),
      v.metadata({ examples: ['GB'] }),
    ),
    purchase_currency: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z]{3,3}$/)),
      v.description(
        'The purchase currency of the order. Formatted according to ISO 4217 standard, e.g. USD, EUR, SEK, GBP, etc.',
      ),
      v.metadata({ examples: ['GBP'] }),
    ),
    shipping_address: v.optional(AddressSchema),
    status: v.optional(
      v.pipe(
        v.picklist(['complete', 'incomplete']),
        v.description(
          "The current status of the session. Possible values: 'complete', 'incomplete' where 'complete' is set when the order has been placed.",
        ),
        v.metadata({ examples: ['complete'], readOnly: true }),
      ),
    ),
  }),
  v.metadata({ ref: 'session_create' }),
)

export type SessionCreate = v.InferOutput<typeof SessionCreateSchema>

export const SessionReadSchema = v.pipe(
  v.partial(
    v.object({
      acquiring_channel: v.pipe(
        v.picklist(['ECOMMERCE', 'IN_STORE', 'TELESALES']),
        v.description(
          'The acquiring channel in which the session takes place. Ecommerce is default unless specified. Any other values should be defined in the agreement.',
        ),
        v.metadata({ examples: ['ECOMMERCE'] }),
      ),
      attachment: AttachmentSchema,
      authorization_token: v.pipe(
        v.string(),
        v.description('Authorization token.'),
        v.metadata({ readOnly: true }),
      ),
      billing_address: AddressSchema,
      client_token: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4096)),
        v.description('Token to be passed to the JS client'),
        v.metadata({
          examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.ewogICJzZXNzaW9uX2lkIiA6ICIw'],
          readOnly: true,
        }),
      ),
      custom_payment_method_ids: v.pipe(
        v.array(v.string()),
        v.description(
          'Promo codes - The array could be used to define which of the configured payment options within a payment category (pay_later, pay_over_time, etc.) should be shown for this purchase. Discuss with the delivery manager to know about the promo codes that will be configured for your account. The feature could also be used to provide promotional offers to specific customers (eg: 0% financing). Please be informed that the usage of this feature can have commercial implications. ',
        ),
      ),
      customer: CustomerReadSchema,
      design: v.pipe(
        v.string(),
        v.description(
          'Design package to use in the session. This can only by used if a custom design has been implemented for Klarna Payments and agreed upon in the agreement. It might have a financial impact. Delivery manager will provide the value for the parameter.',
        ),
      ),
      expires_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Session expiration date'),
        v.metadata({ examples: ['2038-01-19T03:14:07.000Z'], readOnly: true }),
      ),
      intent: v.pipe(
        v.picklist(['buy', 'tokenize', 'buy_and_tokenize']),
        v.description(
          'Intent for the session. The field is designed to let partners inform Klarna of the purpose of the customer’s session.',
        ),
        v.metadata({ examples: ['buy'] }),
      ),
      locale: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$/)),
        v.description(
          'Used to define the language and region of the customer. The locale follows the format of (RFC 1766)[https://datatracker.ietf.org/doc/rfc1766/], meaning its value consists of language-country.\nThe following values are applicable:\n\nAT: "de-AT", "de-DE", "en-DE"\nBE: "be-BE", "nl-BE", "fr-BE", "en-BE"\nCH: "it-CH", "de-CH", "fr-CH", "en-CH"\nDE: "de-DE", "de-AT", "en-DE"\nDK: "da-DK", "en-DK"\nES: "es-ES", "ca-ES", "en-ES"\nFI: "fi-FI", "sv-FI", "en-FI"\nGB: "en-GB"\nIT: "it-IT", "en-IT"\nNL: "nl-NL", "en-NL"\nNO: "nb-NO", "en-NO"\nPL: "pl-PL", "en-PL"\nSE: "sv-SE", "en-SE"\nUS: "en-US".',
        ),
        v.metadata({ examples: ['en-GB'] }),
      ),
      merchant_data: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(6000)),
        v.description(
          'Pass through field to send any information about the order to be used later for reference while retrieving the order details (max 6000 characters)',
        ),
        v.metadata({
          examples: [
            '{"order_specific":[{"substore":"Women\'s Fashion","product_name":"Women Sweatshirt"}]}',
          ],
        }),
      ),
      merchant_reference1: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
        v.description("Used for storing merchant's internal order number or other reference."),
        v.metadata({ examples: ['ON4711'] }),
      ),
      merchant_reference2: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
        v.description(
          "Used for storing merchant's internal order number or other reference. The value is available in the settlement files. (max 255 characters).",
        ),
        v.metadata({ examples: ['hdt53h-zdgg6-hdaff2'] }),
      ),
      merchant_urls: MerchantUrlsSchema,
      options: OptionsSchema,
      order_amount: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        v.description(
          'Total amount of the order including tax and any available discounts. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
        ),
        v.metadata({ examples: [2500] }),
      ),
      order_lines: v.pipe(
        v.pipe(v.array(OrderLineSchema), v.minLength(1), v.maxLength(1000)),
        v.description(
          'The array containing list of line items that are part of this order. Maximum of 1000 line items could be processed in a single order.',
        ),
      ),
      order_tax_amount: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        v.description(
          'Total tax amount of the order. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
        ),
        v.metadata({ examples: [475] }),
      ),
      payment_method_categories: v.pipe(
        v.pipe(
          v.array(PaymentMethodCategorySchema),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Available payment method categories'),
        v.metadata({ readOnly: true }),
      ),
      purchase_country: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Za-z]{2,2}$/)),
        v.description(
          'The purchase country of the customer. The billing country always overrides purchase country if the values are different. Formatted according to ISO 3166 alpha-2 standard, e.g. GB, SE, DE, US, etc.',
        ),
        v.metadata({ examples: ['GB'] }),
      ),
      purchase_currency: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Za-z]{3,3}$/)),
        v.description(
          'The purchase currency of the order. Formatted according to ISO 4217 standard, e.g. USD, EUR, SEK, GBP, etc.',
        ),
        v.metadata({ examples: ['GBP'] }),
      ),
      shipping_address: AddressSchema,
      status: v.pipe(
        v.picklist(['complete', 'incomplete']),
        v.description(
          "The current status of the session. Possible values: 'complete', 'incomplete' where 'complete' is set when the order has been placed.",
        ),
        v.metadata({ examples: ['complete'], readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'session_read' }),
)

export type SessionRead = v.InferOutput<typeof SessionReadSchema>
