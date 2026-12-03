import { t } from 'elysia'

export const AuthorizedPaymentMethodSchema = t.Object({
  number_of_days: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  number_of_installments: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  type: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
})

export const ErrorV2Schema = t.Object({
  authorized_payment_method: t.Optional(AuthorizedPaymentMethodSchema),
  correlation_id: t.Optional(t.String()),
  error_code: t.Optional(t.String()),
  error_messages: t.Optional(t.Array(t.String())),
  fraud_status: t.Optional(t.String()),
  reason: t.Optional(t.String()),
})

export const AddressSchema = t.Object({
  attention: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 99,
      example: 'Attn',
      description: '‘Attn.’ (if applicable). Only applicable for B2B customers.',
    }),
  ),
  city: t.Optional(
    t.String({ minLength: 0, maxLength: 99, example: 'London', description: 'Customer’s city.' }),
  ),
  country: t.Optional(
    t.String({
      pattern: '^[A-Za-z]{2,2}$',
      example: 'GB',
      description:
        'Customer’s country. This value overrides the purchase country if they are different. Should follow the standard of ISO 3166 alpha-2. E.g. GB, US, DE, SE.',
    }),
  ),
  email: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 99,
      example: 'test.sam@test.com',
      description: 'Customer’s email address.',
    }),
  ),
  family_name: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 99,
      example: 'Andersson',
      description:
        "Customers family name in UTF-8 encoding.\nCannot be only numbers, must be more than 1 character.\nAllowed special characters: -'’.\nMore information can be found [in this link](https://docs.klarna.com/klarna-payments/in-depth-knowledge/customer-data-requirements/#details-needed-per-market)",
    }),
  ),
  given_name: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 99,
      example: 'Adam',
      description:
        "Customers given name in UTF-8 encoding.\nCannot be only numbers, must be more than 1 character.\nAllowed special characters: -'’.\nMore information can be found [in this link](https://docs.klarna.com/klarna-payments/in-depth-knowledge/customer-data-requirements/#details-needed-per-market)",
    }),
  ),
  organization_name: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 99,
      description: 'Organization name (if applicable). Only applicable for B2B customers.',
    }),
  ),
  phone: t.Optional(
    t.String({
      minLength: 5,
      maxLength: 99,
      example: '+44795465131',
      description: 'Phone number. Preferably a mobile phone number.',
    }),
  ),
  postal_code: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 10,
      example: 'W1G 0PW',
      description:
        'Customer’s postal code. Validation according to Universal Postal Union addressing systems.\nE.g. 12345, W1G OPW.',
    }),
  ),
  region: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 99,
      example: 'OH',
      description:
        'Customer’s region or state - Mandatory for US and AU market. Validations according to ISO 3166-2 format, e.g. OH, NJ, etc.',
    }),
  ),
  street_address: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 99,
      example: '33 Cavendish Square',
      description:
        'Customer’s street address. Regional formatting is required, as follows:\nUK/US/FR: 33 Cavendish Square\nRest of EU: De Ruijterkade 7',
    }),
  ),
  street_address2: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 99,
      example: 'Floor 22 / Flat 2',
      description: 'Customer’s street address. Second Line. ',
    }),
  ),
  title: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 20,
      example: 'Mr.',
      description:
        'Customer’s Title. Allowed values per country:\nUK - "Mr", "Ms"\nDE - "Herr", "Frau"\nAT: "Herr, "Frau"\nCH: de-CH: "Herr, "Frau" it-CH: "Sig.", "Sig.ra" fr-CH: "M", "Mme" \nBE: "Dhr.", "Mevr."\nNL: "Dhr.", "Mevr."',
    }),
  ),
})

export const AssetUrlsSchema = t.Object({
  descriptive: t.Optional(
    t.String({
      example: 'https://x.klarnacdn.net/payment-method/assets/badges/generic/klarna.svg',
      description:
        'URL of the descriptive asset. Using this dynamic asset will make sure that any copy update of Klarna will automatically be propagated.',
    }),
  ),
  standard: t.Optional(
    t.String({
      example: 'https://x.klarnacdn.net/payment-method/assets/badges/generic/klarna.svg',
      description:
        'URL of the standard asset. Using this dynamic asset will make sure that any copy update of Klarna will automatically be propagated.',
    }),
  ),
})

export const AttachmentSchema = t.Object({
  body: t.String({
    example:
      '{"customer_account_info":[{"unique_account_identifier":"test@gmail.com","account_registration_date":"2017-02-13T10:49:20Z","account_last_modified":"2019-03-13T11:45:27Z"}]}',
    description:
      'The content of the extra merchant data should be presented as a string inside this property. The body should be an object containing any of the keys and sub-objects described below serialized to JSON. More information on that object can be found [here](https://developers.klarna.com/api/#attachment-schema).',
  }),
  content_type: t.String({
    example: 'application/vnd.klarna.internal.emd-v2+json',
    description:
      'The content type of the body. It is usually represented as "application/vnd.klarna.internal.emd-v2+json"',
  }),
})

