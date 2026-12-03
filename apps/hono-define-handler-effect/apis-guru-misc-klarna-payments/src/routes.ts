import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AuthorizedPaymentMethodSchema = Schema.Struct({
  number_of_days: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  number_of_installments: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  type: Schema.Literals([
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
})

export type AuthorizedPaymentMethod = Schema.Schema.Type<typeof AuthorizedPaymentMethodSchema>

export const ErrorV2Schema = Schema.Struct({
  authorized_payment_method: Schema.optionalKey(AuthorizedPaymentMethodSchema),
  correlation_id: Schema.optionalKey(Schema.String),
  error_code: Schema.optionalKey(Schema.String),
  error_messages: Schema.optionalKey(Schema.Array(Schema.String)),
  fraud_status: Schema.optionalKey(Schema.String),
  reason: Schema.optionalKey(Schema.String),
})

export type ErrorV2 = Schema.Schema.Type<typeof ErrorV2Schema>

export const AddressSchema = Schema.Struct({
  attention: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 99, {
        expected: 'a string of at most 99 characters',
      }),
    ).annotate({
      description: '‘Attn.’ (if applicable). Only applicable for B2B customers.',
      jsonSchemaExamples: ['Attn'],
    }),
  ),
  city: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 99, {
        expected: 'a string of at most 99 characters',
      }),
    ).annotate({ description: 'Customer’s city.', jsonSchemaExamples: ['London'] }),
  ),
  country: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[A-Za-z]{2,2}$/)).annotate({
      description:
        'Customer’s country. This value overrides the purchase country if they are different. Should follow the standard of ISO 3166 alpha-2. E.g. GB, US, DE, SE.',
      jsonSchemaExamples: ['GB'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 99, {
        expected: 'a string of at most 99 characters',
      }),
    ).annotate({
      description: 'Customer’s email address.',
      jsonSchemaExamples: ['test.sam@test.com'],
    }),
  ),
  family_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 99, {
        expected: 'a string of at most 99 characters',
      }),
    ).annotate({
      description:
        "Customers family name in UTF-8 encoding.\nCannot be only numbers, must be more than 1 character.\nAllowed special characters: -'’.\nMore information can be found [in this link](https://docs.klarna.com/klarna-payments/in-depth-knowledge/customer-data-requirements/#details-needed-per-market)",
      jsonSchemaExamples: ['Andersson'],
    }),
  ),
  given_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 99, {
        expected: 'a string of at most 99 characters',
      }),
    ).annotate({
      description:
        "Customers given name in UTF-8 encoding.\nCannot be only numbers, must be more than 1 character.\nAllowed special characters: -'’.\nMore information can be found [in this link](https://docs.klarna.com/klarna-payments/in-depth-knowledge/customer-data-requirements/#details-needed-per-market)",
      jsonSchemaExamples: ['Adam'],
    }),
  ),
  organization_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 99, {
        expected: 'a string of at most 99 characters',
      }),
    ).annotate({
      description: 'Organization name (if applicable). Only applicable for B2B customers.',
    }),
  ),
  phone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 5, {
        expected: 'a string of at least 5 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 99, {
        expected: 'a string of at most 99 characters',
      }),
    ).annotate({
      description: 'Phone number. Preferably a mobile phone number.',
      jsonSchemaExamples: ['+44795465131'],
    }),
  ),
  postal_code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({
      description:
        'Customer’s postal code. Validation according to Universal Postal Union addressing systems.\nE.g. 12345, W1G OPW.',
      jsonSchemaExamples: ['W1G 0PW'],
    }),
  ),
  region: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 99, {
        expected: 'a string of at most 99 characters',
      }),
    ).annotate({
      description:
        'Customer’s region or state - Mandatory for US and AU market. Validations according to ISO 3166-2 format, e.g. OH, NJ, etc.',
      jsonSchemaExamples: ['OH'],
    }),
  ),
  street_address: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 99, {
        expected: 'a string of at most 99 characters',
      }),
    ).annotate({
      description:
        'Customer’s street address. Regional formatting is required, as follows:\nUK/US/FR: 33 Cavendish Square\nRest of EU: De Ruijterkade 7',
      jsonSchemaExamples: ['33 Cavendish Square'],
    }),
  ),
  street_address2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 99, {
        expected: 'a string of at most 99 characters',
      }),
    ).annotate({
      description: 'Customer’s street address. Second Line. ',
      jsonSchemaExamples: ['Floor 22 / Flat 2'],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({
      description:
        'Customer’s Title. Allowed values per country:\nUK - "Mr", "Ms"\nDE - "Herr", "Frau"\nAT: "Herr, "Frau"\nCH: de-CH: "Herr, "Frau" it-CH: "Sig.", "Sig.ra" fr-CH: "M", "Mme" \nBE: "Dhr.", "Mevr."\nNL: "Dhr.", "Mevr."',
      jsonSchemaExamples: ['Mr.'],
    }),
  ),
})

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const AssetUrlsSchema = Schema.Struct({
  descriptive: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL of the descriptive asset. Using this dynamic asset will make sure that any copy update of Klarna will automatically be propagated.',
      jsonSchemaExamples: [
        'https://x.klarnacdn.net/payment-method/assets/badges/generic/klarna.svg',
      ],
    }),
  ),
  standard: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL of the standard asset. Using this dynamic asset will make sure that any copy update of Klarna will automatically be propagated.',
      jsonSchemaExamples: [
        'https://x.klarnacdn.net/payment-method/assets/badges/generic/klarna.svg',
      ],
    }),
  ),
})

export type AssetUrls = Schema.Schema.Type<typeof AssetUrlsSchema>

