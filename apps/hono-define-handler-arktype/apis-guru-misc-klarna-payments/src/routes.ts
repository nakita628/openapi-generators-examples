import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AuthorizedPaymentMethodSchema = type({
  'number_of_days?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'number_of_installments?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  type: "'invoice' | 'fixed_amount' | 'base_account' | 'direct_debit' | 'direct_bank_transfer' | 'b2b_invoice' | 'card' | 'slice_it_by_card' | 'pay_later_by_card' | 'pay_by_card' | 'fixed_sum_credit'",
})

export type AuthorizedPaymentMethod = typeof AuthorizedPaymentMethodSchema.infer

export const ErrorV2Schema = type({
  'authorized_payment_method?': AuthorizedPaymentMethodSchema,
  'correlation_id?': 'string',
  'error_code?': 'string',
  'error_messages?': 'string[]',
  'fraud_status?': 'string',
  'reason?': 'string',
})

export type ErrorV2 = typeof ErrorV2Schema.infer

export const AddressSchema = type({
  'attention?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 99 || ctx.mustBe('at most 99 characters'))
    .describe('‘Attn.’ (if applicable). Only applicable for B2B customers.'),
  'city?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 99 || ctx.mustBe('at most 99 characters'))
    .describe('Customer’s city.'),
  'country?': type('string')
    .and(/^[A-Za-z]{2,2}$/)
    .describe(
      'Customer’s country. This value overrides the purchase country if they are different. Should follow the standard of ISO 3166 alpha-2. E.g. GB, US, DE, SE.',
    ),
  'email?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 99 || ctx.mustBe('at most 99 characters'))
    .describe('Customer’s email address.'),
  'family_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 99 || ctx.mustBe('at most 99 characters'))
    .describe(
      "Customers family name in UTF-8 encoding.\nCannot be only numbers, must be more than 1 character.\nAllowed special characters: -'’.\nMore information can be found [in this link](https://docs.klarna.com/klarna-payments/in-depth-knowledge/customer-data-requirements/#details-needed-per-market)",
    ),
  'given_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 99 || ctx.mustBe('at most 99 characters'))
    .describe(
      "Customers given name in UTF-8 encoding.\nCannot be only numbers, must be more than 1 character.\nAllowed special characters: -'’.\nMore information can be found [in this link](https://docs.klarna.com/klarna-payments/in-depth-knowledge/customer-data-requirements/#details-needed-per-market)",
    ),
  'organization_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 99 || ctx.mustBe('at most 99 characters'))
    .describe('Organization name (if applicable). Only applicable for B2B customers.'),
  'phone?': type('string')
    .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
    .narrow((data, ctx) => [...data].length <= 99 || ctx.mustBe('at most 99 characters'))
    .describe('Phone number. Preferably a mobile phone number.'),
  'postal_code?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe(
      'Customer’s postal code. Validation according to Universal Postal Union addressing systems.\nE.g. 12345, W1G OPW.',
    ),
  'region?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 99 || ctx.mustBe('at most 99 characters'))
    .describe(
      'Customer’s region or state - Mandatory for US and AU market. Validations according to ISO 3166-2 format, e.g. OH, NJ, etc.',
    ),
  'street_address?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 99 || ctx.mustBe('at most 99 characters'))
    .describe(
      'Customer’s street address. Regional formatting is required, as follows:\nUK/US/FR: 33 Cavendish Square\nRest of EU: De Ruijterkade 7',
    ),
  'street_address2?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 99 || ctx.mustBe('at most 99 characters'))
    .describe('Customer’s street address. Second Line. '),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe(
      'Customer’s Title. Allowed values per country:\nUK - "Mr", "Ms"\nDE - "Herr", "Frau"\nAT: "Herr, "Frau"\nCH: de-CH: "Herr, "Frau" it-CH: "Sig.", "Sig.ra" fr-CH: "M", "Mme" \nBE: "Dhr.", "Mevr."\nNL: "Dhr.", "Mevr."',
    ),
})

export type Address = typeof AddressSchema.infer

export const AssetUrlsSchema = type({
  'descriptive?': type('string').describe(
    'URL of the descriptive asset. Using this dynamic asset will make sure that any copy update of Klarna will automatically be propagated.',
  ),
  'standard?': type('string').describe(
    'URL of the standard asset. Using this dynamic asset will make sure that any copy update of Klarna will automatically be propagated.',
  ),
})

export type AssetUrls = typeof AssetUrlsSchema.infer