export const CustomerSchema = t.Object({
  date_of_birth: t.Optional(
    t.String({
      example: '1978-12-31',
      description: 'Customer’s date of birth. The format is ‘yyyy-mm-dd’',
    }),
  ),
  gender: t.Optional(
    t.String({ example: 'male', description: 'Customer’s gender - ‘male’ or ‘female’' }),
  ),
  last_four_ssn: t.Optional(
    t.String({
      pattern: '^([0-9]{4}|[0-9]{9})$',
      description:
        "Last four digits of the customer's social security number. This value is available for US customers.",
    }),
  ),
  national_identification_number: t.Optional(
    t.String({
      description:
        "The customer's national identification number. This value is available for EU customers utilizing national identification numbers.",
    }),
  ),
  organization_entity_type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      {
        description: 'Organization entity type. Only applicable for B2B customers.',
        default: undefined,
      },
    ),
  ),
  organization_registration_id: t.Optional(
    t.String({ description: 'Organization registration id. Only applicable for B2B customers.' }),
  ),
  title: t.Optional(
    t.String({
      example: 'Mr.',
      description:
        'Customer’s Title. Allowed values per country:\nUK - "Mr", "Ms"\nDE - "Herr", "Frau"\nAT: "Herr, "Frau"\nCH: de-CH: "Herr, "Frau" it-CH: "Sig.", "Sig.ra" fr-CH: "M", "Mme" \nBE: "Dhr.", "Mevr."\nNL: "Dhr.", "Mevr."',
    }),
  ),
  type: t.Optional(
    t.String({
      pattern: '^(person|organization)$',
      example: 'organization',
      description:
        'Type of customer in the session. If nothing is added, a B2C session will be the default. If it is a b2b-session, you should enter organization to trigger a B2B session.',
    }),
  ),
  vat_id: t.Optional(t.String({ description: 'VAT ID. Only applicable for B2B customers.' })),
})

export const MerchantUrlsSchema = t.Object({
  authorization: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 2000,
      example: 'https://www.example-url.com/authorization',
      description:
        'URL for receiving the authorization token when payment is completed. Used for Authorization Callback.',
    }),
  ),
  confirmation: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 2000,
      example: 'https://www.example-url.com/confirmation',
      description:
        'URL of the merchant confirmation page. The consumer will be redirected back to the confirmation page if the consumer is sent to the redirect URL after placing the order. Insert {session.id} and/or {order.id} as placeholder to connect either of those IDs to the URL(max 2000 characters).',
    }),
  ),
  notification: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 2000,
      example: 'https://www.example-url.com/notification',
      description:
        'URL for notifications on pending orders. Insert {session.id} and/or {order.id} as placeholder to connect either of those IDs to the URL (max 2000 characters).',
    }),
  ),
  push: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 2000,
      example: 'https://www.example-url.com/push',
      description:
        'URL that will be requested when an order is completed. Should be different than checkout and confirmation URLs. Insert {session.id} and/or {order.id} as placeholder to connect either of those IDs to the URL (max 2000 characters).',
    }),
  ),
})

export const ProductIdentifiersSchema = t.Object({
  brand: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 70,
      example: 'shoe-brand',
      description:
        "The product's brand name as generally recognized by consumers. If no brand is available for a product, do not supply any value.",
    }),
  ),
  category_path: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 750,
      example: 'Shoes > Running',
      description:
        "The product's category path as used in the merchant's webshop. Include the full and most detailed category and separate the segments with ' > '",
    }),
  ),
  color: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 64,
      example: 'white',
      description: 'Color to be shown to the end customer (max 64 characters).',
    }),
  ),
  global_trade_item_number: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 50,
      example: '4912345678904',
      description:
        "The product's Global Trade Item Number (GTIN). Common types of GTIN are EAN, ISBN or UPC. Exclude dashes and spaces, where possible",
    }),
  ),
  manufacturer_part_number: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 70,
      example: 'AD6654412-334.22',
      description:
        "The product's Manufacturer Part Number (MPN), which - together with the brand - uniquely identifies a product. Only submit MPNs assigned by a manufacturer and use the most specific MPN possible",
    }),
  ),
  size: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 64,
      example: 'small',
      description: 'Size to be shown to the end customer (max 64 characters).',
    }),
  ),
})

export const SubscriptionSchema = t.Object({
  interval: t.UnionEnum(['DAY', 'WEEK', 'MONTH', 'YEAR'], {
    description: 'The cadence unit for this.',
    default: undefined,
  }),
  interval_count: t.Integer({
    minimum: 1,
    maximum: 9007199254740991,
    description: 'The number of intervals',
  }),
  name: t.String({
    minLength: 1,
    maxLength: 255,
    description: 'The name of the subscription product',
  }),
})