export const AttachmentSchema = Schema.Struct({
  body: Schema.String.annotate({
    description:
      'The content of the extra merchant data should be presented as a string inside this property. The body should be an object containing any of the keys and sub-objects described below serialized to JSON. More information on that object can be found [here](https://developers.klarna.com/api/#attachment-schema).',
    jsonSchemaExamples: [
      '{"customer_account_info":[{"unique_account_identifier":"test@gmail.com","account_registration_date":"2017-02-13T10:49:20Z","account_last_modified":"2019-03-13T11:45:27Z"}]}',
    ],
  }),
  content_type: Schema.String.annotate({
    description:
      'The content type of the body. It is usually represented as "application/vnd.klarna.internal.emd-v2+json"',
    jsonSchemaExamples: ['application/vnd.klarna.internal.emd-v2+json'],
  }),
})

export type Attachment = Schema.Schema.Type<typeof AttachmentSchema>

export const CustomerSchema = Schema.Struct({
  date_of_birth: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Customer’s date of birth. The format is ‘yyyy-mm-dd’',
      jsonSchemaExamples: ['1978-12-31'],
    }),
  ),
  gender: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Customer’s gender - ‘male’ or ‘female’',
      jsonSchemaExamples: ['male'],
    }),
  ),
  last_four_ssn: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^([0-9]{4}|[0-9]{9})$/)).annotate({
      description:
        "Last four digits of the customer's social security number. This value is available for US customers.",
    }),
  ),
  national_identification_number: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The customer's national identification number. This value is available for EU customers utilizing national identification numbers.",
    }),
  ),
  organization_entity_type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Organization entity type. Only applicable for B2B customers.' }),
  ),
  organization_registration_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Organization registration id. Only applicable for B2B customers.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Customer’s Title. Allowed values per country:\nUK - "Mr", "Ms"\nDE - "Herr", "Frau"\nAT: "Herr, "Frau"\nCH: de-CH: "Herr, "Frau" it-CH: "Sig.", "Sig.ra" fr-CH: "M", "Mme" \nBE: "Dhr.", "Mevr."\nNL: "Dhr.", "Mevr."',
      jsonSchemaExamples: ['Mr.'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^(person|organization)$/)).annotate({
      description:
        'Type of customer in the session. If nothing is added, a B2C session will be the default. If it is a b2b-session, you should enter organization to trigger a B2B session.',
      jsonSchemaExamples: ['organization'],
    }),
  ),
  vat_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'VAT ID. Only applicable for B2B customers.' }),
  ),
})

export type Customer = Schema.Schema.Type<typeof CustomerSchema>

export const MerchantUrlsSchema = Schema.Struct({
  authorization: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({
      description:
        'URL for receiving the authorization token when payment is completed. Used for Authorization Callback.',
      jsonSchemaExamples: ['https://www.example-url.com/authorization'],
    }),
  ),
  confirmation: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({
      description:
        'URL of the merchant confirmation page. The consumer will be redirected back to the confirmation page if the consumer is sent to the redirect URL after placing the order. Insert {session.id} and/or {order.id} as placeholder to connect either of those IDs to the URL(max 2000 characters).',
      jsonSchemaExamples: ['https://www.example-url.com/confirmation'],
    }),
  ),
  notification: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({
      description:
        'URL for notifications on pending orders. Insert {session.id} and/or {order.id} as placeholder to connect either of those IDs to the URL (max 2000 characters).',
      jsonSchemaExamples: ['https://www.example-url.com/notification'],
    }),
  ),
  push: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({
      description:
        'URL that will be requested when an order is completed. Should be different than checkout and confirmation URLs. Insert {session.id} and/or {order.id} as placeholder to connect either of those IDs to the URL (max 2000 characters).',
      jsonSchemaExamples: ['https://www.example-url.com/push'],
    }),
  ),
})

export type MerchantUrls = Schema.Schema.Type<typeof MerchantUrlsSchema>

export const ProductIdentifiersSchema = Schema.Struct({
  brand: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        "The product's brand name as generally recognized by consumers. If no brand is available for a product, do not supply any value.",
      jsonSchemaExamples: ['shoe-brand'],
    }),
  ),
  category_path: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 750, {
        expected: 'a string of at most 750 characters',
      }),
    ).annotate({
      description:
        "The product's category path as used in the merchant's webshop. Include the full and most detailed category and separate the segments with ' > '",
      jsonSchemaExamples: ['Shoes > Running'],
    }),
  ),
  color: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description: 'Color to be shown to the end customer (max 64 characters).',
      jsonSchemaExamples: ['white'],
    }),
  ),
  global_trade_item_number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description:
        "The product's Global Trade Item Number (GTIN). Common types of GTIN are EAN, ISBN or UPC. Exclude dashes and spaces, where possible",
      jsonSchemaExamples: ['4912345678904'],
    }),
  ),
  manufacturer_part_number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        "The product's Manufacturer Part Number (MPN), which - together with the brand - uniquely identifies a product. Only submit MPNs assigned by a manufacturer and use the most specific MPN possible",
      jsonSchemaExamples: ['AD6654412-334.22'],
    }),
  ),
  size: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description: 'Size to be shown to the end customer (max 64 characters).',
      jsonSchemaExamples: ['small'],
    }),
  ),
})

export type ProductIdentifiers = Schema.Schema.Type<typeof ProductIdentifiersSchema>

export const SubscriptionSchema = Schema.Struct({
  interval: Schema.Literals(['DAY', 'WEEK', 'MONTH', 'YEAR']).annotate({
    description: 'The cadence unit for this.',
  }),
  interval_count: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'The number of intervals',
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'The name of the subscription product' }),
})

export type Subscription = Schema.Schema.Type<typeof SubscriptionSchema>