export const AttachmentSchema = type({
  body: type('string').describe(
    'The content of the extra merchant data should be presented as a string inside this property. The body should be an object containing any of the keys and sub-objects described below serialized to JSON. More information on that object can be found [here](https://developers.klarna.com/api/#attachment-schema).',
  ),
  content_type: type('string').describe(
    'The content type of the body. It is usually represented as "application/vnd.klarna.internal.emd-v2+json"',
  ),
})

export type Attachment = typeof AttachmentSchema.infer

export const CustomerSchema = type({
  'date_of_birth?': type('string').describe('Customer’s date of birth. The format is ‘yyyy-mm-dd’'),
  'gender?': type('string').describe('Customer’s gender - ‘male’ or ‘female’'),
  'last_four_ssn?': type('string')
    .and(/^([0-9]{4}|[0-9]{9})$/)
    .describe(
      "Last four digits of the customer's social security number. This value is available for US customers.",
    ),
  'national_identification_number?': type('string').describe(
    "The customer's national identification number. This value is available for EU customers utilizing national identification numbers.",
  ),
  'organization_entity_type?': type(
    "'LIMITED_COMPANY' | 'PUBLIC_LIMITED_COMPANY' | 'ENTREPRENEURIAL_COMPANY' | 'LIMITED_PARTNERSHIP_LIMITED_COMPANY' | 'LIMITED_PARTNERSHIP' | 'GENERAL_PARTNERSHIP' | 'REGISTERED_SOLE_TRADER' | 'SOLE_TRADER' | 'CIVIL_LAW_PARTNERSHIP' | 'PUBLIC_INSTITUTION' | 'OTHER'",
  ).describe('Organization entity type. Only applicable for B2B customers.'),
  'organization_registration_id?': type('string').describe(
    'Organization registration id. Only applicable for B2B customers.',
  ),
  'title?': type('string').describe(
    'Customer’s Title. Allowed values per country:\nUK - "Mr", "Ms"\nDE - "Herr", "Frau"\nAT: "Herr, "Frau"\nCH: de-CH: "Herr, "Frau" it-CH: "Sig.", "Sig.ra" fr-CH: "M", "Mme" \nBE: "Dhr.", "Mevr."\nNL: "Dhr.", "Mevr."',
  ),
  'type?': type('string')
    .and(/^(person|organization)$/)
    .describe(
      'Type of customer in the session. If nothing is added, a B2C session will be the default. If it is a b2b-session, you should enter organization to trigger a B2B session.',
    ),
  'vat_id?': type('string').describe('VAT ID. Only applicable for B2B customers.'),
})

export type Customer = typeof CustomerSchema.infer

export const MerchantUrlsSchema = type({
  'authorization?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe(
      'URL for receiving the authorization token when payment is completed. Used for Authorization Callback.',
    ),
  'confirmation?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe(
      'URL of the merchant confirmation page. The consumer will be redirected back to the confirmation page if the consumer is sent to the redirect URL after placing the order. Insert {session.id} and/or {order.id} as placeholder to connect either of those IDs to the URL(max 2000 characters).',
    ),
  'notification?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe(
      'URL for notifications on pending orders. Insert {session.id} and/or {order.id} as placeholder to connect either of those IDs to the URL (max 2000 characters).',
    ),
  'push?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe(
      'URL that will be requested when an order is completed. Should be different than checkout and confirmation URLs. Insert {session.id} and/or {order.id} as placeholder to connect either of those IDs to the URL (max 2000 characters).',
    ),
})

export type MerchantUrls = typeof MerchantUrlsSchema.infer

export const ProductIdentifiersSchema = type({
  'brand?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      "The product's brand name as generally recognized by consumers. If no brand is available for a product, do not supply any value.",
    ),
  'category_path?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 750 || ctx.mustBe('at most 750 characters'))
    .describe(
      "The product's category path as used in the merchant's webshop. Include the full and most detailed category and separate the segments with ' > '",
    ),
  'color?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Color to be shown to the end customer (max 64 characters).'),
  'global_trade_item_number?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      "The product's Global Trade Item Number (GTIN). Common types of GTIN are EAN, ISBN or UPC. Exclude dashes and spaces, where possible",
    ),
  'manufacturer_part_number?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      "The product's Manufacturer Part Number (MPN), which - together with the brand - uniquely identifies a product. Only submit MPNs assigned by a manufacturer and use the most specific MPN possible",
    ),
  'size?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Size to be shown to the end customer (max 64 characters).'),
})

export type ProductIdentifiers = typeof ProductIdentifiersSchema.infer