export const OrderLineSchema = t.Object({
  image_url: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 1024,
      example: 'https://www.exampleobjects.com/logo.png',
      description:
        "URL to an image that can be later embedded in communications between Klarna and the customer. (max 1024 characters).\n A minimum of 250x250 px resolution is recommended for the image to look good in the Klarna app, and below 50x50 px won't even show. We recommend using a good sized image (650x650 px or more), however the file size must not exceed 12MB.",
    }),
  ),
  merchant_data: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 1024,
      example:
        '{"customer_account_info":[{"unique_account_identifier":"test@gmail.com","account_registration_date":"2017-02-13T10:49:20Z","account_last_modified":"2019-03-13T11:45:27Z"}]}',
      description:
        "Used for storing merchant's internal order number or other reference. Pass through field. (max 1024 characters)",
    }),
  ),
  name: t.String({
    minLength: 1,
    maxLength: 255,
    example: 'Running shoe',
    description: 'Descriptive name of the order line item.',
  }),
  product_identifiers: t.Optional(ProductIdentifiersSchema),
  product_url: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 1024,
      example: 'https://.../AD6654412.html',
      description:
        'URL to the product in the merchant’s webshop that can be later used in communications between Klarna and the customer. (max 1024 characters)',
    }),
  ),
  quantity: t.Integer({
    format: 'int64',
    minimum: 0,
    maximum: 9007199254740991,
    example: 1,
    description: 'Quantity of the order line item. Must be a non-negative number.',
  }),
  quantity_unit: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 8,
      example: 'pcs',
      description:
        'Unit used to describe the quantity, e.g. kg, pcs, etc. If defined the value has to be 1-8 characters.',
    }),
  ),
  reference: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 256,
      example: 'AD6654412',
      description: 'Client facing article number, SKU or similar. Max length is 256 characters.',
    }),
  ),
  subscription: t.Optional(SubscriptionSchema),
  tax_rate: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 10000,
      example: 1900,
      description:
        'Tax rate of the order line. Non-negative value. The percentage value is represented with two implicit decimals. I.e 1900 = 19%.',
    }),
  ),
  total_amount: t.Integer({
    format: 'int64',
    maximum: 100000000,
    example: 2500,
    description:
      'Total amount of the order line. Must be defined as minor units. Includes tax and discount. Eg: 2500=25 euros\nValue = (quantity x unit_price) - total_discount_amount. \n(max value: 100000000)',
  }),
  total_discount_amount: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      example: 500,
      description: 'Non-negative minor units. Includes tax. Eg: 500=5 euros',
    }),
  ),
  total_tax_amount: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 475,
      description:
        'Total tax amount of the order line. Must be within ±1 of total_amount - total_amount 10000 / (10000 + tax_rate). Negative when type is discount.',
    }),
  ),
  type: t.Optional(
    t.String({
      example: 'physical',
      description:
        'Type of the order line item. The possible values are:\n\nphysical\ndiscount\nshipping_fee\nsales_tax\ndigital\ngift_card\nstore_credit\nsurcharge',
    }),
  ),
  unit_price: t.Integer({
    format: 'int64',
    maximum: 100000000,
    example: 2500,
    description:
      'Price for a single unit of the order line. Must be defined as minor units. Includes tax, excludes discount. (max value: 100000000)',
  }),
})

export const PaymentMethodCategorySchema = t.Object({
  asset_urls: t.Optional(AssetUrlsSchema),
  identifier: t.Optional(
    t.String({
      example: 'klarna',
      description:
        'ID of the payment method category to be used while loading the widget later.\nThe possible values are:<ul><li>klarna</li><li>pay_later</li><li>pay_now</li><li>pay_over_time</li><li>direct_bank_transfer</li><li>direct_debit</li></ul>',
    }),
  ),
  name: t.Optional(
    t.String({
      example: 'Pay with Klarna',
      description:
        'Name of the payment method category. These names are dynamic depending on what payment method is in the category. Using this dynamic asset will make sure that any copy update of Klarna will automatically be propagated, or any updates of included payment methods by you.',
    }),
  ),
})