export const OrderLineSchema = Schema.Struct({
  image_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({
      description:
        "URL to an image that can be later embedded in communications between Klarna and the customer. (max 1024 characters).\n A minimum of 250x250 px resolution is recommended for the image to look good in the Klarna app, and below 50x50 px won't even show. We recommend using a good sized image (650x650 px or more), however the file size must not exceed 12MB.",
      jsonSchemaExamples: ['https://www.exampleobjects.com/logo.png'],
    }),
  ),
  merchant_data: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({
      description:
        "Used for storing merchant's internal order number or other reference. Pass through field. (max 1024 characters)",
      jsonSchemaExamples: [
        '{"customer_account_info":[{"unique_account_identifier":"test@gmail.com","account_registration_date":"2017-02-13T10:49:20Z","account_last_modified":"2019-03-13T11:45:27Z"}]}',
      ],
    }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    description: 'Descriptive name of the order line item.',
    jsonSchemaExamples: ['Running shoe'],
  }),
  product_identifiers: Schema.optionalKey(ProductIdentifiersSchema),
  product_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({
      description:
        'URL to the product in the merchant’s webshop that can be later used in communications between Klarna and the customer. (max 1024 characters)',
      jsonSchemaExamples: ['https://.../AD6654412.html'],
    }),
  ),
  quantity: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({
      description: 'Quantity of the order line item. Must be a non-negative number.',
      jsonSchemaExamples: [1],
    }),
  quantity_unit: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 8, {
        expected: 'a string of at most 8 characters',
      }),
    ).annotate({
      description:
        'Unit used to describe the quantity, e.g. kg, pcs, etc. If defined the value has to be 1-8 characters.',
      jsonSchemaExamples: ['pcs'],
    }),
  ),
  reference: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({
      description: 'Client facing article number, SKU or similar. Max length is 256 characters.',
      jsonSchemaExamples: ['AD6654412'],
    }),
  ),
  subscription: Schema.optionalKey(SubscriptionSchema),
  tax_rate: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
        Schema.isLessThanOrEqualToBigInt(10000n),
      )
      .annotate({
        description:
          'Tax rate of the order line. Non-negative value. The percentage value is represented with two implicit decimals. I.e 1900 = 19%.',
        jsonSchemaExamples: [1900],
      }),
  ),
  total_amount: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isLessThanOrEqualToBigInt(100000000n),
    )
    .annotate({
      description:
        'Total amount of the order line. Must be defined as minor units. Includes tax and discount. Eg: 2500=25 euros\nValue = (quantity x unit_price) - total_discount_amount. \n(max value: 100000000)',
      jsonSchemaExamples: [2500],
    }),
  total_discount_amount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      )
      .annotate({
        description: 'Non-negative minor units. Includes tax. Eg: 500=5 euros',
        jsonSchemaExamples: [500],
      }),
  ),
  total_tax_amount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Total tax amount of the order line. Must be within ±1 of total_amount - total_amount 10000 / (10000 + tax_rate). Negative when type is discount.',
        jsonSchemaExamples: [475],
      }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Type of the order line item. The possible values are:\n\nphysical\ndiscount\nshipping_fee\nsales_tax\ndigital\ngift_card\nstore_credit\nsurcharge',
      jsonSchemaExamples: ['physical'],
    }),
  ),
  unit_price: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isLessThanOrEqualToBigInt(100000000n),
    )
    .annotate({
      description:
        'Price for a single unit of the order line. Must be defined as minor units. Includes tax, excludes discount. (max value: 100000000)',
      jsonSchemaExamples: [2500],
    }),
})

export type OrderLine = Schema.Schema.Type<typeof OrderLineSchema>

export const PaymentMethodCategorySchema = Schema.Struct({
  asset_urls: Schema.optionalKey(AssetUrlsSchema),
  identifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the payment method category to be used while loading the widget later.\nThe possible values are:<ul><li>klarna</li><li>pay_later</li><li>pay_now</li><li>pay_over_time</li><li>direct_bank_transfer</li><li>direct_debit</li></ul>',
      jsonSchemaExamples: ['klarna'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the payment method category. These names are dynamic depending on what payment method is in the category. Using this dynamic asset will make sure that any copy update of Klarna will automatically be propagated, or any updates of included payment methods by you.',
      jsonSchemaExamples: ['Pay with Klarna'],
    }),
  ),
})

export type PaymentMethodCategory = Schema.Schema.Type<typeof PaymentMethodCategorySchema>