export const SubscriptionSchema = type({
  interval: type("'DAY' | 'WEEK' | 'MONTH' | 'YEAR'").describe('The cadence unit for this.'),
  interval_count: type('number.integer >= 1').describe('The number of intervals'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The name of the subscription product'),
})

export type Subscription = typeof SubscriptionSchema.infer

export const OrderLineSchema = type({
  'image_url?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe(
      "URL to an image that can be later embedded in communications between Klarna and the customer. (max 1024 characters).\n A minimum of 250x250 px resolution is recommended for the image to look good in the Klarna app, and below 50x50 px won't even show. We recommend using a good sized image (650x650 px or more), however the file size must not exceed 12MB.",
    ),
  'merchant_data?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe(
      "Used for storing merchant's internal order number or other reference. Pass through field. (max 1024 characters)",
    ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Descriptive name of the order line item.'),
  'product_identifiers?': ProductIdentifiersSchema,
  'product_url?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe(
      'URL to the product in the merchant’s webshop that can be later used in communications between Klarna and the customer. (max 1024 characters)',
    ),
  quantity: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Quantity of the order line item. Must be a non-negative number.'),
  'quantity_unit?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 8 || ctx.mustBe('at most 8 characters'))
    .describe(
      'Unit used to describe the quantity, e.g. kg, pcs, etc. If defined the value has to be 1-8 characters.',
    ),
  'reference?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Client facing article number, SKU or similar. Max length is 256 characters.'),
  'subscription?': SubscriptionSchema,
  'tax_rate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .narrow((data, ctx) => data <= 10000n || ctx.mustBe('at most 10000'))
    .describe(
      'Tax rate of the order line. Non-negative value. The percentage value is represented with two implicit decimals. I.e 1900 = 19%.',
    ),
  total_amount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data <= 100000000n || ctx.mustBe('at most 100000000'))
    .describe(
      'Total amount of the order line. Must be defined as minor units. Includes tax and discount. Eg: 2500=25 euros\nValue = (quantity x unit_price) - total_discount_amount. \n(max value: 100000000)',
    ),
  'total_discount_amount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe('Non-negative minor units. Includes tax. Eg: 500=5 euros'),
  'total_tax_amount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Total tax amount of the order line. Must be within ±1 of total_amount - total_amount 10000 / (10000 + tax_rate). Negative when type is discount.',
    ),
  'type?': type('string').describe(
    'Type of the order line item. The possible values are:\n\nphysical\ndiscount\nshipping_fee\nsales_tax\ndigital\ngift_card\nstore_credit\nsurcharge',
  ),
  unit_price: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data <= 100000000n || ctx.mustBe('at most 100000000'))
    .describe(
      'Price for a single unit of the order line. Must be defined as minor units. Includes tax, excludes discount. (max value: 100000000)',
    ),
})

export type OrderLine = typeof OrderLineSchema.infer

export const PaymentMethodCategorySchema = type({
  'asset_urls?': AssetUrlsSchema,
  'identifier?': type('string').describe(
    'ID of the payment method category to be used while loading the widget later.\nThe possible values are:<ul><li>klarna</li><li>pay_later</li><li>pay_now</li><li>pay_over_time</li><li>direct_bank_transfer</li><li>direct_debit</li></ul>',
  ),
  'name?': type('string').describe(
    'Name of the payment method category. These names are dynamic depending on what payment method is in the category. Using this dynamic asset will make sure that any copy update of Klarna will automatically be propagated, or any updates of included payment methods by you.',
  ),
})

export type PaymentMethodCategory = typeof PaymentMethodCategorySchema.infer