export const CreateOrderRequestSchema = t.Object({
  authorization_token: t.ReadonlyOptional(
    t.String({ description: 'Authorization token.', readOnly: true }),
  ),
  auto_capture: t.Optional(
    t.Boolean({ description: 'Allow merchant to trigger auto capturing.', default: false }),
  ),
  billing_address: t.Optional(AddressSchema),
  custom_payment_method_ids: t.Optional(
    t.Array(t.String(), {
      description:
        'Promo codes - The array could be used to define which of the configured payment options within a payment category (pay_later, pay_over_time, etc.) should be shown for this purchase. Discuss with the delivery manager to know about the promo codes that will be configured for your account. The feature could also be used to provide promotional offers to specific customers (eg: 0% financing). Please be informed that the usage of this feature can have commercial implications. ',
    }),
  ),
  customer: t.Optional(CustomerSchema),
  locale: t.Optional(
    t.String({
      pattern: '^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$',
      example: 'en-GB',
      description:
        'Used to define the language and region of the customer. The locale follows the format of (RFC 1766)[https://datatracker.ietf.org/doc/rfc1766/], meaning its value consists of language-country.\nThe following values are applicable:\n\nAT: "de-AT", "de-DE", "en-DE"\nBE: "be-BE", "nl-BE", "fr-BE", "en-BE"\nCH: "it-CH", "de-CH", "fr-CH", "en-CH"\nDE: "de-DE", "de-AT", "en-DE"\nDK: "da-DK", "en-DK"\nES: "es-ES", "ca-ES", "en-ES"\nFI: "fi-FI", "sv-FI", "en-FI"\nGB: "en-GB"\nIT: "it-IT", "en-IT"\nNL: "nl-NL", "en-NL"\nNO: "nb-NO", "en-NO"\nPL: "pl-PL", "en-PL"\nSE: "sv-SE", "en-SE"\nUS: "en-US".',
    }),
  ),
  merchant_data: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 6000,
      example:
        '{"order_specific":[{"substore":"Women\'s Fashion","product_name":"Women Sweatshirt"}]}',
      description:
        'Pass through field to send any information about the order to be used later for reference while retrieving the order details (max 6000 characters)',
    }),
  ),
  merchant_reference1: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 255,
      example: 'ON4711',
      description: "Used for storing merchant's internal order number or other reference.",
    }),
  ),
  merchant_reference2: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 255,
      example: 'hdt53h-zdgg6-hdaff2',
      description:
        "Used for storing merchant's internal order number or other reference. The value is available in the settlement files. (max 255 characters).",
    }),
  ),
  merchant_urls: t.Optional(MerchantUrlsSchema),
  order_amount: t.Integer({
    format: 'int64',
    minimum: 0,
    maximum: 9007199254740991,
    example: 2500,
    description:
      'Total amount of the order including tax and any available discounts. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
  }),
  order_lines: t.Array(OrderLineSchema, {
    minItems: 1,
    maxItems: 1000,
    description:
      'The array containing list of line items that are part of this order. Maximum of 1000 line items could be processed in a single order.',
  }),
  order_tax_amount: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      example: 475,
      description:
        'Total tax amount of the order. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
    }),
  ),
  payment_method_categories: t.ReadonlyOptional(
    t.Array(PaymentMethodCategorySchema, {
      uniqueItems: true,
      description: 'Available payment method categories',
      readOnly: true,
    }),
  ),
  purchase_country: t.String({
    pattern: '^[A-Za-z]{2,2}$',
    example: 'GB',
    description:
      'The purchase country of the customer. The billing country always overrides purchase country if the values are different. Formatted according to ISO 3166 alpha-2 standard, e.g. GB, SE, DE, US, etc.',
  }),
  purchase_currency: t.String({
    pattern: '^[A-Za-z]{3,3}$',
    example: 'GBP',
    description:
      'The purchase currency of the order. Formatted according to ISO 4217 standard, e.g. USD, EUR, SEK, GBP, etc.',
  }),
  shipping_address: t.Optional(AddressSchema),
  status: t.ReadonlyOptional(
    t.UnionEnum(['complete', 'incomplete'], {
      example: 'complete',
      description:
        "The current status of the session. Possible values: 'complete', 'incomplete' where 'complete' is set when the order has been placed.",
      readOnly: true,
      default: undefined,
    }),
  ),
})

export const CustomerReadSchema = t.Object({
  date_of_birth: t.Optional(
    t.String({
      example: '1978-12-31',
      description: 'Customer’s date of birth. The format is ‘yyyy-mm-dd’',
    }),
  ),
  gender: t.Optional(
    t.String({ example: 'male', description: 'Customer’s gender - ‘male’ or ‘female’' }),
  ),
  organization_entity_type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      {
        description: 'Organization entity type. Only applicable for B2B customers.',
        default: undefined,
      },
    ),
  ),
  organization_registration_id: t.Optional(
    t.String({ description: 'Organization registration id. Only applicable for B2B customers.' }),
  ),
  title: t.Optional(
    t.String({
      example: 'Mr.',
      description:
        'Customer’s Title. Allowed values per country:\nUK - "Mr", "Ms"\nDE - "Herr", "Frau"\nAT: "Herr, "Frau"\nCH: de-CH: "Herr, "Frau" it-CH: "Sig.", "Sig.ra" fr-CH: "M", "Mme" \nBE: "Dhr.", "Mevr."\nNL: "Dhr.", "Mevr."',
    }),
  ),
  type: t.Optional(
    t.String({
      example: 'organization',
      description:
        'Type of customer in the session. If nothing is added, a B2C session will be the default. If it is a b2b-session, you should enter organization to trigger a B2B session.',
    }),
  ),
  vat_id: t.Optional(t.String({ description: 'VAT ID. Only applicable for B2B customers.' })),
})

export const CustomerReadCreateTokenSchema = t.Object({
  date_of_birth: t.Optional(
    t.String({
      example: '1978-12-31',
      description: 'Customer’s date of birth. The format is ‘yyyy-mm-dd’',
    }),
  ),
  gender: t.Optional(
    t.String({ example: 'male', description: 'Customer’s gender - ‘male’ or ‘female’' }),
  ),
})

export const CustomerTokenCreationRequestSchema = t.Object({
  billing_address: t.Optional(AddressSchema),
  customer: t.Optional(CustomerSchema),
  description: t.String({
    maxLength: 255,
    description: 'Description of the purpose of the token.',
  }),
  intended_use: t.Literal('SUBSCRIPTION', { description: 'Intended use for the token.' }),
  locale: t.String({
    pattern: '^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$',
    example: 'en-GB',
    description: "RFC 1766 customer's locale.",
  }),
  purchase_country: t.String({
    pattern: '^[A-Za-z]{2,2}$',
    example: 'GB',
    description: 'ISO 3166 alpha-2 purchase country.',
  }),
  purchase_currency: t.String({
    pattern: '^[A-Za-z]{3,3}$',
    example: 'GBP',
    description: 'ISO 4217 purchase currency.',
  }),
})

