import * as z from 'zod'

export const AuthorizedPaymentMethodSchema = z
  .object({
    number_of_days: z.int32().exactOptional(),
    number_of_installments: z.int32().exactOptional(),
    type: z.enum([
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
  .meta({ ref: 'authorized_payment_method' })

export type AuthorizedPaymentMethod = z.infer<typeof AuthorizedPaymentMethodSchema>

export const ErrorV2Schema = z
  .object({
    authorized_payment_method: AuthorizedPaymentMethodSchema.exactOptional(),
    correlation_id: z.string().exactOptional(),
    error_code: z.string().exactOptional(),
    error_messages: z.array(z.string()).exactOptional(),
    fraud_status: z.string().exactOptional(),
    reason: z.string().exactOptional(),
  })
  .meta({ ref: 'ErrorV2' })

export type ErrorV2 = z.infer<typeof ErrorV2Schema>

export const AddressSchema = z
  .object({
    attention: z
      .string()
      .min(0)
      .max(99)
      .meta({
        description: '‘Attn.’ (if applicable). Only applicable for B2B customers.',
        examples: ['Attn'],
      })
      .exactOptional(),
    city: z
      .string()
      .min(0)
      .max(99)
      .meta({ description: 'Customer’s city.', examples: ['London'] })
      .exactOptional(),
    country: z
      .string()
      .regex(/^[A-Za-z]{2,2}$/)
      .meta({
        description:
          'Customer’s country. This value overrides the purchase country if they are different. Should follow the standard of ISO 3166 alpha-2. E.g. GB, US, DE, SE.',
        examples: ['GB'],
      })
      .exactOptional(),
    email: z
      .string()
      .min(0)
      .max(99)
      .meta({ description: 'Customer’s email address.', examples: ['test.sam@test.com'] })
      .exactOptional(),
    family_name: z
      .string()
      .min(0)
      .max(99)
      .meta({
        description:
          "Customers family name in UTF-8 encoding.\nCannot be only numbers, must be more than 1 character.\nAllowed special characters: -'’.\nMore information can be found [in this link](https://docs.klarna.com/klarna-payments/in-depth-knowledge/customer-data-requirements/#details-needed-per-market)",
        examples: ['Andersson'],
      })
      .exactOptional(),
    given_name: z
      .string()
      .min(0)
      .max(99)
      .meta({
        description:
          "Customers given name in UTF-8 encoding.\nCannot be only numbers, must be more than 1 character.\nAllowed special characters: -'’.\nMore information can be found [in this link](https://docs.klarna.com/klarna-payments/in-depth-knowledge/customer-data-requirements/#details-needed-per-market)",
        examples: ['Adam'],
      })
      .exactOptional(),
    organization_name: z
      .string()
      .min(0)
      .max(99)
      .meta({
        description: 'Organization name (if applicable). Only applicable for B2B customers.',
      })
      .exactOptional(),
    phone: z
      .string()
      .min(5)
      .max(99)
      .meta({
        description: 'Phone number. Preferably a mobile phone number.',
        examples: ['+44795465131'],
      })
      .exactOptional(),
    postal_code: z
      .string()
      .min(0)
      .max(10)
      .meta({
        description:
          'Customer’s postal code. Validation according to Universal Postal Union addressing systems.\nE.g. 12345, W1G OPW.',
        examples: ['W1G 0PW'],
      })
      .exactOptional(),
    region: z
      .string()
      .min(0)
      .max(99)
      .meta({
        description:
          'Customer’s region or state - Mandatory for US and AU market. Validations according to ISO 3166-2 format, e.g. OH, NJ, etc.',
        examples: ['OH'],
      })
      .exactOptional(),
    street_address: z
      .string()
      .min(0)
      .max(99)
      .meta({
        description:
          'Customer’s street address. Regional formatting is required, as follows:\nUK/US/FR: 33 Cavendish Square\nRest of EU: De Ruijterkade 7',
        examples: ['33 Cavendish Square'],
      })
      .exactOptional(),
    street_address2: z
      .string()
      .min(0)
      .max(99)
      .meta({
        description: 'Customer’s street address. Second Line. ',
        examples: ['Floor 22 / Flat 2'],
      })
      .exactOptional(),
    title: z
      .string()
      .min(0)
      .max(20)
      .meta({
        description:
          'Customer’s Title. Allowed values per country:\nUK - "Mr", "Ms"\nDE - "Herr", "Frau"\nAT: "Herr, "Frau"\nCH: de-CH: "Herr, "Frau" it-CH: "Sig.", "Sig.ra" fr-CH: "M", "Mme" \nBE: "Dhr.", "Mevr."\nNL: "Dhr.", "Mevr."',
        examples: ['Mr.'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'address' })

export type Address = z.infer<typeof AddressSchema>

export const AssetUrlsSchema = z
  .object({
    descriptive: z
      .string()
      .meta({
        description:
          'URL of the descriptive asset. Using this dynamic asset will make sure that any copy update of Klarna will automatically be propagated.',
        examples: ['https://x.klarnacdn.net/payment-method/assets/badges/generic/klarna.svg'],
      })
      .exactOptional(),
    standard: z
      .string()
      .meta({
        description:
          'URL of the standard asset. Using this dynamic asset will make sure that any copy update of Klarna will automatically be propagated.',
        examples: ['https://x.klarnacdn.net/payment-method/assets/badges/generic/klarna.svg'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'asset_urls' })

export type AssetUrls = z.infer<typeof AssetUrlsSchema>

export const AttachmentSchema = z
  .object({
    body: z
      .string()
      .meta({
        description:
          'The content of the extra merchant data should be presented as a string inside this property. The body should be an object containing any of the keys and sub-objects described below serialized to JSON. More information on that object can be found [here](https://developers.klarna.com/api/#attachment-schema).',
        examples: [
          '{"customer_account_info":[{"unique_account_identifier":"test@gmail.com","account_registration_date":"2017-02-13T10:49:20Z","account_last_modified":"2019-03-13T11:45:27Z"}]}',
        ],
      }),
    content_type: z
      .string()
      .meta({
        description:
          'The content type of the body. It is usually represented as "application/vnd.klarna.internal.emd-v2+json"',
        examples: ['application/vnd.klarna.internal.emd-v2+json'],
      }),
  })
  .meta({ ref: 'attachment' })

export type Attachment = z.infer<typeof AttachmentSchema>

export const CustomerSchema = z
  .object({
    date_of_birth: z
      .string()
      .meta({
        description: 'Customer’s date of birth. The format is ‘yyyy-mm-dd’',
        examples: ['1978-12-31'],
      })
      .exactOptional(),
    gender: z
      .string()
      .meta({ description: 'Customer’s gender - ‘male’ or ‘female’', examples: ['male'] })
      .exactOptional(),
    last_four_ssn: z
      .string()
      .regex(/^([0-9]{4}|[0-9]{9})$/)
      .meta({
        description:
          "Last four digits of the customer's social security number. This value is available for US customers.",
      })
      .exactOptional(),
    national_identification_number: z
      .string()
      .meta({
        description:
          "The customer's national identification number. This value is available for EU customers utilizing national identification numbers.",
      })
      .exactOptional(),
    organization_entity_type: z
      .enum([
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
      ])
      .meta({ description: 'Organization entity type. Only applicable for B2B customers.' })
      .exactOptional(),
    organization_registration_id: z
      .string()
      .meta({ description: 'Organization registration id. Only applicable for B2B customers.' })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'Customer’s Title. Allowed values per country:\nUK - "Mr", "Ms"\nDE - "Herr", "Frau"\nAT: "Herr, "Frau"\nCH: de-CH: "Herr, "Frau" it-CH: "Sig.", "Sig.ra" fr-CH: "M", "Mme" \nBE: "Dhr.", "Mevr."\nNL: "Dhr.", "Mevr."',
        examples: ['Mr.'],
      })
      .exactOptional(),
    type: z
      .string()
      .regex(/^(person|organization)$/)
      .meta({
        description:
          'Type of customer in the session. If nothing is added, a B2C session will be the default. If it is a b2b-session, you should enter organization to trigger a B2B session.',
        examples: ['organization'],
      })
      .exactOptional(),
    vat_id: z
      .string()
      .meta({ description: 'VAT ID. Only applicable for B2B customers.' })
      .exactOptional(),
  })
  .meta({ ref: 'customer' })

export type Customer = z.infer<typeof CustomerSchema>

export const MerchantUrlsSchema = z
  .object({
    authorization: z
      .string()
      .min(0)
      .max(2000)
      .meta({
        description:
          'URL for receiving the authorization token when payment is completed. Used for Authorization Callback.',
        examples: ['https://www.example-url.com/authorization'],
      })
      .exactOptional(),
    confirmation: z
      .string()
      .min(0)
      .max(2000)
      .meta({
        description:
          'URL of the merchant confirmation page. The consumer will be redirected back to the confirmation page if the consumer is sent to the redirect URL after placing the order. Insert {session.id} and/or {order.id} as placeholder to connect either of those IDs to the URL(max 2000 characters).',
        examples: ['https://www.example-url.com/confirmation'],
      })
      .exactOptional(),
    notification: z
      .string()
      .min(0)
      .max(2000)
      .meta({
        description:
          'URL for notifications on pending orders. Insert {session.id} and/or {order.id} as placeholder to connect either of those IDs to the URL (max 2000 characters).',
        examples: ['https://www.example-url.com/notification'],
      })
      .exactOptional(),
    push: z
      .string()
      .min(0)
      .max(2000)
      .meta({
        description:
          'URL that will be requested when an order is completed. Should be different than checkout and confirmation URLs. Insert {session.id} and/or {order.id} as placeholder to connect either of those IDs to the URL (max 2000 characters).',
        examples: ['https://www.example-url.com/push'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'merchant_urls' })

export type MerchantUrls = z.infer<typeof MerchantUrlsSchema>

export const ProductIdentifiersSchema = z
  .object({
    brand: z
      .string()
      .min(0)
      .max(70)
      .meta({
        description:
          "The product's brand name as generally recognized by consumers. If no brand is available for a product, do not supply any value.",
        examples: ['shoe-brand'],
      })
      .exactOptional(),
    category_path: z
      .string()
      .min(0)
      .max(750)
      .meta({
        description:
          "The product's category path as used in the merchant's webshop. Include the full and most detailed category and separate the segments with ' > '",
        examples: ['Shoes > Running'],
      })
      .exactOptional(),
    color: z
      .string()
      .min(0)
      .max(64)
      .meta({
        description: 'Color to be shown to the end customer (max 64 characters).',
        examples: ['white'],
      })
      .exactOptional(),
    global_trade_item_number: z
      .string()
      .min(0)
      .max(50)
      .meta({
        description:
          "The product's Global Trade Item Number (GTIN). Common types of GTIN are EAN, ISBN or UPC. Exclude dashes and spaces, where possible",
        examples: ['4912345678904'],
      })
      .exactOptional(),
    manufacturer_part_number: z
      .string()
      .min(0)
      .max(70)
      .meta({
        description:
          "The product's Manufacturer Part Number (MPN), which - together with the brand - uniquely identifies a product. Only submit MPNs assigned by a manufacturer and use the most specific MPN possible",
        examples: ['AD6654412-334.22'],
      })
      .exactOptional(),
    size: z
      .string()
      .min(0)
      .max(64)
      .meta({
        description: 'Size to be shown to the end customer (max 64 characters).',
        examples: ['small'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'product_identifiers' })

export type ProductIdentifiers = z.infer<typeof ProductIdentifiersSchema>

export const SubscriptionSchema = z
  .object({
    interval: z
      .enum(['DAY', 'WEEK', 'MONTH', 'YEAR'])
      .meta({ description: 'The cadence unit for this.' }),
    interval_count: z.int().min(1).meta({ description: 'The number of intervals' }),
    name: z.string().min(1).max(255).meta({ description: 'The name of the subscription product' }),
  })
  .meta({ ref: 'subscription' })

export type Subscription = z.infer<typeof SubscriptionSchema>

export const OrderLineSchema = z
  .object({
    image_url: z
      .string()
      .min(0)
      .max(1024)
      .meta({
        description:
          "URL to an image that can be later embedded in communications between Klarna and the customer. (max 1024 characters).\n A minimum of 250x250 px resolution is recommended for the image to look good in the Klarna app, and below 50x50 px won't even show. We recommend using a good sized image (650x650 px or more), however the file size must not exceed 12MB.",
        examples: ['https://www.exampleobjects.com/logo.png'],
      })
      .exactOptional(),
    merchant_data: z
      .string()
      .min(0)
      .max(1024)
      .meta({
        description:
          "Used for storing merchant's internal order number or other reference. Pass through field. (max 1024 characters)",
        examples: [
          '{"customer_account_info":[{"unique_account_identifier":"test@gmail.com","account_registration_date":"2017-02-13T10:49:20Z","account_last_modified":"2019-03-13T11:45:27Z"}]}',
        ],
      })
      .exactOptional(),
    name: z
      .string()
      .min(1)
      .max(255)
      .meta({
        description: 'Descriptive name of the order line item.',
        examples: ['Running shoe'],
      }),
    product_identifiers: ProductIdentifiersSchema.exactOptional(),
    product_url: z
      .string()
      .min(0)
      .max(1024)
      .meta({
        description:
          'URL to the product in the merchant’s webshop that can be later used in communications between Klarna and the customer. (max 1024 characters)',
        examples: ['https://.../AD6654412.html'],
      })
      .exactOptional(),
    quantity: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({
        description: 'Quantity of the order line item. Must be a non-negative number.',
        examples: [1],
      }),
    quantity_unit: z
      .string()
      .min(1)
      .max(8)
      .meta({
        description:
          'Unit used to describe the quantity, e.g. kg, pcs, etc. If defined the value has to be 1-8 characters.',
        examples: ['pcs'],
      })
      .exactOptional(),
    reference: z
      .string()
      .min(0)
      .max(256)
      .meta({
        description: 'Client facing article number, SKU or similar. Max length is 256 characters.',
        examples: ['AD6654412'],
      })
      .exactOptional(),
    subscription: SubscriptionSchema.exactOptional(),
    tax_rate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n).max(10000n))
      .meta({
        description:
          'Tax rate of the order line. Non-negative value. The percentage value is represented with two implicit decimals. I.e 1900 = 19%.',
        examples: [1900],
      })
      .exactOptional(),
    total_amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().max(100000000n))
      .meta({
        description:
          'Total amount of the order line. Must be defined as minor units. Includes tax and discount. Eg: 2500=25 euros\nValue = (quantity x unit_price) - total_discount_amount. \n(max value: 100000000)',
        examples: [2500],
      }),
    total_discount_amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({
        description: 'Non-negative minor units. Includes tax. Eg: 500=5 euros',
        examples: [500],
      })
      .exactOptional(),
    total_tax_amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Total tax amount of the order line. Must be within ±1 of total_amount - total_amount 10000 / (10000 + tax_rate). Negative when type is discount.',
        examples: [475],
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Type of the order line item. The possible values are:\n\nphysical\ndiscount\nshipping_fee\nsales_tax\ndigital\ngift_card\nstore_credit\nsurcharge',
        examples: ['physical'],
      })
      .exactOptional(),
    unit_price: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().max(100000000n))
      .meta({
        description:
          'Price for a single unit of the order line. Must be defined as minor units. Includes tax, excludes discount. (max value: 100000000)',
        examples: [2500],
      }),
  })
  .meta({ ref: 'order_line' })

export type OrderLine = z.infer<typeof OrderLineSchema>

export const PaymentMethodCategorySchema = z
  .object({
    asset_urls: AssetUrlsSchema.exactOptional(),
    identifier: z
      .string()
      .meta({
        description:
          'ID of the payment method category to be used while loading the widget later.\nThe possible values are:<ul><li>klarna</li><li>pay_later</li><li>pay_now</li><li>pay_over_time</li><li>direct_bank_transfer</li><li>direct_debit</li></ul>',
        examples: ['klarna'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of the payment method category. These names are dynamic depending on what payment method is in the category. Using this dynamic asset will make sure that any copy update of Klarna will automatically be propagated, or any updates of included payment methods by you.',
        examples: ['Pay with Klarna'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'payment_method_category' })

export type PaymentMethodCategory = z.infer<typeof PaymentMethodCategorySchema>

export const CreateOrderRequestSchema = z
  .object({
    authorization_token: z
      .string()
      .meta({ description: 'Authorization token.', readOnly: true })
      .exactOptional(),
    auto_capture: z
      .boolean()
      .default(false)
      .meta({ description: 'Allow merchant to trigger auto capturing.' })
      .exactOptional(),
    billing_address: AddressSchema.exactOptional(),
    custom_payment_method_ids: z
      .array(z.string())
      .meta({
        description:
          'Promo codes - The array could be used to define which of the configured payment options within a payment category (pay_later, pay_over_time, etc.) should be shown for this purchase. Discuss with the delivery manager to know about the promo codes that will be configured for your account. The feature could also be used to provide promotional offers to specific customers (eg: 0% financing). Please be informed that the usage of this feature can have commercial implications. ',
      })
      .exactOptional(),
    customer: CustomerSchema.exactOptional(),
    locale: z
      .string()
      .regex(/^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$/)
      .meta({
        description:
          'Used to define the language and region of the customer. The locale follows the format of (RFC 1766)[https://datatracker.ietf.org/doc/rfc1766/], meaning its value consists of language-country.\nThe following values are applicable:\n\nAT: "de-AT", "de-DE", "en-DE"\nBE: "be-BE", "nl-BE", "fr-BE", "en-BE"\nCH: "it-CH", "de-CH", "fr-CH", "en-CH"\nDE: "de-DE", "de-AT", "en-DE"\nDK: "da-DK", "en-DK"\nES: "es-ES", "ca-ES", "en-ES"\nFI: "fi-FI", "sv-FI", "en-FI"\nGB: "en-GB"\nIT: "it-IT", "en-IT"\nNL: "nl-NL", "en-NL"\nNO: "nb-NO", "en-NO"\nPL: "pl-PL", "en-PL"\nSE: "sv-SE", "en-SE"\nUS: "en-US".',
        examples: ['en-GB'],
      })
      .exactOptional(),
    merchant_data: z
      .string()
      .min(0)
      .max(6000)
      .meta({
        description:
          'Pass through field to send any information about the order to be used later for reference while retrieving the order details (max 6000 characters)',
        examples: [
          '{"order_specific":[{"substore":"Women\'s Fashion","product_name":"Women Sweatshirt"}]}',
        ],
      })
      .exactOptional(),
    merchant_reference1: z
      .string()
      .min(0)
      .max(255)
      .meta({
        description: "Used for storing merchant's internal order number or other reference.",
        examples: ['ON4711'],
      })
      .exactOptional(),
    merchant_reference2: z
      .string()
      .min(0)
      .max(255)
      .meta({
        description:
          "Used for storing merchant's internal order number or other reference. The value is available in the settlement files. (max 255 characters).",
        examples: ['hdt53h-zdgg6-hdaff2'],
      })
      .exactOptional(),
    merchant_urls: MerchantUrlsSchema.exactOptional(),
    order_amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({
        description:
          'Total amount of the order including tax and any available discounts. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
        examples: [2500],
      }),
    order_lines: z
      .array(OrderLineSchema)
      .min(1)
      .max(1000)
      .meta({
        description:
          'The array containing list of line items that are part of this order. Maximum of 1000 line items could be processed in a single order.',
      }),
    order_tax_amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({
        description:
          'Total tax amount of the order. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
        examples: [475],
      })
      .exactOptional(),
    payment_method_categories: z
      .array(PaymentMethodCategorySchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Available payment method categories', readOnly: true })
      .exactOptional(),
    purchase_country: z
      .string()
      .regex(/^[A-Za-z]{2,2}$/)
      .meta({
        description:
          'The purchase country of the customer. The billing country always overrides purchase country if the values are different. Formatted according to ISO 3166 alpha-2 standard, e.g. GB, SE, DE, US, etc.',
        examples: ['GB'],
      }),
    purchase_currency: z
      .string()
      .regex(/^[A-Za-z]{3,3}$/)
      .meta({
        description:
          'The purchase currency of the order. Formatted according to ISO 4217 standard, e.g. USD, EUR, SEK, GBP, etc.',
        examples: ['GBP'],
      }),
    shipping_address: AddressSchema.exactOptional(),
    status: z
      .enum(['complete', 'incomplete'])
      .meta({
        description:
          "The current status of the session. Possible values: 'complete', 'incomplete' where 'complete' is set when the order has been placed.",
        examples: ['complete'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'create_order_request' })

export type CreateOrderRequest = z.infer<typeof CreateOrderRequestSchema>

export const CustomerReadSchema = z
  .object({
    date_of_birth: z
      .string()
      .meta({
        description: 'Customer’s date of birth. The format is ‘yyyy-mm-dd’',
        examples: ['1978-12-31'],
      })
      .exactOptional(),
    gender: z
      .string()
      .meta({ description: 'Customer’s gender - ‘male’ or ‘female’', examples: ['male'] })
      .exactOptional(),
    organization_entity_type: z
      .enum([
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
      ])
      .meta({ description: 'Organization entity type. Only applicable for B2B customers.' })
      .exactOptional(),
    organization_registration_id: z
      .string()
      .meta({ description: 'Organization registration id. Only applicable for B2B customers.' })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'Customer’s Title. Allowed values per country:\nUK - "Mr", "Ms"\nDE - "Herr", "Frau"\nAT: "Herr, "Frau"\nCH: de-CH: "Herr, "Frau" it-CH: "Sig.", "Sig.ra" fr-CH: "M", "Mme" \nBE: "Dhr.", "Mevr."\nNL: "Dhr.", "Mevr."',
        examples: ['Mr.'],
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Type of customer in the session. If nothing is added, a B2C session will be the default. If it is a b2b-session, you should enter organization to trigger a B2B session.',
        examples: ['organization'],
      })
      .exactOptional(),
    vat_id: z
      .string()
      .meta({ description: 'VAT ID. Only applicable for B2B customers.' })
      .exactOptional(),
  })
  .meta({ ref: 'customer_read' })

export type CustomerRead = z.infer<typeof CustomerReadSchema>

export const CustomerReadCreateTokenSchema = z
  .object({
    date_of_birth: z
      .string()
      .meta({
        description: 'Customer’s date of birth. The format is ‘yyyy-mm-dd’',
        examples: ['1978-12-31'],
      })
      .exactOptional(),
    gender: z
      .string()
      .meta({ description: 'Customer’s gender - ‘male’ or ‘female’', examples: ['male'] })
      .exactOptional(),
  })
  .meta({ ref: 'customer_read_create_token' })

export type CustomerReadCreateToken = z.infer<typeof CustomerReadCreateTokenSchema>

export const CustomerTokenCreationRequestSchema = z
  .object({
    billing_address: AddressSchema.exactOptional(),
    customer: CustomerSchema.exactOptional(),
    description: z
      .string()
      .max(255)
      .meta({ description: 'Description of the purpose of the token.' }),
    intended_use: z.literal('SUBSCRIPTION').meta({ description: 'Intended use for the token.' }),
    locale: z
      .string()
      .regex(/^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$/)
      .meta({ description: "RFC 1766 customer's locale.", examples: ['en-GB'] }),
    purchase_country: z
      .string()
      .regex(/^[A-Za-z]{2,2}$/)
      .meta({ description: 'ISO 3166 alpha-2 purchase country.', examples: ['GB'] }),
    purchase_currency: z
      .string()
      .regex(/^[A-Za-z]{3,3}$/)
      .meta({ description: 'ISO 4217 purchase currency.', examples: ['GBP'] }),
  })
  .meta({ ref: 'customer_token_creation_request' })

export type CustomerTokenCreationRequest = z.infer<typeof CustomerTokenCreationRequestSchema>

export const CustomerTokenCreationResponseSchema = z
  .object({
    billing_address: AddressSchema.exactOptional(),
    customer: CustomerReadCreateTokenSchema.exactOptional(),
    payment_method_reference: z
      .string()
      .meta({
        description: 'Used to connect customers with payment method when it is present.',
        examples: ['0b1d9815-165e-42e2-8867-35bc03789e00'],
      })
      .exactOptional(),
    redirect_url: z
      .string()
      .meta({
        description:
          'URL to redirect the customer to after placing the order. This is a Klarna URL where Klarna will place a cookie in the customer’s browser (if redirected) and redirect the customer back to the confirmation URL provided by the merchant. This is not a mandatory step but a recommended one to improve the returning customer’s experience.',
        examples: [
          'https://credit.klarna.com/v1/sessions/0b1d9815-165e-42e2-8867-35bc03789e00/redirect',
        ],
      })
      .exactOptional(),
    token_id: z
      .string()
      .meta({
        description:
          'Generated customer token. This token will be used to create a new order for the subscription using the Create a New order using token API.',
        examples: ['0b1d9815-165e-42e2-8867-35bc03789e00'],
      }),
  })
  .meta({ ref: 'customer_token_creation_response' })

export type CustomerTokenCreationResponse = z.infer<typeof CustomerTokenCreationResponseSchema>

export const MerchantSessionSchema = z
  .object({
    client_token: z
      .string()
      .min(0)
      .max(4096)
      .meta({
        description:
          'Client token to be passed to the JS client while initializing the JS SDK in the next step.',
        examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.ewogICJzZXNzaW9uX2lkIiA6ICIw'],
      }),
    payment_method_categories: z
      .array(PaymentMethodCategorySchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Available payment method categories for this particular session' })
      .exactOptional(),
    session_id: z
      .string()
      .min(0)
      .max(255)
      .meta({
        description:
          'ID of the created session. Please use this ID to share with Klarna for identifying any issues during integration.',
        examples: ['0b1d9815-165e-42e2-8867-35bc03789e00'],
      }),
  })
  .meta({ ref: 'merchant_session' })

export type MerchantSession = z.infer<typeof MerchantSessionSchema>

export const OptionsSchema = z
  .object({
    color_border: z
      .string()
      .regex(/^#[A-Fa-f0-9]{6}$/)
      .meta({
        description:
          'Color for the border of elements within the iFrame. Value should be a CSS hex color, e.g. "#FF9900"',
        examples: ['#FF9900'],
      })
      .exactOptional(),
    color_border_selected: z
      .string()
      .regex(/^#[A-Fa-f0-9]{6}$/)
      .meta({
        description:
          'Color for the border of elements within the iFrame when selected by the customer. Value should be a CSS hex color, e.g. "#FF9900"',
        examples: ['#FF9900'],
      })
      .exactOptional(),
    color_details: z
      .string()
      .regex(/^#[A-Fa-f0-9]{6}$/)
      .meta({
        description:
          'Color for the bullet points within the iFrame. Value should be a CSS hex color, e.g. "#FF9900"',
        examples: ['#FF9900'],
      })
      .exactOptional(),
    color_text: z
      .string()
      .regex(/^#[A-Fa-f0-9]{6}$/)
      .meta({
        description:
          'Color for the texts within the iFrame. Value should be a CSS hex color, e.g. "#FF9900"',
        examples: ['#FF9900'],
      })
      .exactOptional(),
    radius_border: z
      .string()
      .meta({
        description: 'Radius for the border of elements within the iFrame.',
        examples: ['5px'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'options' })

export type Options = z.infer<typeof OptionsSchema>

export const OrderSchema = z
  .object({
    authorized_payment_method: AuthorizedPaymentMethodSchema.exactOptional(),
    fraud_status: z
      .string()
      .meta({
        description:
          'Fraud status for the order. Either ACCEPTED or PENDING. If ACCEPTED, the order could be captured. If PENDING, please wait till you receive the notification from Klarna in the notification URL that the order has been approved. You can find additional information here.',
      })
      .exactOptional(),
    order_id: z
      .string()
      .meta({
        description:
          'Unique order ID of the transaction. This ID will be used for all order management processes.',
      }),
    redirect_url: z
      .string()
      .meta({
        description:
          'URL to redirect the customer to after placing the order. This is a Klarna URL to which the merchant should redirect the customer to. Klarna will place a cookie in the customer’s browser (if redirected) and redirect the customer back to the confirmation URL provided by the merchant. This is not a mandatory step but a recommended one to improve the returning customer’s experience. It is a spontaneous step and does not harm the customer’s experience.',
        examples: [
          'https://credit.klarna.com/v1/sessions/0b1d9815-165e-42e2-8867-35bc03789e00/redirect',
        ],
      })
      .exactOptional(),
  })
  .meta({ ref: 'order' })

export type Order = z.infer<typeof OrderSchema>

export const SessionSchema = z
  .object({
    acquiring_channel: z
      .enum(['ECOMMERCE', 'IN_STORE', 'TELESALES'])
      .meta({
        description:
          'The acquiring channel in which the session takes place. Ecommerce is default unless specified. Any other values should be defined in the agreement.',
        examples: ['ECOMMERCE'],
      })
      .exactOptional(),
    attachment: AttachmentSchema.exactOptional(),
    authorization_token: z
      .string()
      .meta({ description: 'Authorization token.', readOnly: true })
      .exactOptional(),
    billing_address: AddressSchema.exactOptional(),
    client_token: z
      .string()
      .min(0)
      .max(4096)
      .meta({
        description: 'Token to be passed to the JS client',
        examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.ewogICJzZXNzaW9uX2lkIiA6ICIw'],
        readOnly: true,
      })
      .exactOptional(),
    custom_payment_method_ids: z
      .array(z.string())
      .meta({
        description:
          'Promo codes - The array could be used to define which of the configured payment options within a payment category (pay_later, pay_over_time, etc.) should be shown for this purchase. Discuss with the delivery manager to know about the promo codes that will be configured for your account. The feature could also be used to provide promotional offers to specific customers (eg: 0% financing). Please be informed that the usage of this feature can have commercial implications. ',
      })
      .exactOptional(),
    customer: CustomerSchema.exactOptional(),
    design: z
      .string()
      .meta({
        description:
          'Design package to use in the session. This can only by used if a custom design has been implemented for Klarna Payments and agreed upon in the agreement. It might have a financial impact. Delivery manager will provide the value for the parameter.',
      })
      .exactOptional(),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Session expiration date',
        examples: ['2038-01-19T03:14:07.000Z'],
        readOnly: true,
      })
      .exactOptional(),
    intent: z
      .enum(['buy', 'tokenize', 'buy_and_tokenize'])
      .meta({
        description:
          'Intent for the session. The field is designed to let partners inform Klarna of the purpose of the customer’s session.',
        examples: ['buy'],
      })
      .exactOptional(),
    locale: z
      .string()
      .regex(/^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$/)
      .meta({
        description:
          'Used to define the language and region of the customer. The locale follows the format of (RFC 1766)[https://datatracker.ietf.org/doc/rfc1766/], meaning its value consists of language-country.\nThe following values are applicable:\n\nAT: "de-AT", "de-DE", "en-DE"\nBE: "be-BE", "nl-BE", "fr-BE", "en-BE"\nCH: "it-CH", "de-CH", "fr-CH", "en-CH"\nDE: "de-DE", "de-AT", "en-DE"\nDK: "da-DK", "en-DK"\nES: "es-ES", "ca-ES", "en-ES"\nFI: "fi-FI", "sv-FI", "en-FI"\nGB: "en-GB"\nIT: "it-IT", "en-IT"\nNL: "nl-NL", "en-NL"\nNO: "nb-NO", "en-NO"\nPL: "pl-PL", "en-PL"\nSE: "sv-SE", "en-SE"\nUS: "en-US".',
        examples: ['en-GB'],
      })
      .exactOptional(),
    merchant_data: z
      .string()
      .min(0)
      .max(6000)
      .meta({
        description:
          'Pass through field to send any information about the order to be used later for reference while retrieving the order details (max 6000 characters)',
        examples: [
          '{"order_specific":[{"substore":"Women\'s Fashion","product_name":"Women Sweatshirt"}]}',
        ],
      })
      .exactOptional(),
    merchant_reference1: z
      .string()
      .min(0)
      .max(255)
      .meta({
        description: "Used for storing merchant's internal order number or other reference.",
        examples: ['ON4711'],
      })
      .exactOptional(),
    merchant_reference2: z
      .string()
      .min(0)
      .max(255)
      .meta({
        description:
          "Used for storing merchant's internal order number or other reference. The value is available in the settlement files. (max 255 characters).",
        examples: ['hdt53h-zdgg6-hdaff2'],
      })
      .exactOptional(),
    merchant_urls: MerchantUrlsSchema.exactOptional(),
    options: OptionsSchema.exactOptional(),
    order_amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({
        description:
          'Total amount of the order including tax and any available discounts. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
        examples: [2500],
      })
      .exactOptional(),
    order_lines: z
      .array(OrderLineSchema)
      .min(1)
      .max(1000)
      .meta({
        description:
          'The array containing list of line items that are part of this order. Maximum of 1000 line items could be processed in a single order.',
      })
      .exactOptional(),
    order_tax_amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({
        description:
          'Total tax amount of the order. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
        examples: [475],
      })
      .exactOptional(),
    payment_method_categories: z
      .array(PaymentMethodCategorySchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Available payment method categories', readOnly: true })
      .exactOptional(),
    purchase_country: z
      .string()
      .regex(/^[A-Za-z]{2,2}$/)
      .meta({
        description:
          'The purchase country of the customer. The billing country always overrides purchase country if the values are different. Formatted according to ISO 3166 alpha-2 standard, e.g. GB, SE, DE, US, etc.',
        examples: ['GB'],
      })
      .exactOptional(),
    purchase_currency: z
      .string()
      .regex(/^[A-Za-z]{3,3}$/)
      .meta({
        description:
          'The purchase currency of the order. Formatted according to ISO 4217 standard, e.g. USD, EUR, SEK, GBP, etc.',
        examples: ['GBP'],
      })
      .exactOptional(),
    shipping_address: AddressSchema.exactOptional(),
    status: z
      .enum(['complete', 'incomplete'])
      .meta({
        description:
          "The current status of the session. Possible values: 'complete', 'incomplete' where 'complete' is set when the order has been placed.",
        examples: ['complete'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'session' })

export type Session = z.infer<typeof SessionSchema>

export const SessionCreateSchema = z
  .object({
    acquiring_channel: z
      .enum(['ECOMMERCE', 'IN_STORE', 'TELESALES'])
      .meta({
        description:
          'The acquiring channel in which the session takes place. Ecommerce is default unless specified. Any other values should be defined in the agreement.',
        examples: ['ECOMMERCE'],
      })
      .exactOptional(),
    attachment: AttachmentSchema.exactOptional(),
    authorization_token: z
      .string()
      .meta({ description: 'Authorization token.', readOnly: true })
      .exactOptional(),
    billing_address: AddressSchema.exactOptional(),
    client_token: z
      .string()
      .min(0)
      .max(4096)
      .meta({
        description: 'Token to be passed to the JS client',
        examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.ewogICJzZXNzaW9uX2lkIiA6ICIw'],
        readOnly: true,
      })
      .exactOptional(),
    custom_payment_method_ids: z
      .array(z.string())
      .meta({
        description:
          'Promo codes - The array could be used to define which of the configured payment options within a payment category (pay_later, pay_over_time, etc.) should be shown for this purchase. Discuss with the delivery manager to know about the promo codes that will be configured for your account. The feature could also be used to provide promotional offers to specific customers (eg: 0% financing). Please be informed that the usage of this feature can have commercial implications. ',
      })
      .exactOptional(),
    customer: CustomerSchema.exactOptional(),
    design: z
      .string()
      .meta({
        description:
          'Design package to use in the session. This can only by used if a custom design has been implemented for Klarna Payments and agreed upon in the agreement. It might have a financial impact. Delivery manager will provide the value for the parameter.',
      })
      .exactOptional(),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Session expiration date',
        examples: ['2038-01-19T03:14:07.000Z'],
        readOnly: true,
      })
      .exactOptional(),
    intent: z
      .enum(['buy', 'tokenize', 'buy_and_tokenize'])
      .meta({
        description:
          'Intent for the session. The field is designed to let partners inform Klarna of the purpose of the customer’s session.',
        examples: ['buy'],
      })
      .exactOptional(),
    locale: z
      .string()
      .regex(/^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$/)
      .meta({
        description:
          'Used to define the language and region of the customer. The locale follows the format of (RFC 1766)[https://datatracker.ietf.org/doc/rfc1766/], meaning its value consists of language-country.\nThe following values are applicable:\n\nAT: "de-AT", "de-DE", "en-DE"\nBE: "be-BE", "nl-BE", "fr-BE", "en-BE"\nCH: "it-CH", "de-CH", "fr-CH", "en-CH"\nDE: "de-DE", "de-AT", "en-DE"\nDK: "da-DK", "en-DK"\nES: "es-ES", "ca-ES", "en-ES"\nFI: "fi-FI", "sv-FI", "en-FI"\nGB: "en-GB"\nIT: "it-IT", "en-IT"\nNL: "nl-NL", "en-NL"\nNO: "nb-NO", "en-NO"\nPL: "pl-PL", "en-PL"\nSE: "sv-SE", "en-SE"\nUS: "en-US". Default value is "en-US".',
        examples: ['en-US'],
      })
      .exactOptional(),
    merchant_data: z
      .string()
      .min(0)
      .max(6000)
      .meta({
        description:
          'Pass through field to send any information about the order to be used later for reference while retrieving the order details (max 6000 characters)',
        examples: [
          '{"order_specific":[{"substore":"Women\'s Fashion","product_name":"Women Sweatshirt"}]}',
        ],
      })
      .exactOptional(),
    merchant_reference1: z
      .string()
      .min(0)
      .max(255)
      .meta({
        description: "Used for storing merchant's internal order number or other reference.",
        examples: ['ON4711'],
      })
      .exactOptional(),
    merchant_reference2: z
      .string()
      .min(0)
      .max(255)
      .meta({
        description:
          "Used for storing merchant's internal order number or other reference. The value is available in the settlement files. (max 255 characters).",
        examples: ['hdt53h-zdgg6-hdaff2'],
      })
      .exactOptional(),
    merchant_urls: MerchantUrlsSchema.exactOptional(),
    options: OptionsSchema.exactOptional(),
    order_amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({
        description:
          'Total amount of the order including tax and any available discounts. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
        examples: [2500],
      }),
    order_lines: z
      .array(OrderLineSchema)
      .min(1)
      .max(1000)
      .meta({
        description:
          'The array containing list of line items that are part of this order. Maximum of 1000 line items could be processed in a single order.',
      }),
    order_tax_amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({
        description:
          'Total tax amount of the order. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
        examples: [475],
      })
      .exactOptional(),
    payment_method_categories: z
      .array(PaymentMethodCategorySchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Available payment method categories', readOnly: true })
      .exactOptional(),
    purchase_country: z
      .string()
      .regex(/^[A-Za-z]{2,2}$/)
      .meta({
        description:
          'The purchase country of the customer. The billing country always overrides purchase country if the values are different. Formatted according to ISO 3166 alpha-2 standard, e.g. GB, SE, DE, US, etc.',
        examples: ['GB'],
      }),
    purchase_currency: z
      .string()
      .regex(/^[A-Za-z]{3,3}$/)
      .meta({
        description:
          'The purchase currency of the order. Formatted according to ISO 4217 standard, e.g. USD, EUR, SEK, GBP, etc.',
        examples: ['GBP'],
      }),
    shipping_address: AddressSchema.exactOptional(),
    status: z
      .enum(['complete', 'incomplete'])
      .meta({
        description:
          "The current status of the session. Possible values: 'complete', 'incomplete' where 'complete' is set when the order has been placed.",
        examples: ['complete'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'session_create' })

export type SessionCreate = z.infer<typeof SessionCreateSchema>

export const SessionReadSchema = z
  .object({
    acquiring_channel: z
      .enum(['ECOMMERCE', 'IN_STORE', 'TELESALES'])
      .meta({
        description:
          'The acquiring channel in which the session takes place. Ecommerce is default unless specified. Any other values should be defined in the agreement.',
        examples: ['ECOMMERCE'],
      })
      .exactOptional(),
    attachment: AttachmentSchema.exactOptional(),
    authorization_token: z
      .string()
      .meta({ description: 'Authorization token.', readOnly: true })
      .exactOptional(),
    billing_address: AddressSchema.exactOptional(),
    client_token: z
      .string()
      .min(0)
      .max(4096)
      .meta({
        description: 'Token to be passed to the JS client',
        examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.ewogICJzZXNzaW9uX2lkIiA6ICIw'],
        readOnly: true,
      })
      .exactOptional(),
    custom_payment_method_ids: z
      .array(z.string())
      .meta({
        description:
          'Promo codes - The array could be used to define which of the configured payment options within a payment category (pay_later, pay_over_time, etc.) should be shown for this purchase. Discuss with the delivery manager to know about the promo codes that will be configured for your account. The feature could also be used to provide promotional offers to specific customers (eg: 0% financing). Please be informed that the usage of this feature can have commercial implications. ',
      })
      .exactOptional(),
    customer: CustomerReadSchema.exactOptional(),
    design: z
      .string()
      .meta({
        description:
          'Design package to use in the session. This can only by used if a custom design has been implemented for Klarna Payments and agreed upon in the agreement. It might have a financial impact. Delivery manager will provide the value for the parameter.',
      })
      .exactOptional(),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Session expiration date',
        examples: ['2038-01-19T03:14:07.000Z'],
        readOnly: true,
      })
      .exactOptional(),
    intent: z
      .enum(['buy', 'tokenize', 'buy_and_tokenize'])
      .meta({
        description:
          'Intent for the session. The field is designed to let partners inform Klarna of the purpose of the customer’s session.',
        examples: ['buy'],
      })
      .exactOptional(),
    locale: z
      .string()
      .regex(/^[A-Za-z]{2,2}(?:-[A-Za-z]{2,2})*$/)
      .meta({
        description:
          'Used to define the language and region of the customer. The locale follows the format of (RFC 1766)[https://datatracker.ietf.org/doc/rfc1766/], meaning its value consists of language-country.\nThe following values are applicable:\n\nAT: "de-AT", "de-DE", "en-DE"\nBE: "be-BE", "nl-BE", "fr-BE", "en-BE"\nCH: "it-CH", "de-CH", "fr-CH", "en-CH"\nDE: "de-DE", "de-AT", "en-DE"\nDK: "da-DK", "en-DK"\nES: "es-ES", "ca-ES", "en-ES"\nFI: "fi-FI", "sv-FI", "en-FI"\nGB: "en-GB"\nIT: "it-IT", "en-IT"\nNL: "nl-NL", "en-NL"\nNO: "nb-NO", "en-NO"\nPL: "pl-PL", "en-PL"\nSE: "sv-SE", "en-SE"\nUS: "en-US".',
        examples: ['en-GB'],
      })
      .exactOptional(),
    merchant_data: z
      .string()
      .min(0)
      .max(6000)
      .meta({
        description:
          'Pass through field to send any information about the order to be used later for reference while retrieving the order details (max 6000 characters)',
        examples: [
          '{"order_specific":[{"substore":"Women\'s Fashion","product_name":"Women Sweatshirt"}]}',
        ],
      })
      .exactOptional(),
    merchant_reference1: z
      .string()
      .min(0)
      .max(255)
      .meta({
        description: "Used for storing merchant's internal order number or other reference.",
        examples: ['ON4711'],
      })
      .exactOptional(),
    merchant_reference2: z
      .string()
      .min(0)
      .max(255)
      .meta({
        description:
          "Used for storing merchant's internal order number or other reference. The value is available in the settlement files. (max 255 characters).",
        examples: ['hdt53h-zdgg6-hdaff2'],
      })
      .exactOptional(),
    merchant_urls: MerchantUrlsSchema.exactOptional(),
    options: OptionsSchema.exactOptional(),
    order_amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({
        description:
          'Total amount of the order including tax and any available discounts. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
        examples: [2500],
      })
      .exactOptional(),
    order_lines: z
      .array(OrderLineSchema)
      .min(1)
      .max(1000)
      .meta({
        description:
          'The array containing list of line items that are part of this order. Maximum of 1000 line items could be processed in a single order.',
      })
      .exactOptional(),
    order_tax_amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n))
      .meta({
        description:
          'Total tax amount of the order. The value should be in non-negative minor units. Eg: 25 Euros should be 2500.',
        examples: [475],
      })
      .exactOptional(),
    payment_method_categories: z
      .array(PaymentMethodCategorySchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Available payment method categories', readOnly: true })
      .exactOptional(),
    purchase_country: z
      .string()
      .regex(/^[A-Za-z]{2,2}$/)
      .meta({
        description:
          'The purchase country of the customer. The billing country always overrides purchase country if the values are different. Formatted according to ISO 3166 alpha-2 standard, e.g. GB, SE, DE, US, etc.',
        examples: ['GB'],
      })
      .exactOptional(),
    purchase_currency: z
      .string()
      .regex(/^[A-Za-z]{3,3}$/)
      .meta({
        description:
          'The purchase currency of the order. Formatted according to ISO 4217 standard, e.g. USD, EUR, SEK, GBP, etc.',
        examples: ['GBP'],
      })
      .exactOptional(),
    shipping_address: AddressSchema.exactOptional(),
    status: z
      .enum(['complete', 'incomplete'])
      .meta({
        description:
          "The current status of the session. Possible values: 'complete', 'incomplete' where 'complete' is set when the order has been placed.",
        examples: ['complete'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'session_read' })

export type SessionRead = z.infer<typeof SessionReadSchema>