export const CreateOrderRequestSchema = type({
  'authorization_token?': type('string').describe('Authorization token.'),
  'auto_capture?': type('boolean').describe('Allow merchant to trigger auto capturing.'),
  'billing_address?': AddressSchema,
  'custom_payment_method_ids?': type('string[]').describe(
    'Promo codes - The array could be used to define which of the configured payment options within a payment category (pay_later, pay_over_time, etc.) should be shown for this purchase. Discuss with the delivery manager to know about the promo codes that will be configured for your account. The feature could also be used to provide promotional offers to specific customers (eg: 0% financing). Please be informed that the usage of this feature can have commercial implications. ',
  ),
  'customer?': CustomerSchema,
  'locale?': type('string')
    .and(/^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$/)
    .describe(
      'Used to define the language and region of the customer. The locale follows the format of (RFC 1766)[https://datatracker.ietf.org/doc/rfc1766/], meaning its value consists of language-country.\nThe following values are applicable:\n\nAT: "de-AT", "de-DE", "en-DE"\nBE: "be-BE", "nl-BE", "fr-BE", "en-BE"\nCH: "it-CH", "de-CH", "fr-CH", "en-CH"\nDE: "de-DE", "de-AT", "en-DE"\nDK: "da-DK", "en-DK"\nES: "es-ES", "ca-ES", "en-ES"\nFI: "fi-FI", "sv-FI", "en-FI"\nGB: "en-GB"\nIT: "it-IT", "en-IT"\nNL: "nl-NL", "en-NL"\nNO: "nb-NO", "en-NO"\nPL: "pl-PL", "en-PL"\nSE: "sv-SE", "en-SE"\nUS: "en-US".',
    ),
  'merchant_data?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 6000 || ctx.mustBe('at most 6000 characters'))
    .describe(
      'Pass through field to send any information about the order to be used later for reference while retrieving the order details (max 6000 characters)',
    ),
  'merchant_reference1?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe("Used for storing merchant's internal order number or other reference."),
  'merchant_reference2?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      "Used for storing merchant's internal order number or other reference. The value is available in the settlement files. (max 255 characters).",
    ),
  'merchant_urls?': MerchantUrlsSchema,
  order_amount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe(
      'Total amount of the order including tax and any available discounts. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
    ),
  order_lines: type(type(OrderLineSchema).array())
    .and(type('1 <= unknown[] <= 1000'))
    .describe(
      'The array containing list of line items that are part of this order. Maximum of 1000 line items could be processed in a single order.',
    ),
  'order_tax_amount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe(
      'Total tax amount of the order. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
    ),
  'payment_method_categories?': type(PaymentMethodCategorySchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Available payment method categories'),
  purchase_country: type('string')
    .and(/^[A-Za-z]{2,2}$/)
    .describe(
      'The purchase country of the customer. The billing country always overrides purchase country if the values are different. Formatted according to ISO 3166 alpha-2 standard, e.g. GB, SE, DE, US, etc.',
    ),
  purchase_currency: type('string')
    .and(/^[A-Za-z]{3,3}$/)
    .describe(
      'The purchase currency of the order. Formatted according to ISO 4217 standard, e.g. USD, EUR, SEK, GBP, etc.',
    ),
  'shipping_address?': AddressSchema,
  'status?': type("'complete' | 'incomplete'").describe(
    "The current status of the session. Possible values: 'complete', 'incomplete' where 'complete' is set when the order has been placed.",
  ),
})

export type CreateOrderRequest = typeof CreateOrderRequestSchema.infer

export const CustomerReadSchema = type({
  'date_of_birth?': type('string').describe('Customer’s date of birth. The format is ‘yyyy-mm-dd’'),
  'gender?': type('string').describe('Customer’s gender - ‘male’ or ‘female’'),
  'organization_entity_type?': type(
    "'LIMITED_COMPANY' | 'PUBLIC_LIMITED_COMPANY' | 'ENTREPRENEURIAL_COMPANY' | 'LIMITED_PARTNERSHIP_LIMITED_COMPANY' | 'LIMITED_PARTNERSHIP' | 'GENERAL_PARTNERSHIP' | 'REGISTERED_SOLE_TRADER' | 'SOLE_TRADER' | 'CIVIL_LAW_PARTNERSHIP' | 'PUBLIC_INSTITUTION' | 'OTHER'",
  ).describe('Organization entity type. Only applicable for B2B customers.'),
  'organization_registration_id?': type('string').describe(
    'Organization registration id. Only applicable for B2B customers.',
  ),
  'title?': type('string').describe(
    'Customer’s Title. Allowed values per country:\nUK - "Mr", "Ms"\nDE - "Herr", "Frau"\nAT: "Herr, "Frau"\nCH: de-CH: "Herr, "Frau" it-CH: "Sig.", "Sig.ra" fr-CH: "M", "Mme" \nBE: "Dhr.", "Mevr."\nNL: "Dhr.", "Mevr."',
  ),
  'type?': type('string').describe(
    'Type of customer in the session. If nothing is added, a B2C session will be the default. If it is a b2b-session, you should enter organization to trigger a B2B session.',
  ),
  'vat_id?': type('string').describe('VAT ID. Only applicable for B2B customers.'),
})

export type CustomerRead = typeof CustomerReadSchema.infer

export const CustomerReadCreateTokenSchema = type({
  'date_of_birth?': type('string').describe('Customer’s date of birth. The format is ‘yyyy-mm-dd’'),
  'gender?': type('string').describe('Customer’s gender - ‘male’ or ‘female’'),
})

export type CustomerReadCreateToken = typeof CustomerReadCreateTokenSchema.infer