export const CustomerTokenCreationResponseSchema = t.Object({
  billing_address: t.Optional(AddressSchema),
  customer: t.Optional(CustomerReadCreateTokenSchema),
  payment_method_reference: t.Optional(
    t.String({
      example: '0b1d9815-165e-42e2-8867-35bc03789e00',
      description: 'Used to connect customers with payment method when it is present.',
    }),
  ),
  redirect_url: t.Optional(
    t.String({
      example:
        'https://credit.klarna.com/v1/sessions/0b1d9815-165e-42e2-8867-35bc03789e00/redirect',
      description:
        'URL to redirect the customer to after placing the order. This is a Klarna URL where Klarna will place a cookie in the customer’s browser (if redirected) and redirect the customer back to the confirmation URL provided by the merchant. This is not a mandatory step but a recommended one to improve the returning customer’s experience.',
    }),
  ),
  token_id: t.String({
    example: '0b1d9815-165e-42e2-8867-35bc03789e00',
    description:
      'Generated customer token. This token will be used to create a new order for the subscription using the Create a New order using token API.',
  }),
})

export const MerchantSessionSchema = t.Object({
  client_token: t.String({
    minLength: 0,
    maxLength: 4096,
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.ewogICJzZXNzaW9uX2lkIiA6ICIw',
    description:
      'Client token to be passed to the JS client while initializing the JS SDK in the next step.',
  }),
  payment_method_categories: t.Optional(
    t.Array(PaymentMethodCategorySchema, {
      uniqueItems: true,
      description: 'Available payment method categories for this particular session',
    }),
  ),
  session_id: t.String({
    minLength: 0,
    maxLength: 255,
    example: '0b1d9815-165e-42e2-8867-35bc03789e00',
    description:
      'ID of the created session. Please use this ID to share with Klarna for identifying any issues during integration.',
  }),
})

export const OptionsSchema = t.Object({
  color_border: t.Optional(
    t.String({
      pattern: '^#[A-Fa-f0-9]{6}$',
      example: '#FF9900',
      description:
        'Color for the border of elements within the iFrame. Value should be a CSS hex color, e.g. "#FF9900"',
    }),
  ),
  color_border_selected: t.Optional(
    t.String({
      pattern: '^#[A-Fa-f0-9]{6}$',
      example: '#FF9900',
      description:
        'Color for the border of elements within the iFrame when selected by the customer. Value should be a CSS hex color, e.g. "#FF9900"',
    }),
  ),
  color_details: t.Optional(
    t.String({
      pattern: '^#[A-Fa-f0-9]{6}$',
      example: '#FF9900',
      description:
        'Color for the bullet points within the iFrame. Value should be a CSS hex color, e.g. "#FF9900"',
    }),
  ),
  color_text: t.Optional(
    t.String({
      pattern: '^#[A-Fa-f0-9]{6}$',
      example: '#FF9900',
      description:
        'Color for the texts within the iFrame. Value should be a CSS hex color, e.g. "#FF9900"',
    }),
  ),
  radius_border: t.Optional(
    t.String({
      example: '5px',
      description: 'Radius for the border of elements within the iFrame.',
    }),
  ),
})

export const OrderSchema = t.Object({
  authorized_payment_method: t.Optional(AuthorizedPaymentMethodSchema),
  fraud_status: t.Optional(
    t.String({
      description:
        'Fraud status for the order. Either ACCEPTED or PENDING. If ACCEPTED, the order could be captured. If PENDING, please wait till you receive the notification from Klarna in the notification URL that the order has been approved. You can find additional information here.',
    }),
  ),
  order_id: t.String({
    description:
      'Unique order ID of the transaction. This ID will be used for all order management processes.',
  }),
  redirect_url: t.Optional(
    t.String({
      example:
        'https://credit.klarna.com/v1/sessions/0b1d9815-165e-42e2-8867-35bc03789e00/redirect',
      description:
        'URL to redirect the customer to after placing the order. This is a Klarna URL to which the merchant should redirect the customer to. Klarna will place a cookie in the customer’s browser (if redirected) and redirect the customer back to the confirmation URL provided by the merchant. This is not a mandatory step but a recommended one to improve the returning customer’s experience. It is a spontaneous step and does not harm the customer’s experience.',
    }),
  ),
})