export const CreateOrderRequestSchema = Schema.Struct({
  authorization_token: Schema.optionalKey(
    Schema.String.annotate({ description: 'Authorization token.', readOnly: true }),
  ),
  auto_capture: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Allow merchant to trigger auto capturing.',
  }),
  billing_address: Schema.optionalKey(AddressSchema),
  custom_payment_method_ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Promo codes - The array could be used to define which of the configured payment options within a payment category (pay_later, pay_over_time, etc.) should be shown for this purchase. Discuss with the delivery manager to know about the promo codes that will be configured for your account. The feature could also be used to provide promotional offers to specific customers (eg: 0% financing). Please be informed that the usage of this feature can have commercial implications. ',
    }),
  ),
  customer: Schema.optionalKey(CustomerSchema),
  locale: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$/)).annotate({
      description:
        'Used to define the language and region of the customer. The locale follows the format of (RFC 1766)[https://datatracker.ietf.org/doc/rfc1766/], meaning its value consists of language-country.\nThe following values are applicable:\n\nAT: "de-AT", "de-DE", "en-DE"\nBE: "be-BE", "nl-BE", "fr-BE", "en-BE"\nCH: "it-CH", "de-CH", "fr-CH", "en-CH"\nDE: "de-DE", "de-AT", "en-DE"\nDK: "da-DK", "en-DK"\nES: "es-ES", "ca-ES", "en-ES"\nFI: "fi-FI", "sv-FI", "en-FI"\nGB: "en-GB"\nIT: "it-IT", "en-IT"\nNL: "nl-NL", "en-NL"\nNO: "nb-NO", "en-NO"\nPL: "pl-PL", "en-PL"\nSE: "sv-SE", "en-SE"\nUS: "en-US".',
      jsonSchemaExamples: ['en-GB'],
    }),
  ),
  merchant_data: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 6000, {
        expected: 'a string of at most 6000 characters',
      }),
    ).annotate({
      description:
        'Pass through field to send any information about the order to be used later for reference while retrieving the order details (max 6000 characters)',
      jsonSchemaExamples: [
        '{"order_specific":[{"substore":"Women\'s Fashion","product_name":"Women Sweatshirt"}]}',
      ],
    }),
  ),
  merchant_reference1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: "Used for storing merchant's internal order number or other reference.",
      jsonSchemaExamples: ['ON4711'],
    }),
  ),
  merchant_reference2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        "Used for storing merchant's internal order number or other reference. The value is available in the settlement files. (max 255 characters).",
      jsonSchemaExamples: ['hdt53h-zdgg6-hdaff2'],
    }),
  ),
  merchant_urls: Schema.optionalKey(MerchantUrlsSchema),
  order_amount: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({
      description:
        'Total amount of the order including tax and any available discounts. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
      jsonSchemaExamples: [2500],
    }),
  order_lines: Schema.Array(OrderLineSchema)
    .check(Schema.isMinLength(1), Schema.isMaxLength(1000))
    .annotate({
      description:
        'The array containing list of line items that are part of this order. Maximum of 1000 line items could be processed in a single order.',
    }),
  order_tax_amount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      )
      .annotate({
        description:
          'Total tax amount of the order. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
        jsonSchemaExamples: [475],
      }),
  ),
  payment_method_categories: Schema.optionalKey(
    Schema.Array(PaymentMethodCategorySchema)
      .check(Schema.isUnique())
      .annotate({ description: 'Available payment method categories', readOnly: true }),
  ),
  purchase_country: Schema.String.check(Schema.isPattern(/^[A-Za-z]{2,2}$/)).annotate({
    description:
      'The purchase country of the customer. The billing country always overrides purchase country if the values are different. Formatted according to ISO 3166 alpha-2 standard, e.g. GB, SE, DE, US, etc.',
    jsonSchemaExamples: ['GB'],
  }),
  purchase_currency: Schema.String.check(Schema.isPattern(/^[A-Za-z]{3,3}$/)).annotate({
    description:
      'The purchase currency of the order. Formatted according to ISO 4217 standard, e.g. USD, EUR, SEK, GBP, etc.',
    jsonSchemaExamples: ['GBP'],
  }),
  shipping_address: Schema.optionalKey(AddressSchema),
  status: Schema.optionalKey(
    Schema.Literals(['complete', 'incomplete']).annotate({
      description:
        "The current status of the session. Possible values: 'complete', 'incomplete' where 'complete' is set when the order has been placed.",
      jsonSchemaExamples: ['complete'],
      readOnly: true,
    }),
  ),
})

export type CreateOrderRequest = Schema.Schema.Type<typeof CreateOrderRequestSchema>

export const CustomerReadSchema = Schema.Struct({
  date_of_birth: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Customer’s date of birth. The format is ‘yyyy-mm-dd’',
      jsonSchemaExamples: ['1978-12-31'],
    }),
  ),
  gender: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Customer’s gender - ‘male’ or ‘female’',
      jsonSchemaExamples: ['male'],
    }),
  ),
  organization_entity_type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Organization entity type. Only applicable for B2B customers.' }),
  ),
  organization_registration_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Organization registration id. Only applicable for B2B customers.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Customer’s Title. Allowed values per country:\nUK - "Mr", "Ms"\nDE - "Herr", "Frau"\nAT: "Herr, "Frau"\nCH: de-CH: "Herr, "Frau" it-CH: "Sig.", "Sig.ra" fr-CH: "M", "Mme" \nBE: "Dhr.", "Mevr."\nNL: "Dhr.", "Mevr."',
      jsonSchemaExamples: ['Mr.'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Type of customer in the session. If nothing is added, a B2C session will be the default. If it is a b2b-session, you should enter organization to trigger a B2B session.',
      jsonSchemaExamples: ['organization'],
    }),
  ),
  vat_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'VAT ID. Only applicable for B2B customers.' }),
  ),
})

export type CustomerRead = Schema.Schema.Type<typeof CustomerReadSchema>

export const CustomerReadCreateTokenSchema = Schema.Struct({
  date_of_birth: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Customer’s date of birth. The format is ‘yyyy-mm-dd’',
      jsonSchemaExamples: ['1978-12-31'],
    }),
  ),
  gender: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Customer’s gender - ‘male’ or ‘female’',
      jsonSchemaExamples: ['male'],
    }),
  ),
})

export type CustomerReadCreateToken = Schema.Schema.Type<typeof CustomerReadCreateTokenSchema>

export const CustomerTokenCreationRequestSchema = Schema.Struct({
  billing_address: Schema.optionalKey(AddressSchema),
  customer: Schema.optionalKey(CustomerSchema),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'Description of the purpose of the token.' }),
  intended_use: Schema.Literal('SUBSCRIPTION').annotate({
    description: 'Intended use for the token.',
  }),
  locale: Schema.String.check(Schema.isPattern(/^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$/)).annotate({
    description: "RFC 1766 customer's locale.",
    jsonSchemaExamples: ['en-GB'],
  }),
  purchase_country: Schema.String.check(Schema.isPattern(/^[A-Za-z]{2,2}$/)).annotate({
    description: 'ISO 3166 alpha-2 purchase country.',
    jsonSchemaExamples: ['GB'],
  }),
  purchase_currency: Schema.String.check(Schema.isPattern(/^[A-Za-z]{3,3}$/)).annotate({
    description: 'ISO 4217 purchase currency.',
    jsonSchemaExamples: ['GBP'],
  }),
})

export type CustomerTokenCreationRequest = Schema.Schema.Type<
  typeof CustomerTokenCreationRequestSchema
>