export const CustomerTokenCreationRequestSchema = type({
  'billing_address?': AddressSchema,
  'customer?': CustomerSchema,
  description: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Description of the purpose of the token.'),
  intended_use: type("'SUBSCRIPTION'").describe('Intended use for the token.'),
  locale: type('string')
    .and(/^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$/)
    .describe("RFC 1766 customer's locale."),
  purchase_country: type('string')
    .and(/^[A-Za-z]{2,2}$/)
    .describe('ISO 3166 alpha-2 purchase country.'),
  purchase_currency: type('string')
    .and(/^[A-Za-z]{3,3}$/)
    .describe('ISO 4217 purchase currency.'),
})

export type CustomerTokenCreationRequest = typeof CustomerTokenCreationRequestSchema.infer

export const CustomerTokenCreationResponseSchema = type({
  'billing_address?': AddressSchema,
  'customer?': CustomerReadCreateTokenSchema,
  'payment_method_reference?': type('string').describe(
    'Used to connect customers with payment method when it is present.',
  ),
  'redirect_url?': type('string').describe(
    'URL to redirect the customer to after placing the order. This is a Klarna URL where Klarna will place a cookie in the customer’s browser (if redirected) and redirect the customer back to the confirmation URL provided by the merchant. This is not a mandatory step but a recommended one to improve the returning customer’s experience.',
  ),
  token_id: type('string').describe(
    'Generated customer token. This token will be used to create a new order for the subscription using the Create a New order using token API.',
  ),
})

export type CustomerTokenCreationResponse = typeof CustomerTokenCreationResponseSchema.infer

export const MerchantSessionSchema = type({
  client_token: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
    .describe(
      'Client token to be passed to the JS client while initializing the JS SDK in the next step.',
    ),
  'payment_method_categories?': type(PaymentMethodCategorySchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Available payment method categories for this particular session'),
  session_id: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'ID of the created session. Please use this ID to share with Klarna for identifying any issues during integration.',
    ),
})

export type MerchantSession = typeof MerchantSessionSchema.infer