export const SessionSchema = t.Object({
  acquiring_channel: t.Optional(
    t.UnionEnum(['ECOMMERCE', 'IN_STORE', 'TELESALES'], {
      example: 'ECOMMERCE',
      description:
        'The acquiring channel in which the session takes place. Ecommerce is default unless specified. Any other values should be defined in the agreement.',
      default: undefined,
    }),
  ),
  attachment: t.Optional(AttachmentSchema),
  authorization_token: t.ReadonlyOptional(
    t.String({ description: 'Authorization token.', readOnly: true }),
  ),
  billing_address: t.Optional(AddressSchema),
  client_token: t.ReadonlyOptional(
    t.String({
      minLength: 0,
      maxLength: 4096,
      example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.ewogICJzZXNzaW9uX2lkIiA6ICIw',
      description: 'Token to be passed to the JS client',
      readOnly: true,
    }),
  ),
  custom_payment_method_ids: t.Optional(
    t.Array(t.String(), {
      description:
        'Promo codes - The array could be used to define which of the configured payment options within a payment category (pay_later, pay_over_time, etc.) should be shown for this purchase. Discuss with the delivery manager to know about the promo codes that will be configured for your account. The feature could also be used to provide promotional offers to specific customers (eg: 0% financing). Please be informed that the usage of this feature can have commercial implications. ',
    }),
  ),
  customer: t.Optional(CustomerSchema),
  design: t.Optional(
    t.String({
      description:
        'Design package to use in the session. This can only by used if a custom design has been implemented for Klarna Payments and agreed upon in the agreement. It might have a financial impact. Delivery manager will provide the value for the parameter.',
    }),
  ),
  expires_at: t.ReadonlyOptional(
    t.Date({
      example: '2038-01-19T03:14:07.000Z',
      description: 'Session expiration date',
      readOnly: true,
    }),
  ),
  intent: t.Optional(
    t.UnionEnum(['buy', 'tokenize', 'buy_and_tokenize'], {
      example: 'buy',
      description:
        'Intent for the session. The field is designed to let partners inform Klarna of the purpose of the customer’s session.',
      default: undefined,
    }),
  ),
  locale: t.Optional(
    t.String({
      pattern: '^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$',
      example: 'en-GB',
      description:
        'Used to define the language and region of the customer. The locale follows the format of (RFC 1766)[https://datatracker.ietf.org/doc/rfc1766/], meaning its value consists of language-country.\nThe following values are applicable:\n\nAT: "de-AT", "de-DE", "en-DE"\nBE: "be-BE", "nl-BE", "fr-BE", "en-BE"\nCH: "it-CH", "de-CH", "fr-CH", "en-CH"\nDE: "de-DE", "de-AT", "en-DE"\nDK: "da-DK", "en-DK"\nES: "es-ES", "ca-ES", "en-ES"\nFI: "fi-FI", "sv-FI", "en-FI"\nGB: "en-GB"\nIT: "it-IT", "en-IT"\nNL: "nl-NL", "en-NL"\nNO: "nb-NO", "en-NO"\nPL: "pl-PL", "en-PL"\nSE: "sv-SE", "en-SE"\nUS: "en-US".',
    }),
  ),
  merchant_data: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 6000,
      example:
        '{"order_specific":[{"substore":"Women\'s Fashion","product_name":"Women Sweatshirt"}]}',
      description:
        'Pass through field to send any information about the order to be used later for reference while retrieving the order details (max 6000 characters)',
    }),
  ),
  merchant_reference1: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 255,
      example: 'ON4711',
      description: "Used for storing merchant's internal order number or other reference.",
    }),
  ),
  merchant_reference2: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 255,
      example: 'hdt53h-zdgg6-hdaff2',
      description:
        "Used for storing merchant's internal order number or other reference. The value is available in the settlement files. (max 255 characters).",
    }),
  ),
  merchant_urls: t.Optional(MerchantUrlsSchema),
  options: t.Optional(OptionsSchema),
  order_amount: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      example: 2500,
      description:
        'Total amount of the order including tax and any available discounts. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
    }),
  ),
  order_lines: t.Optional(
    t.Array(OrderLineSchema, {
      minItems: 1,
      maxItems: 1000,
      description:
        'The array containing list of line items that are part of this order. Maximum of 1000 line items could be processed in a single order.',
    }),
  ),
  order_tax_amount: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      example: 475,
      description:
        'Total tax amount of the order. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
    }),
  ),
  payment_method_categories: t.ReadonlyOptional(
    t.Array(PaymentMethodCategorySchema, {
      uniqueItems: true,
      description: 'Available payment method categories',
      readOnly: true,
    }),
  ),
  purchase_country: t.Optional(
    t.String({
      pattern: '^[A-Za-z]{2,2}$',
      example: 'GB',
      description:
        'The purchase country of the customer. The billing country always overrides purchase country if the values are different. Formatted according to ISO 3166 alpha-2 standard, e.g. GB, SE, DE, US, etc.',
    }),
  ),
  purchase_currency: t.Optional(
    t.String({
      pattern: '^[A-Za-z]{3,3}$',
      example: 'GBP',
      description:
        'The purchase currency of the order. Formatted according to ISO 4217 standard, e.g. USD, EUR, SEK, GBP, etc.',
    }),
  ),
  shipping_address: t.Optional(AddressSchema),
  status: t.ReadonlyOptional(
    t.UnionEnum(['complete', 'incomplete'], {
      example: 'complete',
      description:
        "The current status of the session. Possible values: 'complete', 'incomplete' where 'complete' is set when the order has been placed.",
      readOnly: true,
      default: undefined,
    }),
  ),
})