export const CustomerTokenCreationResponseSchema = Schema.Struct({
  billing_address: Schema.optionalKey(AddressSchema),
  customer: Schema.optionalKey(CustomerReadCreateTokenSchema),
  payment_method_reference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Used to connect customers with payment method when it is present.',
      jsonSchemaExamples: ['0b1d9815-165e-42e2-8867-35bc03789e00'],
    }),
  ),
  redirect_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL to redirect the customer to after placing the order. This is a Klarna URL where Klarna will place a cookie in the customer’s browser (if redirected) and redirect the customer back to the confirmation URL provided by the merchant. This is not a mandatory step but a recommended one to improve the returning customer’s experience.',
      jsonSchemaExamples: [
        'https://credit.klarna.com/v1/sessions/0b1d9815-165e-42e2-8867-35bc03789e00/redirect',
      ],
    }),
  ),
  token_id: Schema.String.annotate({
    description:
      'Generated customer token. This token will be used to create a new order for the subscription using the Create a New order using token API.',
    jsonSchemaExamples: ['0b1d9815-165e-42e2-8867-35bc03789e00'],
  }),
})

export type CustomerTokenCreationResponse = Schema.Schema.Type<
  typeof CustomerTokenCreationResponseSchema
>

export const MerchantSessionSchema = Schema.Struct({
  client_token: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 4096, {
      expected: 'a string of at most 4096 characters',
    }),
  ).annotate({
    description:
      'Client token to be passed to the JS client while initializing the JS SDK in the next step.',
    jsonSchemaExamples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.ewogICJzZXNzaW9uX2lkIiA6ICIw'],
  }),
  payment_method_categories: Schema.optionalKey(
    Schema.Array(PaymentMethodCategorySchema)
      .check(Schema.isUnique())
      .annotate({ description: 'Available payment method categories for this particular session' }),
  ),
  session_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    description:
      'ID of the created session. Please use this ID to share with Klarna for identifying any issues during integration.',
    jsonSchemaExamples: ['0b1d9815-165e-42e2-8867-35bc03789e00'],
  }),
})

export type MerchantSession = Schema.Schema.Type<typeof MerchantSessionSchema>

export const OptionsSchema = Schema.Struct({
  color_border: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^#[A-Fa-f0-9]{6}$/)).annotate({
      description:
        'Color for the border of elements within the iFrame. Value should be a CSS hex color, e.g. "#FF9900"',
      jsonSchemaExamples: ['#FF9900'],
    }),
  ),
  color_border_selected: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^#[A-Fa-f0-9]{6}$/)).annotate({
      description:
        'Color for the border of elements within the iFrame when selected by the customer. Value should be a CSS hex color, e.g. "#FF9900"',
      jsonSchemaExamples: ['#FF9900'],
    }),
  ),
  color_details: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^#[A-Fa-f0-9]{6}$/)).annotate({
      description:
        'Color for the bullet points within the iFrame. Value should be a CSS hex color, e.g. "#FF9900"',
      jsonSchemaExamples: ['#FF9900'],
    }),
  ),
  color_text: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^#[A-Fa-f0-9]{6}$/)).annotate({
      description:
        'Color for the texts within the iFrame. Value should be a CSS hex color, e.g. "#FF9900"',
      jsonSchemaExamples: ['#FF9900'],
    }),
  ),
  radius_border: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Radius for the border of elements within the iFrame.',
      jsonSchemaExamples: ['5px'],
    }),
  ),
})

export type Options = Schema.Schema.Type<typeof OptionsSchema>

export const OrderSchema = Schema.Struct({
  authorized_payment_method: Schema.optionalKey(AuthorizedPaymentMethodSchema),
  fraud_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Fraud status for the order. Either ACCEPTED or PENDING. If ACCEPTED, the order could be captured. If PENDING, please wait till you receive the notification from Klarna in the notification URL that the order has been approved. You can find additional information here.',
    }),
  ),
  order_id: Schema.String.annotate({
    description:
      'Unique order ID of the transaction. This ID will be used for all order management processes.',
  }),
  redirect_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL to redirect the customer to after placing the order. This is a Klarna URL to which the merchant should redirect the customer to. Klarna will place a cookie in the customer’s browser (if redirected) and redirect the customer back to the confirmation URL provided by the merchant. This is not a mandatory step but a recommended one to improve the returning customer’s experience. It is a spontaneous step and does not harm the customer’s experience.',
      jsonSchemaExamples: [
        'https://credit.klarna.com/v1/sessions/0b1d9815-165e-42e2-8867-35bc03789e00/redirect',
      ],
    }),
  ),
})

export type Order = Schema.Schema.Type<typeof OrderSchema>