export const OptionsSchema = type({
  'color_border?': type('string')
    .and(/^#[A-Fa-f0-9]{6}$/)
    .describe(
      'Color for the border of elements within the iFrame. Value should be a CSS hex color, e.g. "#FF9900"',
    ),
  'color_border_selected?': type('string')
    .and(/^#[A-Fa-f0-9]{6}$/)
    .describe(
      'Color for the border of elements within the iFrame when selected by the customer. Value should be a CSS hex color, e.g. "#FF9900"',
    ),
  'color_details?': type('string')
    .and(/^#[A-Fa-f0-9]{6}$/)
    .describe(
      'Color for the bullet points within the iFrame. Value should be a CSS hex color, e.g. "#FF9900"',
    ),
  'color_text?': type('string')
    .and(/^#[A-Fa-f0-9]{6}$/)
    .describe(
      'Color for the texts within the iFrame. Value should be a CSS hex color, e.g. "#FF9900"',
    ),
  'radius_border?': type('string').describe('Radius for the border of elements within the iFrame.'),
})

export type Options = typeof OptionsSchema.infer

export const OrderSchema = type({
  'authorized_payment_method?': AuthorizedPaymentMethodSchema,
  'fraud_status?': type('string').describe(
    'Fraud status for the order. Either ACCEPTED or PENDING. If ACCEPTED, the order could be captured. If PENDING, please wait till you receive the notification from Klarna in the notification URL that the order has been approved. You can find additional information here.',
  ),
  order_id: type('string').describe(
    'Unique order ID of the transaction. This ID will be used for all order management processes.',
  ),
  'redirect_url?': type('string').describe(
    'URL to redirect the customer to after placing the order. This is a Klarna URL to which the merchant should redirect the customer to. Klarna will place a cookie in the customer’s browser (if redirected) and redirect the customer back to the confirmation URL provided by the merchant. This is not a mandatory step but a recommended one to improve the returning customer’s experience. It is a spontaneous step and does not harm the customer’s experience.',
  ),
})

export type Order = typeof OrderSchema.infer

export const SessionSchema = type({
  'acquiring_channel?': type("'ECOMMERCE' | 'IN_STORE' | 'TELESALES'").describe(
    'The acquiring channel in which the session takes place. Ecommerce is default unless specified. Any other values should be defined in the agreement.',
  ),
  'attachment?': AttachmentSchema,
  'authorization_token?': type('string').describe('Authorization token.'),
  'billing_address?': AddressSchema,
  'client_token?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
    .describe('Token to be passed to the JS client'),
  'custom_payment_method_ids?': type('string[]').describe(
    'Promo codes - The array could be used to define which of the configured payment options within a payment category (pay_later, pay_over_time, etc.) should be shown for this purchase. Discuss with the delivery manager to know about the promo codes that will be configured for your account. The feature could also be used to provide promotional offers to specific customers (eg: 0% financing). Please be informed that the usage of this feature can have commercial implications. ',
  ),
  'customer?': CustomerSchema,
  'design?': type('string').describe(
    'Design package to use in the session. This can only by used if a custom design has been implemented for Klarna Payments and agreed upon in the agreement. It might have a financial impact. Delivery manager will provide the value for the parameter.',
  ),
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Session expiration date'),
  'intent?': type("'buy' | 'tokenize' | 'buy_and_tokenize'").describe(
    'Intent for the session. The field is designed to let partners inform Klarna of the purpose of the customer’s session.',
  ),
  'locale?': type('string')
    .and(/^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$/)
    .describe(
      'Used to define the language and region of the customer. The locale follows the format of (RFC 1766)[https://datatracker.ietf.org/doc/rfc1766/], meaning its value consists of language-country.\nThe following values are applicable:\n\nAT: "de-AT", "de-DE", "en-DE"\nBE: "be-BE", "nl-BE", "fr-BE", "en-BE"\nCH: "it-CH", "de-CH", "fr-CH", "en-CH"\nDE: "de-DE", "de-AT", "en-DE"\nDK: "da-DK", "en-DK"\nES: "es-ES", "ca-ES", "en-ES"\nFI: "fi-FI", "sv-FI", "en-FI"\nGB: "en-GB"\nIT: "it-IT", "en-IT"\nNL: "nl-NL", "en-NL"\nNO: "nb-NO", "en-NO"\nPL: "pl-PL", "en-PL"\nSE: "sv-SE", "en-SE"\nUS: "en-US".',
    ),
  'merchant_data?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 6000 || ctx.mustBe('at most 6000 characters'))
    .describe(
      'Pass through field to send any information about the order to be used later for reference while retrieving the order details (max 6000 characters)',
    ),
  'merchant_reference1?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe("Used for storing merchant's internal order number or other reference."),
  'merchant_reference2?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      "Used for storing merchant's internal order number or other reference. The value is available in the settlement files. (max 255 characters).",
    ),
  'merchant_urls?': MerchantUrlsSchema,
  'options?': OptionsSchema,
  'order_amount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe(
      'Total amount of the order including tax and any available discounts. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
    ),
  'order_lines?': type(type(OrderLineSchema).array())
    .and(type('1 <= unknown[] <= 1000'))
    .describe(
      'The array containing list of line items that are part of this order. Maximum of 1000 line items could be processed in a single order.',
    ),
  'order_tax_amount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe(
      'Total tax amount of the order. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
    ),
  'payment_method_categories?': type(PaymentMethodCategorySchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Available payment method categories'),
  'purchase_country?': type('string')
    .and(/^[A-Za-z]{2,2}$/)
    .describe(
      'The purchase country of the customer. The billing country always overrides purchase country if the values are different. Formatted according to ISO 3166 alpha-2 standard, e.g. GB, SE, DE, US, etc.',
    ),
  'purchase_currency?': type('string')
    .and(/^[A-Za-z]{3,3}$/)
    .describe(
      'The purchase currency of the order. Formatted according to ISO 4217 standard, e.g. USD, EUR, SEK, GBP, etc.',
    ),
  'shipping_address?': AddressSchema,
  'status?': type("'complete' | 'incomplete'").describe(
    "The current status of the session. Possible values: 'complete', 'incomplete' where 'complete' is set when the order has been placed.",
  ),
})

export type Session = typeof SessionSchema.infer

export const SessionCreateSchema = type({
  'acquiring_channel?': type("'ECOMMERCE' | 'IN_STORE' | 'TELESALES'").describe(
    'The acquiring channel in which the session takes place. Ecommerce is default unless specified. Any other values should be defined in the agreement.',
  ),
  'attachment?': AttachmentSchema,
  'authorization_token?': type('string').describe('Authorization token.'),
  'billing_address?': AddressSchema,
  'client_token?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
    .describe('Token to be passed to the JS client'),
  'custom_payment_method_ids?': type('string[]').describe(
    'Promo codes - The array could be used to define which of the configured payment options within a payment category (pay_later, pay_over_time, etc.) should be shown for this purchase. Discuss with the delivery manager to know about the promo codes that will be configured for your account. The feature could also be used to provide promotional offers to specific customers (eg: 0% financing). Please be informed that the usage of this feature can have commercial implications. ',
  ),
  'customer?': CustomerSchema,
  'design?': type('string').describe(
    'Design package to use in the session. This can only by used if a custom design has been implemented for Klarna Payments and agreed upon in the agreement. It might have a financial impact. Delivery manager will provide the value for the parameter.',
  ),
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Session expiration date'),
  'intent?': type("'buy' | 'tokenize' | 'buy_and_tokenize'").describe(
    'Intent for the session. The field is designed to let partners inform Klarna of the purpose of the customer’s session.',
  ),
  'locale?': type('string')
    .and(/^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$/)
    .describe(
      'Used to define the language and region of the customer. The locale follows the format of (RFC 1766)[https://datatracker.ietf.org/doc/rfc1766/], meaning its value consists of language-country.\nThe following values are applicable:\n\nAT: "de-AT", "de-DE", "en-DE"\nBE: "be-BE", "nl-BE", "fr-BE", "en-BE"\nCH: "it-CH", "de-CH", "fr-CH", "en-CH"\nDE: "de-DE", "de-AT", "en-DE"\nDK: "da-DK", "en-DK"\nES: "es-ES", "ca-ES", "en-ES"\nFI: "fi-FI", "sv-FI", "en-FI"\nGB: "en-GB"\nIT: "it-IT", "en-IT"\nNL: "nl-NL", "en-NL"\nNO: "nb-NO", "en-NO"\nPL: "pl-PL", "en-PL"\nSE: "sv-SE", "en-SE"\nUS: "en-US". Default value is "en-US".',
    ),
  'merchant_data?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 6000 || ctx.mustBe('at most 6000 characters'))
    .describe(
      'Pass through field to send any information about the order to be used later for reference while retrieving the order details (max 6000 characters)',
    ),
  'merchant_reference1?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe("Used for storing merchant's internal order number or other reference."),
  'merchant_reference2?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      "Used for storing merchant's internal order number or other reference. The value is available in the settlement files. (max 255 characters).",
    ),
  'merchant_urls?': MerchantUrlsSchema,
  'options?': OptionsSchema,
  order_amount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe(
      'Total amount of the order including tax and any available discounts. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
    ),
  order_lines: type(type(OrderLineSchema).array())
    .and(type('1 <= unknown[] <= 1000'))
    .describe(
      'The array containing list of line items that are part of this order. Maximum of 1000 line items could be processed in a single order.',
    ),
  'order_tax_amount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe(
      'Total tax amount of the order. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
    ),
  'payment_method_categories?': type(PaymentMethodCategorySchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Available payment method categories'),
  purchase_country: type('string')
    .and(/^[A-Za-z]{2,2}$/)
    .describe(
      'The purchase country of the customer. The billing country always overrides purchase country if the values are different. Formatted according to ISO 3166 alpha-2 standard, e.g. GB, SE, DE, US, etc.',
    ),
  purchase_currency: type('string')
    .and(/^[A-Za-z]{3,3}$/)
    .describe(
      'The purchase currency of the order. Formatted according to ISO 4217 standard, e.g. USD, EUR, SEK, GBP, etc.',
    ),
  'shipping_address?': AddressSchema,
  'status?': type("'complete' | 'incomplete'").describe(
    "The current status of the session. Possible values: 'complete', 'incomplete' where 'complete' is set when the order has been placed.",
  ),
})

export type SessionCreate = typeof SessionCreateSchema.infer

export const SessionReadSchema = type({
  'acquiring_channel?': type("'ECOMMERCE' | 'IN_STORE' | 'TELESALES'").describe(
    'The acquiring channel in which the session takes place. Ecommerce is default unless specified. Any other values should be defined in the agreement.',
  ),
  'attachment?': AttachmentSchema,
  'authorization_token?': type('string').describe('Authorization token.'),
  'billing_address?': AddressSchema,
  'client_token?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
    .describe('Token to be passed to the JS client'),
  'custom_payment_method_ids?': type('string[]').describe(
    'Promo codes - The array could be used to define which of the configured payment options within a payment category (pay_later, pay_over_time, etc.) should be shown for this purchase. Discuss with the delivery manager to know about the promo codes that will be configured for your account. The feature could also be used to provide promotional offers to specific customers (eg: 0% financing). Please be informed that the usage of this feature can have commercial implications. ',
  ),
  'customer?': CustomerReadSchema,
  'design?': type('string').describe(
    'Design package to use in the session. This can only by used if a custom design has been implemented for Klarna Payments and agreed upon in the agreement. It might have a financial impact. Delivery manager will provide the value for the parameter.',
  ),
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Session expiration date'),
  'intent?': type("'buy' | 'tokenize' | 'buy_and_tokenize'").describe(
    'Intent for the session. The field is designed to let partners inform Klarna of the purpose of the customer’s session.',
  ),
  'locale?': type('string')
    .and(/^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$/)
    .describe(
      'Used to define the language and region of the customer. The locale follows the format of (RFC 1766)[https://datatracker.ietf.org/doc/rfc1766/], meaning its value consists of language-country.\nThe following values are applicable:\n\nAT: "de-AT", "de-DE", "en-DE"\nBE: "be-BE", "nl-BE", "fr-BE", "en-BE"\nCH: "it-CH", "de-CH", "fr-CH", "en-CH"\nDE: "de-DE", "de-AT", "en-DE"\nDK: "da-DK", "en-DK"\nES: "es-ES", "ca-ES", "en-ES"\nFI: "fi-FI", "sv-FI", "en-FI"\nGB: "en-GB"\nIT: "it-IT", "en-IT"\nNL: "nl-NL", "en-NL"\nNO: "nb-NO", "en-NO"\nPL: "pl-PL", "en-PL"\nSE: "sv-SE", "en-SE"\nUS: "en-US".',
    ),
  'merchant_data?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 6000 || ctx.mustBe('at most 6000 characters'))
    .describe(
      'Pass through field to send any information about the order to be used later for reference while retrieving the order details (max 6000 characters)',
    ),
  'merchant_reference1?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe("Used for storing merchant's internal order number or other reference."),
  'merchant_reference2?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      "Used for storing merchant's internal order number or other reference. The value is available in the settlement files. (max 255 characters).",
    ),
  'merchant_urls?': MerchantUrlsSchema,
  'options?': OptionsSchema,
  'order_amount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe(
      'Total amount of the order including tax and any available discounts. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
    ),
  'order_lines?': type(type(OrderLineSchema).array())
    .and(type('1 <= unknown[] <= 1000'))
    .describe(
      'The array containing list of line items that are part of this order. Maximum of 1000 line items could be processed in a single order.',
    ),
  'order_tax_amount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .describe(
      'Total tax amount of the order. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
    ),
  'payment_method_categories?': type(PaymentMethodCategorySchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Available payment method categories'),
  'purchase_country?': type('string')
    .and(/^[A-Za-z]{2,2}$/)
    .describe(
      'The purchase country of the customer. The billing country always overrides purchase country if the values are different. Formatted according to ISO 3166 alpha-2 standard, e.g. GB, SE, DE, US, etc.',
    ),
  'purchase_currency?': type('string')
    .and(/^[A-Za-z]{3,3}$/)
    .describe(
      'The purchase currency of the order. Formatted according to ISO 4217 standard, e.g. USD, EUR, SEK, GBP, etc.',
    ),
  'shipping_address?': AddressSchema,
  'status?': type("'complete' | 'incomplete'").describe(
    "The current status of the session. Possible values: 'complete', 'incomplete' where 'complete' is set when the order has been placed.",
  ),
})