export const SessionCreateSchema = t.Object({
  acquiring_channel: t.Optional(
    t.UnionEnum(['ECOMMERCE', 'IN_STORE', 'TELESALES'], {
      example: 'ECOMMERCE',
      description:
        'The acquiring channel in which the session takes place. Ecommerce is default unless specified. Any other values should be defined in the agreement.',
      default: undefined,
    }),
  ),
  attachment: t.Optional(AttachmentSchema),
  authorization_token: t.ReadonlyOptional(
    t.String({ description: 'Authorization token.', readOnly: true }),
  ),
  billing_address: t.Optional(AddressSchema),
  client_token: t.ReadonlyOptional(
    t.String({
      minLength: 0,
      maxLength: 4096,
      example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.ewogICJzZXNzaW9uX2lkIiA6ICIw',
      description: 'Token to be passed to the JS client',
      readOnly: true,
    }),
  ),
  custom_payment_method_ids: t.Optional(
    t.Array(t.String(), {
      description:
        'Promo codes - The array could be used to define which of the configured payment options within a payment category (pay_later, pay_over_time, etc.) should be shown for this purchase. Discuss with the delivery manager to know about the promo codes that will be configured for your account. The feature could also be used to provide promotional offers to specific customers (eg: 0% financing). Please be informed that the usage of this feature can have commercial implications. ',
    }),
  ),
  customer: t.Optional(CustomerSchema),
  design: t.Optional(
    t.String({
      description:
        'Design package to use in the session. This can only by used if a custom design has been implemented for Klarna Payments and agreed upon in the agreement. It might have a financial impact. Delivery manager will provide the value for the parameter.',
    }),
  ),
  expires_at: t.ReadonlyOptional(
    t.Date({
      example: '2038-01-19T03:14:07.000Z',
      description: 'Session expiration date',
      readOnly: true,
    }),
  ),
  intent: t.Optional(
    t.UnionEnum(['buy', 'tokenize', 'buy_and_tokenize'], {
      example: 'buy',
      description:
        'Intent for the session. The field is designed to let partners inform Klarna of the purpose of the customer’s session.',
      default: undefined,
    }),
  ),
  locale: t.Optional(
    t.String({
      pattern: '^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$',
      example: 'en-US',
      description:
        'Used to define the language and region of the customer. The locale follows the format of (RFC 1766)[https://datatracker.ietf.org/doc/rfc1766/], meaning its value consists of language-country.\nThe following values are applicable:\n\nAT: "de-AT", "de-DE", "en-DE"\nBE: "be-BE", "nl-BE", "fr-BE", "en-BE"\nCH: "it-CH", "de-CH", "fr-CH", "en-CH"\nDE: "de-DE", "de-AT", "en-DE"\nDK: "da-DK", "en-DK"\nES: "es-ES", "ca-ES", "en-ES"\nFI: "fi-FI", "sv-FI", "en-FI"\nGB: "en-GB"\nIT: "it-IT", "en-IT"\nNL: "nl-NL", "en-NL"\nNO: "nb-NO", "en-NO"\nPL: "pl-PL", "en-PL"\nSE: "sv-SE", "en-SE"\nUS: "en-US". Default value is "en-US".',
    }),
  ),
  merchant_data: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 6000,
      example:
        '{"order_specific":[{"substore":"Women\'s Fashion","product_name":"Women Sweatshirt"}]}',
      description:
        'Pass through field to send any information about the order to be used later for reference while retrieving the order details (max 6000 characters)',
    }),
  ),
  merchant_reference1: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 255,
      example: 'ON4711',
      description: "Used for storing merchant's internal order number or other reference.",
    }),
  ),
  merchant_reference2: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 255,
      example: 'hdt53h-zdgg6-hdaff2',
      description:
        "Used for storing merchant's internal order number or other reference. The value is available in the settlement files. (max 255 characters).",
    }),
  ),
  merchant_urls: t.Optional(MerchantUrlsSchema),
  options: t.Optional(OptionsSchema),
  order_amount: t.Integer({
    format: 'int64',
    minimum: 0,
    maximum: 9007199254740991,
    example: 2500,
    description:
      'Total amount of the order including tax and any available discounts. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
  }),
  order_lines: t.Array(OrderLineSchema, {
    minItems: 1,
    maxItems: 1000,
    description:
      'The array containing list of line items that are part of this order. Maximum of 1000 line items could be processed in a single order.',
  }),
  order_tax_amount: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      example: 475,
      description:
        'Total tax amount of the order. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
    }),
  ),
  payment_method_categories: t.ReadonlyOptional(
    t.Array(PaymentMethodCategorySchema, {
      uniqueItems: true,
      description: 'Available payment method categories',
      readOnly: true,
    }),
  ),
  purchase_country: t.String({
    pattern: '^[A-Za-z]{2,2}$',
    example: 'GB',
    description:
      'The purchase country of the customer. The billing country always overrides purchase country if the values are different. Formatted according to ISO 3166 alpha-2 standard, e.g. GB, SE, DE, US, etc.',
  }),
  purchase_currency: t.String({
    pattern: '^[A-Za-z]{3,3}$',
    example: 'GBP',
    description:
      'The purchase currency of the order. Formatted according to ISO 4217 standard, e.g. USD, EUR, SEK, GBP, etc.',
  }),
  shipping_address: t.Optional(AddressSchema),
  status: t.ReadonlyOptional(
    t.UnionEnum(['complete', 'incomplete'], {
      example: 'complete',
      description:
        "The current status of the session. Possible values: 'complete', 'incomplete' where 'complete' is set when the order has been placed.",
      readOnly: true,
      default: undefined,
    }),
  ),
})