export const SessionSchema = Schema.Struct({
  acquiring_channel: Schema.optionalKey(
    Schema.Literals(['ECOMMERCE', 'IN_STORE', 'TELESALES']).annotate({
      description:
        'The acquiring channel in which the session takes place. Ecommerce is default unless specified. Any other values should be defined in the agreement.',
      jsonSchemaExamples: ['ECOMMERCE'],
    }),
  ),
  attachment: Schema.optionalKey(AttachmentSchema),
  authorization_token: Schema.optionalKey(
    Schema.String.annotate({ description: 'Authorization token.', readOnly: true }),
  ),
  billing_address: Schema.optionalKey(AddressSchema),
  client_token: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 4096, {
        expected: 'a string of at most 4096 characters',
      }),
    ).annotate({
      description: 'Token to be passed to the JS client',
      jsonSchemaExamples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.ewogICJzZXNzaW9uX2lkIiA6ICIw'],
      readOnly: true,
    }),
  ),
  custom_payment_method_ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Promo codes - The array could be used to define which of the configured payment options within a payment category (pay_later, pay_over_time, etc.) should be shown for this purchase. Discuss with the delivery manager to know about the promo codes that will be configured for your account. The feature could also be used to provide promotional offers to specific customers (eg: 0% financing). Please be informed that the usage of this feature can have commercial implications. ',
    }),
  ),
  customer: Schema.optionalKey(CustomerSchema),
  design: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Design package to use in the session. This can only by used if a custom design has been implemented for Klarna Payments and agreed upon in the agreement. It might have a financial impact. Delivery manager will provide the value for the parameter.',
    }),
  ),
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Session expiration date',
      jsonSchemaExamples: ['2038-01-19T03:14:07.000Z'],
      readOnly: true,
    }),
  ),
  intent: Schema.optionalKey(
    Schema.Literals(['buy', 'tokenize', 'buy_and_tokenize']).annotate({
      description:
        'Intent for the session. The field is designed to let partners inform Klarna of the purpose of the customer’s session.',
      jsonSchemaExamples: ['buy'],
    }),
  ),
  locale: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$/)).annotate({
      description:
        'Used to define the language and region of the customer. The locale follows the format of (RFC 1766)[https://datatracker.ietf.org/doc/rfc1766/], meaning its value consists of language-country.\nThe following values are applicable:\n\nAT: "de-AT", "de-DE", "en-DE"\nBE: "be-BE", "nl-BE", "fr-BE", "en-BE"\nCH: "it-CH", "de-CH", "fr-CH", "en-CH"\nDE: "de-DE", "de-AT", "en-DE"\nDK: "da-DK", "en-DK"\nES: "es-ES", "ca-ES", "en-ES"\nFI: "fi-FI", "sv-FI", "en-FI"\nGB: "en-GB"\nIT: "it-IT", "en-IT"\nNL: "nl-NL", "en-NL"\nNO: "nb-NO", "en-NO"\nPL: "pl-PL", "en-PL"\nSE: "sv-SE", "en-SE"\nUS: "en-US".',
      jsonSchemaExamples: ['en-GB'],
    }),
  ),
  merchant_data: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 6000, {
        expected: 'a string of at most 6000 characters',
      }),
    ).annotate({
      description:
        'Pass through field to send any information about the order to be used later for reference while retrieving the order details (max 6000 characters)',
      jsonSchemaExamples: [
        '{"order_specific":[{"substore":"Women\'s Fashion","product_name":"Women Sweatshirt"}]}',
      ],
    }),
  ),
  merchant_reference1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: "Used for storing merchant's internal order number or other reference.",
      jsonSchemaExamples: ['ON4711'],
    }),
  ),
  merchant_reference2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        "Used for storing merchant's internal order number or other reference. The value is available in the settlement files. (max 255 characters).",
      jsonSchemaExamples: ['hdt53h-zdgg6-hdaff2'],
    }),
  ),
  merchant_urls: Schema.optionalKey(MerchantUrlsSchema),
  options: Schema.optionalKey(OptionsSchema),
  order_amount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      )
      .annotate({
        description:
          'Total amount of the order including tax and any available discounts. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
        jsonSchemaExamples: [2500],
      }),
  ),
  order_lines: Schema.optionalKey(
    Schema.Array(OrderLineSchema)
      .check(Schema.isMinLength(1), Schema.isMaxLength(1000))
      .annotate({
        description:
          'The array containing list of line items that are part of this order. Maximum of 1000 line items could be processed in a single order.',
      }),
  ),
  order_tax_amount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      )
      .annotate({
        description:
          'Total tax amount of the order. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
        jsonSchemaExamples: [475],
      }),
  ),
  payment_method_categories: Schema.optionalKey(
    Schema.Array(PaymentMethodCategorySchema)
      .check(Schema.isUnique())
      .annotate({ description: 'Available payment method categories', readOnly: true }),
  ),
  purchase_country: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[A-Za-z]{2,2}$/)).annotate({
      description:
        'The purchase country of the customer. The billing country always overrides purchase country if the values are different. Formatted according to ISO 3166 alpha-2 standard, e.g. GB, SE, DE, US, etc.',
      jsonSchemaExamples: ['GB'],
    }),
  ),
  purchase_currency: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[A-Za-z]{3,3}$/)).annotate({
      description:
        'The purchase currency of the order. Formatted according to ISO 4217 standard, e.g. USD, EUR, SEK, GBP, etc.',
      jsonSchemaExamples: ['GBP'],
    }),
  ),
  shipping_address: Schema.optionalKey(AddressSchema),
  status: Schema.optionalKey(
    Schema.Literals(['complete', 'incomplete']).annotate({
      description:
        "The current status of the session. Possible values: 'complete', 'incomplete' where 'complete' is set when the order has been placed.",
      jsonSchemaExamples: ['complete'],
      readOnly: true,
    }),
  ),
})

export type Session = Schema.Schema.Type<typeof SessionSchema>