export type SessionRead = typeof SessionReadSchema.infer

export const deletePaymentsV1AuthorizationsAuthorizationTokenHandler = defineHandler({
  param: { '~standard': type({ authorizationToken: 'string' })['~standard'] },
})

export const postPaymentsV1AuthorizationsAuthorizationTokenCustomerTokenHandler = defineHandler({
  param: { '~standard': type({ authorizationToken: 'string' })['~standard'] },
  json: { '~standard': CustomerTokenCreationRequestSchema['~standard'] },
  response: { '~standard': CustomerTokenCreationResponseSchema['~standard'] },
})

export const postPaymentsV1AuthorizationsAuthorizationTokenOrderHandler = defineHandler({
  param: { '~standard': type({ authorizationToken: 'string' })['~standard'] },
  json: { '~standard': CreateOrderRequestSchema['~standard'] },
  response: { '~standard': OrderSchema['~standard'] },
})

export const postPaymentsV1SessionsHandler = defineHandler({
  json: { '~standard': SessionCreateSchema['~standard'] },
  response: { '~standard': MerchantSessionSchema['~standard'] },
})

export const getPaymentsV1SessionsSessionIdHandler = defineHandler({
  param: { '~standard': type({ session_id: 'string' })['~standard'] },
  response: { '~standard': SessionReadSchema['~standard'] },
})

export const postPaymentsV1SessionsSessionIdHandler = defineHandler({
  param: { '~standard': type({ session_id: 'string' })['~standard'] },
  json: { '~standard': SessionSchema['~standard'] },
})