export const SessionReadSchema = t.Object({
  acquiring_channel: t.Optional(
    t.UnionEnum(['ECOMMERCE', 'IN_STORE', 'TELESALES'], {
      example: 'ECOMMERCE',
      description:
        'The acquiring channel in which the session takes place. Ecommerce is default unless specified. Any other values should be defined in the agreement.',
      default: undefined,
    }),
  ),
  attachment: t.Optional(AttachmentSchema),
  authorization_token: t.ReadonlyOptional(
    t.String({ description: 'Authorization token.', readOnly: true }),
  ),
  billing_address: t.Optional(AddressSchema),
  client_token: t.ReadonlyOptional(
    t.String({
      minLength: 0,
      maxLength: 4096,
      example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.ewogICJzZXNzaW9uX2lkIiA6ICIw',
      description: 'Token to be passed to the JS client',
      readOnly: true,
    }),
  ),
  custom_payment_method_ids: t.Optional(
    t.Array(t.String(), {
      description:
        'Promo codes - The array could be used to define which of the configured payment options within a payment category (pay_later, pay_over_time, etc.) should be shown for this purchase. Discuss with the delivery manager to know about the promo codes that will be configured for your account. The feature could also be used to provide promotional offers to specific customers (eg: 0% financing). Please be informed that the usage of this feature can have commercial implications. ',
    }),
  ),
  customer: t.Optional(CustomerReadSchema),
  design: t.Optional(
    t.String({
      description:
        'Design package to use in the session. This can only by used if a custom design has been implemented for Klarna Payments and agreed upon in the agreement. It might have a financial impact. Delivery manager will provide the value for the parameter.',
    }),
  ),
  expires_at: t.ReadonlyOptional(
    t.Date({
      example: '2038-01-19T03:14:07.000Z',
      description: 'Session expiration date',
      readOnly: true,
    }),
  ),
  intent: t.Optional(
    t.UnionEnum(['buy', 'tokenize', 'buy_and_tokenize'], {
      example: 'buy',
      description:
        'Intent for the session. The field is designed to let partners inform Klarna of the purpose of the customer’s session.',
      default: undefined,
    }),
  ),
  locale: t.Optional(
    t.String({
      pattern: '^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$',
      example: 'en-GB',
      description:
        'Used to define the language and region of the customer. The locale follows the format of (RFC 1766)[https://datatracker.ietf.org/doc/rfc1766/], meaning its value consists of language-country.\nThe following values are applicable:\n\nAT: "de-AT", "de-DE", "en-DE"\nBE: "be-BE", "nl-BE", "fr-BE", "en-BE"\nCH: "it-CH", "de-CH", "fr-CH", "en-CH"\nDE: "de-DE", "de-AT", "en-DE"\nDK: "da-DK", "en-DK"\nES: "es-ES", "ca-ES", "en-ES"\nFI: "fi-FI", "sv-FI", "en-FI"\nGB: "en-GB"\nIT: "it-IT", "en-IT"\nNL: "nl-NL", "en-NL"\nNO: "nb-NO", "en-NO"\nPL: "pl-PL", "en-PL"\nSE: "sv-SE", "en-SE"\nUS: "en-US".',
    }),
  ),
  merchant_data: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 6000,
      example:
        '{"order_specific":[{"substore":"Women\'s Fashion","product_name":"Women Sweatshirt"}]}',
      description:
        'Pass through field to send any information about the order to be used later for reference while retrieving the order details (max 6000 characters)',
    }),
  ),
  merchant_reference1: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 255,
      example: 'ON4711',
      description: "Used for storing merchant's internal order number or other reference.",
    }),
  ),
  merchant_reference2: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 255,
      example: 'hdt53h-zdgg6-hdaff2',
      description:
        "Used for storing merchant's internal order number or other reference. The value is available in the settlement files. (max 255 characters).",
    }),
  ),
  merchant_urls: t.Optional(MerchantUrlsSchema),
  options: t.Optional(OptionsSchema),
  order_amount: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      example: 2500,
      description:
        'Total amount of the order including tax and any available discounts. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
    }),
  ),
  order_lines: t.Optional(
    t.Array(OrderLineSchema, {
      minItems: 1,
      maxItems: 1000,
      description:
        'The array containing list of line items that are part of this order. Maximum of 1000 line items could be processed in a single order.',
    }),
  ),
  order_tax_amount: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      example: 475,
      description:
        'Total tax amount of the order. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
    }),
  ),
  payment_method_categories: t.ReadonlyOptional(
    t.Array(PaymentMethodCategorySchema, {
      uniqueItems: true,
      description: 'Available payment method categories',
      readOnly: true,
    }),
  ),
  purchase_country: t.Optional(
    t.String({
      pattern: '^[A-Za-z]{2,2}$',
      example: 'GB',
      description:
        'The purchase country of the customer. The billing country always overrides purchase country if the values are different. Formatted according to ISO 3166 alpha-2 standard, e.g. GB, SE, DE, US, etc.',
    }),
  ),
  purchase_currency: t.Optional(
    t.String({
      pattern: '^[A-Za-z]{3,3}$',
      example: 'GBP',
      description:
        'The purchase currency of the order. Formatted according to ISO 4217 standard, e.g. USD, EUR, SEK, GBP, etc.',
    }),
  ),
  shipping_address: t.Optional(AddressSchema),
  status: t.ReadonlyOptional(
    t.UnionEnum(['complete', 'incomplete'], {
      example: 'complete',
      description:
        "The current status of the session. Possible values: 'complete', 'incomplete' where 'complete' is set when the order has been placed.",
      readOnly: true,
      default: undefined,
    }),
  ),
})