export const SessionCreateSchema = Schema.Struct({
  acquiring_channel: Schema.optionalKey(
    Schema.Literals(['ECOMMERCE', 'IN_STORE', 'TELESALES']).annotate({
      description:
        'The acquiring channel in which the session takes place. Ecommerce is default unless specified. Any other values should be defined in the agreement.',
      jsonSchemaExamples: ['ECOMMERCE'],
    }),
  ),
  attachment: Schema.optionalKey(AttachmentSchema),
  authorization_token: Schema.optionalKey(
    Schema.String.annotate({ description: 'Authorization token.', readOnly: true }),
  ),
  billing_address: Schema.optionalKey(AddressSchema),
  client_token: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 4096, {
        expected: 'a string of at most 4096 characters',
      }),
    ).annotate({
      description: 'Token to be passed to the JS client',
      jsonSchemaExamples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.ewogICJzZXNzaW9uX2lkIiA6ICIw'],
      readOnly: true,
    }),
  ),
  custom_payment_method_ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Promo codes - The array could be used to define which of the configured payment options within a payment category (pay_later, pay_over_time, etc.) should be shown for this purchase. Discuss with the delivery manager to know about the promo codes that will be configured for your account. The feature could also be used to provide promotional offers to specific customers (eg: 0% financing). Please be informed that the usage of this feature can have commercial implications. ',
    }),
  ),
  customer: Schema.optionalKey(CustomerSchema),
  design: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Design package to use in the session. This can only by used if a custom design has been implemented for Klarna Payments and agreed upon in the agreement. It might have a financial impact. Delivery manager will provide the value for the parameter.',
    }),
  ),
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Session expiration date',
      jsonSchemaExamples: ['2038-01-19T03:14:07.000Z'],
      readOnly: true,
    }),
  ),
  intent: Schema.optionalKey(
    Schema.Literals(['buy', 'tokenize', 'buy_and_tokenize']).annotate({
      description:
        'Intent for the session. The field is designed to let partners inform Klarna of the purpose of the customer’s session.',
      jsonSchemaExamples: ['buy'],
    }),
  ),
  locale: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$/)).annotate({
      description:
        'Used to define the language and region of the customer. The locale follows the format of (RFC 1766)[https://datatracker.ietf.org/doc/rfc1766/], meaning its value consists of language-country.\nThe following values are applicable:\n\nAT: "de-AT", "de-DE", "en-DE"\nBE: "be-BE", "nl-BE", "fr-BE", "en-BE"\nCH: "it-CH", "de-CH", "fr-CH", "en-CH"\nDE: "de-DE", "de-AT", "en-DE"\nDK: "da-DK", "en-DK"\nES: "es-ES", "ca-ES", "en-ES"\nFI: "fi-FI", "sv-FI", "en-FI"\nGB: "en-GB"\nIT: "it-IT", "en-IT"\nNL: "nl-NL", "en-NL"\nNO: "nb-NO", "en-NO"\nPL: "pl-PL", "en-PL"\nSE: "sv-SE", "en-SE"\nUS: "en-US". Default value is "en-US".',
      jsonSchemaExamples: ['en-US'],
    }),
  ),
  merchant_data: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 6000, {
        expected: 'a string of at most 6000 characters',
      }),
    ).annotate({
      description:
        'Pass through field to send any information about the order to be used later for reference while retrieving the order details (max 6000 characters)',
      jsonSchemaExamples: [
        '{"order_specific":[{"substore":"Women\'s Fashion","product_name":"Women Sweatshirt"}]}',
      ],
    }),
  ),
  merchant_reference1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: "Used for storing merchant's internal order number or other reference.",
      jsonSchemaExamples: ['ON4711'],
    }),
  ),
  merchant_reference2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        "Used for storing merchant's internal order number or other reference. The value is available in the settlement files. (max 255 characters).",
      jsonSchemaExamples: ['hdt53h-zdgg6-hdaff2'],
    }),
  ),
  merchant_urls: Schema.optionalKey(MerchantUrlsSchema),
  options: Schema.optionalKey(OptionsSchema),
  order_amount: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    )
    .annotate({
      description:
        'Total amount of the order including tax and any available discounts. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
      jsonSchemaExamples: [2500],
    }),
  order_lines: Schema.Array(OrderLineSchema)
    .check(Schema.isMinLength(1), Schema.isMaxLength(1000))
    .annotate({
      description:
        'The array containing list of line items that are part of this order. Maximum of 1000 line items could be processed in a single order.',
    }),
  order_tax_amount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      )
      .annotate({
        description:
          'Total tax amount of the order. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
        jsonSchemaExamples: [475],
      }),
  ),
  payment_method_categories: Schema.optionalKey(
    Schema.Array(PaymentMethodCategorySchema)
      .check(Schema.isUnique())
      .annotate({ description: 'Available payment method categories', readOnly: true }),
  ),
  purchase_country: Schema.String.check(Schema.isPattern(/^[A-Za-z]{2,2}$/)).annotate({
    description:
      'The purchase country of the customer. The billing country always overrides purchase country if the values are different. Formatted according to ISO 3166 alpha-2 standard, e.g. GB, SE, DE, US, etc.',
    jsonSchemaExamples: ['GB'],
  }),
  purchase_currency: Schema.String.check(Schema.isPattern(/^[A-Za-z]{3,3}$/)).annotate({
    description:
      'The purchase currency of the order. Formatted according to ISO 4217 standard, e.g. USD, EUR, SEK, GBP, etc.',
    jsonSchemaExamples: ['GBP'],
  }),
  shipping_address: Schema.optionalKey(AddressSchema),
  status: Schema.optionalKey(
    Schema.Literals(['complete', 'incomplete']).annotate({
      description:
        "The current status of the session. Possible values: 'complete', 'incomplete' where 'complete' is set when the order has been placed.",
      jsonSchemaExamples: ['complete'],
      readOnly: true,
    }),
  ),
})

export type SessionCreate = Schema.Schema.Type<typeof SessionCreateSchema>

export const SessionReadSchema = Schema.Struct({
  acquiring_channel: Schema.optionalKey(
    Schema.Literals(['ECOMMERCE', 'IN_STORE', 'TELESALES']).annotate({
      description:
        'The acquiring channel in which the session takes place. Ecommerce is default unless specified. Any other values should be defined in the agreement.',
      jsonSchemaExamples: ['ECOMMERCE'],
    }),
  ),
  attachment: Schema.optionalKey(AttachmentSchema),
  authorization_token: Schema.optionalKey(
    Schema.String.annotate({ description: 'Authorization token.', readOnly: true }),
  ),
  billing_address: Schema.optionalKey(AddressSchema),
  client_token: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 4096, {
        expected: 'a string of at most 4096 characters',
      }),
    ).annotate({
      description: 'Token to be passed to the JS client',
      jsonSchemaExamples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.ewogICJzZXNzaW9uX2lkIiA6ICIw'],
      readOnly: true,
    }),
  ),
  custom_payment_method_ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Promo codes - The array could be used to define which of the configured payment options within a payment category (pay_later, pay_over_time, etc.) should be shown for this purchase. Discuss with the delivery manager to know about the promo codes that will be configured for your account. The feature could also be used to provide promotional offers to specific customers (eg: 0% financing). Please be informed that the usage of this feature can have commercial implications. ',
    }),
  ),
  customer: Schema.optionalKey(CustomerReadSchema),
  design: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Design package to use in the session. This can only by used if a custom design has been implemented for Klarna Payments and agreed upon in the agreement. It might have a financial impact. Delivery manager will provide the value for the parameter.',
    }),
  ),
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Session expiration date',
      jsonSchemaExamples: ['2038-01-19T03:14:07.000Z'],
      readOnly: true,
    }),
  ),
  intent: Schema.optionalKey(
    Schema.Literals(['buy', 'tokenize', 'buy_and_tokenize']).annotate({
      description:
        'Intent for the session. The field is designed to let partners inform Klarna of the purpose of the customer’s session.',
      jsonSchemaExamples: ['buy'],
    }),
  ),
  locale: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$/)).annotate({
      description:
        'Used to define the language and region of the customer. The locale follows the format of (RFC 1766)[https://datatracker.ietf.org/doc/rfc1766/], meaning its value consists of language-country.\nThe following values are applicable:\n\nAT: "de-AT", "de-DE", "en-DE"\nBE: "be-BE", "nl-BE", "fr-BE", "en-BE"\nCH: "it-CH", "de-CH", "fr-CH", "en-CH"\nDE: "de-DE", "de-AT", "en-DE"\nDK: "da-DK", "en-DK"\nES: "es-ES", "ca-ES", "en-ES"\nFI: "fi-FI", "sv-FI", "en-FI"\nGB: "en-GB"\nIT: "it-IT", "en-IT"\nNL: "nl-NL", "en-NL"\nNO: "nb-NO", "en-NO"\nPL: "pl-PL", "en-PL"\nSE: "sv-SE", "en-SE"\nUS: "en-US".',
      jsonSchemaExamples: ['en-GB'],
    }),
  ),
  merchant_data: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 6000, {
        expected: 'a string of at most 6000 characters',
      }),
    ).annotate({
      description:
        'Pass through field to send any information about the order to be used later for reference while retrieving the order details (max 6000 characters)',
      jsonSchemaExamples: [
        '{"order_specific":[{"substore":"Women\'s Fashion","product_name":"Women Sweatshirt"}]}',
      ],
    }),
  ),
  merchant_reference1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: "Used for storing merchant's internal order number or other reference.",
      jsonSchemaExamples: ['ON4711'],
    }),
  ),
  merchant_reference2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        "Used for storing merchant's internal order number or other reference. The value is available in the settlement files. (max 255 characters).",
      jsonSchemaExamples: ['hdt53h-zdgg6-hdaff2'],
    }),
  ),
  merchant_urls: Schema.optionalKey(MerchantUrlsSchema),
  options: Schema.optionalKey(OptionsSchema),
  order_amount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      )
      .annotate({
        description:
          'Total amount of the order including tax and any available discounts. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
        jsonSchemaExamples: [2500],
      }),
  ),
  order_lines: Schema.optionalKey(
    Schema.Array(OrderLineSchema)
      .check(Schema.isMinLength(1), Schema.isMaxLength(1000))
      .annotate({
        description:
          'The array containing list of line items that are part of this order. Maximum of 1000 line items could be processed in a single order.',
      }),
  ),
  order_tax_amount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      )
      .annotate({
        description:
          'Total tax amount of the order. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
        jsonSchemaExamples: [475],
      }),
  ),
  payment_method_categories: Schema.optionalKey(
    Schema.Array(PaymentMethodCategorySchema)
      .check(Schema.isUnique())
      .annotate({ description: 'Available payment method categories', readOnly: true }),
  ),
  purchase_country: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[A-Za-z]{2,2}$/)).annotate({
      description:
        'The purchase country of the customer. The billing country always overrides purchase country if the values are different. Formatted according to ISO 3166 alpha-2 standard, e.g. GB, SE, DE, US, etc.',
      jsonSchemaExamples: ['GB'],
    }),
  ),
  purchase_currency: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[A-Za-z]{3,3}$/)).annotate({
      description:
        'The purchase currency of the order. Formatted according to ISO 4217 standard, e.g. USD, EUR, SEK, GBP, etc.',
      jsonSchemaExamples: ['GBP'],
    }),
  ),
  shipping_address: Schema.optionalKey(AddressSchema),
  status: Schema.optionalKey(
    Schema.Literals(['complete', 'incomplete']).annotate({
      description:
        "The current status of the session. Possible values: 'complete', 'incomplete' where 'complete' is set when the order has been placed.",
      jsonSchemaExamples: ['complete'],
      readOnly: true,
    }),
  ),
})

export type SessionRead = Schema.Schema.Type<typeof SessionReadSchema>

export const deletePaymentsV1AuthorizationsAuthorizationTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ authorizationToken: Schema.String })),
})

export const postPaymentsV1AuthorizationsAuthorizationTokenCustomerTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ authorizationToken: Schema.String })),
  json: Schema.toStandardSchemaV1(CustomerTokenCreationRequestSchema),
  response: Schema.toStandardSchemaV1(CustomerTokenCreationResponseSchema),
})

export const postPaymentsV1AuthorizationsAuthorizationTokenOrderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ authorizationToken: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateOrderRequestSchema),
  response: Schema.toStandardSchemaV1(OrderSchema),
})

export const postPaymentsV1SessionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SessionCreateSchema),
  response: Schema.toStandardSchemaV1(MerchantSessionSchema),
})

export const getPaymentsV1SessionsSessionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ session_id: Schema.String })),
  response: Schema.toStandardSchemaV1(SessionReadSchema),
})

export const postPaymentsV1SessionsSessionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ session_id: Schema.String })),
  json: Schema.toStandardSchemaV1(SessionSchema),
})
