import { t } from 'elysia'

export const RowVersionSchema = t.Union([
  t.String({
    example: '1-12345',
    title: 'Row version',
    description:
      'A binary value used to detect updates to a object and prevent data conflicts. It is incremented each time an update is made to the object.',
  }),
  t.Null(),
])

export const AddressSchema = t.Object(
  {
    city: t.Optional(
      t.Union([t.String({ example: 'San Francisco', description: 'Name of city.' }), t.Null()]),
    ),
    contact_name: t.Optional(t.Union([t.String({ example: 'Elon Musk' }), t.Null()])),
    country: t.Optional(
      t.Union([
        t.String({ example: 'US', description: 'country code according to ISO 3166-1 alpha-2.' }),
        t.Null(),
      ]),
    ),
    county: t.Optional(
      t.Union([
        t.String({
          example: 'Santa Clara',
          description: 'Address field that holds a sublocality, such as a county',
        }),
        t.Null(),
      ]),
    ),
    email: t.Optional(t.Union([t.String({ example: 'elon@musk.com' }), t.Null()])),
    fax: t.Optional(t.Union([t.String({ example: '122-111-1111' }), t.Null()])),
    id: t.Optional(t.Union([t.String({ example: '123' }), t.Null()])),
    latitude: t.Optional(t.Union([t.String({ example: '40.759211' }), t.Null()])),
    line1: t.Optional(
      t.Union([
        t.String({
          example: 'Main street',
          description: 'Line 1 of the address e.g. number, street, suite, apt #, etc.',
        }),
        t.Null(),
      ]),
    ),
    line2: t.Optional(
      t.Union([t.String({ example: 'apt #', description: 'Line 2 of the address' }), t.Null()]),
    ),
    line3: t.Optional(
      t.Union([t.String({ example: 'Suite #', description: 'Line 3 of the address' }), t.Null()]),
    ),
    line4: t.Optional(
      t.Union([
        t.String({ example: 'delivery instructions', description: 'Line 4 of the address' }),
        t.Null(),
      ]),
    ),
    longitude: t.Optional(t.Union([t.String({ example: '-73.984638' }), t.Null()])),
    name: t.Optional(t.Union([t.String({ example: 'HQ US' }), t.Null()])),
    phone_number: t.Optional(t.Union([t.String({ example: '111-111-1111' }), t.Null()])),
    postal_code: t.Optional(
      t.Union([t.String({ example: '94104', description: 'Zip code or equivalent.' }), t.Null()]),
    ),
    row_version: t.Optional(RowVersionSchema),
    salutation: t.Optional(t.Union([t.String({ example: 'Mr' }), t.Null()])),
    state: t.Optional(
      t.Union([t.String({ example: 'CA', description: 'Name of state' }), t.Null()]),
    ),
    street_number: t.Optional(
      t.Union([t.String({ example: '25', description: 'Street number' }), t.Null()]),
    ),
    string: t.Optional(
      t.Union([
        t.String({
          example: '25 Spring Street, Blackburn, VIC 3130',
          title: "The address string. Some APIs don't provide structured address data.",
        }),
        t.Null(),
      ]),
    ),
    type: t.Optional(
      t.UnionEnum(['primary', 'secondary', 'home', 'office', 'shipping', 'billing', 'other'], {
        example: 'primary',
        default: undefined,
      }),
    ),
    website: t.Optional(t.Union([t.String({ example: 'https://elonmusk.com' }), t.Null()])),
  },
  { additionalProperties: false },
)

export const BadRequestResponseSchema = t.Object({
  detail: t.Optional(
    t.Union(
      [
        t.String({ example: 'Missing property foobar' }),
        t.Object({}, { example: { missing: [{ foobar: 'required' }] } }),
      ],
      {
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
      },
    ),
  ),
  error: t.Optional(
    t.String({
      example: 'Bad Request',
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Invalid Params',
      description: 'A human-readable message providing more details about the error.',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/errors#requestvalidationerror',
      description: 'Link to documentation of error type',
    }),
  ),
  status_code: t.Optional(t.Number({ example: 400, description: 'HTTP status code' })),
  type_name: t.Optional(
    t.String({ example: 'RequestValidationError', description: 'The type of error returned' }),
  ),
})

export const UnifiedIdSchema = t.Object(
  {
    id: t.Readonly(
      t.String({
        example: '12345',
        title: 'Id',
        description: 'The unique identifier of the resource',
        readOnly: true,
      }),
    ),
  },
  { title: 'UnifiedId' },
)

export const CreateEcommerceCustomerResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'add', description: 'Operation performed' }),
  resource: t.String({ example: 'customers', description: 'Unified API resource name' }),
  service: t.String({ example: 'shopify', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const CreateEcommerceOrderResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'add', description: 'Operation performed' }),
  resource: t.String({ example: 'orders', description: 'Unified API resource name' }),
  service: t.String({ example: 'shopify', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const CreateProductResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'add', description: 'Operation performed' }),
  resource: t.String({ example: 'products', description: 'Unified API resource name' }),
  service: t.String({ example: 'shopify', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const CreatedAtSchema = t.Date({
  example: '2020-09-30T07:43:32.000Z',
  title: 'Created at (timestamp)',
  description: 'The date and time when the object was created.',
  readOnly: true,
})

export const CreatedBySchema = t.Union([
  t.String({
    example: '12345',
    title: 'Created by',
    description: 'The user who created the object.',
    readOnly: true,
  }),
  t.Null(),
])

export const CurrencySchema = t.Union([
  t.UnionEnum(
    [
      'UNKNOWN_CURRENCY',
      'AED',
      'AFN',
      'ALL',
      'AMD',
      'ANG',
      'AOA',
      'ARS',
      'AUD',
      'AWG',
      'AZN',
      'BAM',
      'BBD',
      'BDT',
      'BGN',
      'BHD',
      'BIF',
      'BMD',
      'BND',
      'BOB',
      'BOV',
      'BRL',
      'BSD',
      'BTN',
      'BWP',
      'BYR',
      'BZD',
      'CAD',
      'CDF',
      'CHE',
      'CHF',
      'CHW',
      'CLF',
      'CLP',
      'CNY',
      'COP',
      'COU',
      'CRC',
      'CUC',
      'CUP',
      'CVE',
      'CZK',
      'DJF',
      'DKK',
      'DOP',
      'DZD',
      'EGP',
      'ERN',
      'ETB',
      'EUR',
      'FJD',
      'FKP',
      'GBP',
      'GEL',
      'GHS',
      'GIP',
      'GMD',
      'GNF',
      'GTQ',
      'GYD',
      'HKD',
      'HNL',
      'HRK',
      'HTG',
      'HUF',
      'IDR',
      'ILS',
      'INR',
      'IQD',
      'IRR',
      'ISK',
      'JMD',
      'JOD',
      'JPY',
      'KES',
      'KGS',
      'KHR',
      'KMF',
      'KPW',
      'KRW',
      'KWD',
      'KYD',
      'KZT',
      'LAK',
      'LBP',
      'LKR',
      'LRD',
      'LSL',
      'LTL',
      'LVL',
      'LYD',
      'MAD',
      'MDL',
      'MGA',
      'MKD',
      'MMK',
      'MNT',
      'MOP',
      'MRO',
      'MUR',
      'MVR',
      'MWK',
      'MXN',
      'MXV',
      'MYR',
      'MZN',
      'NAD',
      'NGN',
      'NIO',
      'NOK',
      'NPR',
      'NZD',
      'OMR',
      'PAB',
      'PEN',
      'PGK',
      'PHP',
      'PKR',
      'PLN',
      'PYG',
      'QAR',
      'RON',
      'RSD',
      'RUB',
      'RWF',
      'SAR',
      'SBD',
      'SCR',
      'SDG',
      'SEK',
      'SGD',
      'SHP',
      'SLL',
      'SOS',
      'SRD',
      'SSP',
      'STD',
      'SVC',
      'SYP',
      'SZL',
      'THB',
      'TJS',
      'TMT',
      'TND',
      'TOP',
      'TRC',
      'TRY',
      'TTD',
      'TWD',
      'TZS',
      'UAH',
      'UGX',
      'USD',
      'USN',
      'USS',
      'UYI',
      'UYU',
      'UZS',
      'VEF',
      'VND',
      'VUV',
      'WST',
      'XAF',
      'XAG',
      'XAU',
      'XBA',
      'XBB',
      'XBC',
      'XBD',
      'XCD',
      'XDR',
      'XOF',
      'XPD',
      'XPF',
      'XPT',
      'XTS',
      'XXX',
      'YER',
      'ZAR',
      'ZMK',
      'ZMW',
      'BTC',
      'ETH',
    ],
    {
      example: 'USD',
      title: 'Currency',
      description:
        'Indicates the associated currency for an amount of money. Values correspond to [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217).',
      default: undefined,
    },
  ),
  t.Null(),
])

export const CustomFieldSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        example: 'Employee Level',
        title: 'Description',
        description: 'More information about the custom field',
      }),
    ),
    id: t.String({ example: '2389328923893298', title: 'ID' }),
    name: t.Optional(
      t.String({
        example: 'employee_level',
        title: 'Name',
        description: 'Name of the custom field.',
      }),
    ),
    value: t.Optional(
      t.Union([
        t.Union([t.String({ example: 'Uses Salesforce and Marketo' }), t.Null()]),
        t.Union([t.Number({ example: 10 }), t.Null()]),
        t.Union([t.Boolean({ example: true }), t.Null()]),
        t.Array(t.String()),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const DeleteEcommerceCustomerResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'delete', description: 'Operation performed' }),
  resource: t.String({ example: 'customers', description: 'Unified API resource name' }),
  service: t.String({ example: 'shopify', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const DeleteEcommerceOrderResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'delete', description: 'Operation performed' }),
  resource: t.String({ example: 'orders', description: 'Unified API resource name' }),
  service: t.String({ example: 'shopify', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const DeleteProductResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'delete', description: 'Operation performed' }),
  resource: t.String({ example: 'products', description: 'Unified API resource name' }),
  service: t.String({ example: 'shopify', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const IdSchema = t.String({
  example: '12345',
  title: 'ID',
  description: 'A unique identifier for an object.',
  readOnly: true,
})

export const UpdatedAtSchema = t.Union([
  t.Date({
    example: '2020-09-30T07:43:32.000Z',
    title: 'Updated at (timestamp)',
    description: 'The date and time when the object was last updated.',
    readOnly: true,
  }),
  t.Null(),
])

export const UpdatedBySchema = t.Union([
  t.String({
    example: '12345',
    title: 'Updated by',
    description: 'The user who last updated the object.',
    readOnly: true,
  }),
  t.Null(),
])

export const DepartmentSchema = t.Object(
  {
    code: t.Optional(t.Union([t.String({ example: '2', title: 'Code' }), t.Null()])),
    created_at: t.Optional(CreatedAtSchema),
    created_by: t.Optional(CreatedBySchema),
    description: t.Optional(
      t.Union([t.String({ example: 'R&D', title: 'Description' }), t.Null()]),
    ),
    id: t.Optional(IdSchema),
    name: t.Optional(
      t.Union([
        t.String({ example: 'R&D', title: 'Name', description: 'Department name' }),
        t.Null(),
      ]),
    ),
    parent_id: t.ReadonlyOptional(
      t.String({ example: '22345', description: 'Parent ID', readOnly: true }),
    ),
    updated_at: t.Optional(UpdatedAtSchema),
    updated_by: t.Optional(UpdatedBySchema),
  },
  { additionalProperties: false },
)

export const DescriptionSchema = t.Union([
  t.String({
    example: 'A description',
    title: 'Description',
    description: 'A description of the object.',
  }),
  t.Null(),
])

export const DivisionSchema = t.Union([
  t.String({
    example: 'Europe',
    title: 'Division',
    description:
      'The division the person is currently in. Usually a collection of departments or teams or regions.',
  }),
  t.Null(),
])

export const EcommerceAddressSchema = t.Object(
  {
    city: t.Optional(
      t.String({ example: 'New York', title: 'City', description: 'City of the billing address.' }),
    ),
    company_name: t.Optional(
      t.String({
        example: 'Acme Inc.',
        title: 'Company Name',
        description: 'Company name of the customer',
      }),
    ),
    country: t.Optional(
      t.String({
        maxLength: 2,
        example: 'US',
        title: 'Country',
        description: 'Country of the billing address.',
      }),
    ),
    line1: t.Optional(
      t.String({
        example: '123 Main Street',
        title: 'Address line 1',
        description: 'Address line 1 of the billing address.',
      }),
    ),
    line2: t.Optional(
      t.String({
        example: 'Apt 1',
        title: 'Address line 2',
        description: 'Address line 2 of the billing address.',
      }),
    ),
    postal_code: t.Optional(
      t.String({
        example: '10001',
        title: 'Postal code',
        description: 'Postal/ZIP code of the billing address.',
      }),
    ),
    state: t.Optional(
      t.String({
        example: 'NY',
        title: 'State',
        description: 'State/province of the billing address.',
      }),
    ),
  },
  {
    title: 'Ecommerce Address',
    description: 'An object representing a shipping or billing address.',
  },
)

export const EmailSchema = t.Object(
  {
    email: t.String({ format: 'email', minLength: 1, example: 'elon@musk.com' }),
    id: t.Optional(t.String({ example: '123' })),
    type: t.Optional(
      t.UnionEnum(['primary', 'secondary', 'work', 'personal', 'billing', 'other'], {
        example: 'primary',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const EcommerceOrderStatusSchema = t.UnionEnum(
  ['active', 'completed', 'cancelled', 'archived', 'unknown'],
  {
    example: 'active',
    title: 'Order Status',
    description: 'Current status of the order.',
    default: undefined,
  },
)

export const LinkedEcommerceOrderSchema = t.Object(
  {
    id: t.Optional(IdSchema),
    status: t.Optional(EcommerceOrderStatusSchema),
    total: t.Optional(
      t.String({
        example: '199.99',
        title: 'Order Total',
        description: 'The total amount of the order.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'LinkedEcommerceOrder',
    description: 'The order this entity is linked to.',
  },
)

export const PhoneNumberSchema = t.Object(
  {
    area_code: t.Optional(t.Union([t.String({ example: '323', title: 'Area code' }), t.Null()])),
    country_code: t.Optional(
      t.Union([t.String({ example: '1', title: 'Country code' }), t.Null()]),
    ),
    extension: t.Optional(
      t.Union([t.String({ example: '105', title: 'Phone extension' }), t.Null()]),
    ),
    id: t.Optional(t.Union([t.String({ example: '12345' }), t.Null()])),
    number: t.String({ minLength: 1, example: '111-111-1111', title: 'Phone number' }),
    type: t.Optional(
      t.UnionEnum(
        [
          'primary',
          'secondary',
          'home',
          'work',
          'office',
          'mobile',
          'assistant',
          'fax',
          'direct-dial-in',
          'personal',
          'other',
        ],
        { example: 'primary', default: undefined },
      ),
    ),
  },
  { additionalProperties: false },
)

export const EcommerceCustomerSchema = t.Object(
  {
    addresses: t.Optional(
      t.Array(
        t.Object(
          {
            city: t.Optional(
              t.String({ example: 'Anytown', title: 'City', description: 'City of the customer' }),
            ),
            country: t.Optional(
              t.String({ example: 'US', title: 'Country', description: 'Country of the customer' }),
            ),
            id: t.Optional(IdSchema),
            line1: t.Optional(
              t.String({
                example: 'Main street',
                title: 'Address Line 1',
                description: 'First line of the street address of the customer',
              }),
            ),
            line2: t.Optional(
              t.String({
                example: 'apt #',
                title: 'Address Line 2',
                description: 'Second line of the street address of the customer',
              }),
            ),
            postal_code: t.Optional(
              t.String({
                example: '12345',
                title: 'Postal Code',
                description: 'Postal code of the customer',
              }),
            ),
            state: t.Optional(
              t.String({ example: 'Ohio', title: 'State', description: 'State of the customer' }),
            ),
            type: t.Optional(
              t.UnionEnum(['billing', 'shipping', 'other'], {
                example: 'billing',
                default: undefined,
              }),
            ),
          },
          { additionalProperties: false },
        ),
        { title: 'Addresses', description: 'An array of addresses for the customer.' },
      ),
    ),
    company_name: t.Optional(
      t.String({
        example: 'Acme Inc.',
        title: 'Company Name',
        description: 'Company name of the customer',
      }),
    ),
    created_at: t.Optional(CreatedAtSchema),
    currency: t.Optional(CurrencySchema),
    emails: t.Optional(
      t.Array(EmailSchema, {
        title: 'Email Addresses',
        description: 'An array of email addresses for the customer.',
      }),
    ),
    first_name: t.Optional(
      t.String({ example: 'John', title: 'First Name', description: 'First name of the customer' }),
    ),
    id: IdSchema,
    last_name: t.Optional(
      t.String({ example: 'Doe', title: 'Last Name', description: 'Last name of the customer' }),
    ),
    name: t.Optional(
      t.String({
        example: 'John Doe',
        title: 'Full Name',
        description: 'Full name of the customer',
      }),
    ),
    orders: t.Optional(t.Array(LinkedEcommerceOrderSchema)),
    phone_numbers: t.Optional(
      t.Array(PhoneNumberSchema, {
        title: 'Phone Numbers',
        description: 'An array of phone numbers for the customer.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['active', 'archived'], {
        example: 'active',
        title: 'Customer status',
        description: 'The current status of the customer',
        default: undefined,
      }),
    ),
    updated_at: t.Optional(UpdatedAtSchema),
  },
  { additionalProperties: false },
)

export const EcommerceCustomersFilterSchema = t.Object(
  {
    email: t.Optional(
      t.String({ example: 'elon@musk.com', description: 'Customer email address to filter on' }),
    ),
    phone_number: t.Optional(
      t.String({ example: '111-111-1111', description: 'Customer phone number to filter on' }),
    ),
  },
  {
    additionalProperties: false,
    example: { email: 'elon@musk.com', phone_number: '111-111-1111' },
  },
)

export const EcommerceDiscountSchema = t.Object(
  {
    amount: t.Optional(
      t.String({
        example: '5.99',
        title: 'Discount amount',
        description: 'The fixed amount of the discount.',
      }),
    ),
    code: t.Optional(
      t.String({
        example: 'SUMMER20',
        title: 'Discount code',
        description: 'The code used to apply the discount.',
      }),
    ),
    percentage: t.Optional(
      t.String({
        example: '0.1',
        title: 'Discount percentage',
        description: 'The percentage of the discount.',
      }),
    ),
  },
  {
    title: 'Ecommerce Discount',
    description: 'An object representing a discount applied to an ecommerce order or product.',
  },
)

export const LinkedEcommerceCustomerSchema = t.Object(
  {
    company_name: t.Optional(
      t.String({
        example: 'Acme Inc.',
        title: 'Company Name',
        description: 'Company name of the customer',
      }),
    ),
    emails: t.Optional(t.Array(EmailSchema)),
    first_name: t.Optional(
      t.String({ example: 'John', title: 'First Name', description: 'First name of the customer' }),
    ),
    id: t.String({
      example: '12345',
      title: 'Customer ID',
      description: 'The ID of the customer this entity is linked to.',
    }),
    last_name: t.Optional(
      t.String({ example: 'Doe', title: 'Last Name', description: 'Last name of the customer' }),
    ),
    name: t.Optional(
      t.String({
        example: 'John Doe',
        title: 'Full Name',
        description: 'Full name of the customer',
      }),
    ),
    phone_numbers: t.Optional(t.Array(PhoneNumberSchema)),
  },
  {
    additionalProperties: false,
    title: 'LinkedEcommerceCustomer',
    description: 'The customer this entity is linked to.',
  },
)

export const EcommerceOrderLineItemSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        example:
          'Powerful and portable, the MacBook Pro is perfect for professionals and creatives.',
        title: 'Description',
        description: 'The description of the product or variant associated with the line item.',
      }),
    ),
    discounts: t.Optional(t.Array(EcommerceDiscountSchema)),
    id: t.Optional(IdSchema),
    name: t.String({
      example: 'Midnight 16inch MacBook Pro',
      title: 'Name',
      description: 'The name of the product or variant associated with the line item.',
    }),
    options: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(
            t.String({
              example: 'jkl012',
              title: 'Option identifier',
              description: 'A unique identifier for the option.',
            }),
          ),
          name: t.Optional(
            t.String({
              example: 'Color',
              title: 'Option Name',
              description: 'The name of the option.',
            }),
          ),
          value: t.Optional(
            t.String({
              example: 'Silver',
              title: 'Option Value',
              description: 'The value of the option.',
            }),
          ),
        }),
      ),
    ),
    product_id: t.Optional(
      t.String({
        example: 'def456',
        title: 'Product ID',
        description: 'A unique identifier for the product associated with the line item.',
      }),
    ),
    quantity: t.String({
      example: '2',
      title: 'Quantity',
      description: 'The quantity of the product or variant associated with the line item.',
    }),
    sku: t.Optional(
      t.String({
        example: 'MBP123-16GB-SILVER-13',
        title: 'SKU',
        description: 'The SKU of the product or variant associated with the line item.',
      }),
    ),
    tax_amount: t.Optional(
      t.String({
        example: '1.6',
        title: 'Tax amount',
        description:
          'The total tax amount applied to the product or variant associated with the line item.',
      }),
    ),
    tax_rate: t.Optional(
      t.String({
        example: '0.08',
        title: 'Tax rate',
        description:
          'The tax rate applied to the product or variant associated with the line item.',
      }),
    ),
    total_amount: t.String({
      example: '43.18',
      title: 'Total amount',
      description:
        'The total amount for the product(s) or variant associated with the line item, including taxes and discounts.',
    }),
    unit_price: t.Optional(
      t.String({
        example: '19.99',
        title: 'Unit price',
        description: 'The unit price of the product or variant associated with the line item.',
      }),
    ),
    variant_id: t.Optional(
      t.String({
        example: 'ghi789',
        title: 'Variant ID',
        description:
          'A unique identifier for the variant of the product associated with the line item, if applicable.',
      }),
    ),
  },
  {
    title: 'Ecommerce Order Line Item',
    description:
      'A single line item of an ecommerce order, representing a product or variant with associated options, quantity, and pricing information.',
  },
)

export const TrackingItemSchema = t.Object(
  {
    number: t.Union([
      t.String({
        example: '1Z9999999999999999',
        title: 'Tracking number',
        description:
          ' The tracking number associated with the shipment, which can be used to track the progress of the delivery.',
      }),
      t.Null(),
    ]),
    provider: t.Union([
      t.String({
        example: 'UPS',
        title: 'Provider',
        description:
          'The name or code of the carrier or shipping company that is handling the shipment.',
      }),
      t.Null(),
    ]),
    updated_at: t.Optional(UpdatedAtSchema),
    url: t.Optional(
      t.Union([
        t.String({
          example: 'https://www.ups.com/track?tracknum=1Z9999999999999999',
          title: 'Tracking url',
          description:
            "The URL of the carrier's tracking page, which can be used to view detailed information about the shipment's progress.",
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Ecommerce Order Tracking Item',
    description: 'Represents the tracking information associated with an ecommerce order.',
  },
)

export const EcommerceOrderSchema = t.Object(
  {
    billing_address: t.Optional(EcommerceAddressSchema),
    created_at: t.Optional(CreatedAtSchema),
    currency: t.Optional(CurrencySchema),
    customer: t.Optional(LinkedEcommerceCustomerSchema),
    discounts: t.Optional(t.Array(EcommerceDiscountSchema)),
    fulfillment_status: t.Optional(
      t.UnionEnum(
        ['pending', 'shipped', 'partial', 'delivered', 'cancelled', 'returned', 'unknown'],
        {
          example: 'shipped',
          title: 'Fulfillment status',
          description: 'Current fulfillment status of the order.',
          default: undefined,
        },
      ),
    ),
    id: IdSchema,
    line_items: t.Optional(t.Array(EcommerceOrderLineItemSchema)),
    note: t.Optional(
      t.String({
        example: 'Special instructions for delivery',
        title: 'Note',
        description: 'Note for the order.',
      }),
    ),
    order_number: t.Optional(
      t.String({
        example: '123456789',
        title: 'Order number',
        description: 'Order number, if any.',
      }),
    ),
    payment_method: t.Optional(
      t.String({
        example: 'credit_card',
        title: 'Payment method',
        description: 'Payment method used for this order.',
      }),
    ),
    payment_status: t.Optional(
      t.UnionEnum(['pending', 'authorized', 'paid', 'partial', 'refunded', 'voided', 'unknown'], {
        example: 'paid',
        title: 'Payment status',
        description: 'Current payment status of the order.',
        default: undefined,
      }),
    ),
    shipping_address: t.Optional(EcommerceAddressSchema),
    shipping_cost: t.Optional(
      t.String({ example: '5.17', title: 'Shipping cost', description: 'Shipping cost, if any.' }),
    ),
    status: t.Optional(EcommerceOrderStatusSchema),
    sub_total: t.Optional(
      t.String({
        example: '45.17',
        title: 'Sub-total amount',
        description: 'Sub-total amount, normally before tax.',
      }),
    ),
    total_amount: t.Optional(
      t.String({ example: '50.17', title: 'Total amount', description: 'Total amount due.' }),
    ),
    total_discount: t.Optional(
      t.String({ example: '5.5', title: 'Total discount', description: 'Total discount, if any.' }),
    ),
    total_tax: t.Optional(
      t.String({ example: '5.16', title: 'Total tax', description: 'Total tax, if any.' }),
    ),
    tracking: t.Optional(t.Array(TrackingItemSchema)),
    updated_at: t.Optional(UpdatedAtSchema),
  },
  { additionalProperties: false },
)

export const EcommerceOrdersFilterSchema = t.Object(
  {
    email: t.Optional(
      t.String({ example: 'elon@musk.com', description: 'Customer email address to filter on' }),
    ),
  },
  { additionalProperties: false, example: { email: 'elon@musk.com' } },
)

export const EcommerceProductSchema = t.Object(
  {
    categories: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(IdSchema),
          name: t.Optional(
            t.String({
              example: 'Laptops',
              title: 'Product Category Name',
              description: 'The name of the category.',
            }),
          ),
        }),
        {
          title: 'Product Categories',
          description:
            'An array of categories for the product, used for organization and searching.',
        },
      ),
    ),
    created_at: t.Optional(CreatedAtSchema),
    description: t.Optional(
      t.String({
        example:
          'Powerful and portable, the MacBook Pro is perfect for professionals and creatives.',
        title: 'Product Description',
        description: 'A detailed description of the product.',
      }),
    ),
    id: IdSchema,
    images: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(IdSchema),
          url: t.Optional(
            t.String({
              example: 'https://example.com/macbook-pro.jpg',
              title: 'Image URL',
              description: 'The URL of an image of the product.',
            }),
          ),
        }),
        { title: 'Product Images', description: 'An array of image URLs for the product.' },
      ),
    ),
    inventory_quantity: t.Optional(
      t.String({
        example: '10',
        title: 'Inventory Quantity',
        description: 'The quantity of the product in stock.',
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'MacBook Pro',
        title: 'Product Name',
        description: 'The name of the product as it should be displayed to customers.',
      }),
    ),
    options: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(
            t.String({
              example: '1',
              title: 'Option ID',
              description: 'A unique identifier for the option of the product.',
            }),
          ),
          name: t.Optional(
            t.String({
              example: 'Color',
              title: 'Option Name',
              description: 'The name of the option for the product.',
            }),
          ),
          values: t.Optional(
            t.Array(
              t.String({
                example: 'Red',
                title: 'Option Values',
                description: 'The possible values of the option for the product.',
              }),
            ),
          ),
        }),
        { title: 'Product Options', description: 'An array of options for the product.' },
      ),
    ),
    price: t.Optional(
      t.String({
        example: '1999.99',
        title: 'Product Price',
        description: 'The price of the product.',
      }),
    ),
    sku: t.Optional(
      t.String({
        example: 'MBP123',
        title: 'Product SKU',
        description: 'The stock keeping unit of the product.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['active', 'archived'], {
        example: 'active',
        title: 'Product Status',
        description: 'The current status of the product (active or archived).',
        default: undefined,
      }),
    ),
    tags: t.Optional(
      t.Array(t.String({ example: 'Apple' }), {
        title: 'Product Tags',
        description: 'An array of tags for the product, used for organization and searching.',
      }),
    ),
    updated_at: t.Optional(UpdatedAtSchema),
    variants: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(
            t.String({
              example: '1',
              title: 'Variant ID',
              description: 'A unique identifier for the variant of the product.',
            }),
          ),
          images: t.Optional(
            t.Array(
              t.Object({
                id: t.Optional(IdSchema),
                url: t.Optional(
                  t.String({
                    example: 'https://example.com/macbook-pro.jpg',
                    title: 'Image URL',
                    description: 'The URL of an image of the variant.',
                  }),
                ),
              }),
            ),
          ),
          inventory_quantity: t.Optional(
            t.String({
              example: '5',
              title: 'Inventory Quantity',
              description: 'The quantity of the variant in stock.',
            }),
          ),
          name: t.Optional(
            t.String({
              example: 'Midnight 16inch MacBook Pro',
              title: 'Variant Name',
              description: 'The name for the variant, used for displaying to customers.',
            }),
          ),
          options: t.Optional(
            t.Array(
              t.Object({
                id: t.Optional(
                  t.String({
                    example: '1',
                    title: 'Option ID',
                    description: 'A unique identifier for the option of the variant.',
                  }),
                ),
                name: t.Optional(
                  t.String({
                    example: 'Color',
                    title: 'Option Name',
                    description: 'The name of the option for the variant.',
                  }),
                ),
                value: t.Optional(
                  t.String({
                    example: 'Silver',
                    title: 'Option Value',
                    description: 'The value of the option for the variant.',
                  }),
                ),
              }),
            ),
          ),
          price: t.Optional(
            t.String({
              example: '1999.99',
              title: 'Variant Price',
              description: 'The price of the variant.',
            }),
          ),
          sku: t.Optional(
            t.String({
              example: 'MBP123-16GB-SILVER-13',
              title: 'Variant SKU',
              description: 'The stock keeping unit of the variant.',
            }),
          ),
          weight: t.Optional(
            t.String({
              example: '1.25',
              title: 'Weight',
              description: 'The weight of the variant.',
            }),
          ),
          weight_unit: t.Optional(
            t.String({
              example: 'lb',
              title: 'Weight Unit',
              description: 'The unit of measurement for the weight of the variant.',
            }),
          ),
        }),
      ),
    ),
    weight: t.Optional(
      t.String({
        example: '1.25',
        title: 'Product Weight',
        description: 'The weight of the product.',
      }),
    ),
    weight_unit: t.Optional(
      t.String({
        example: 'lb',
        title: 'Weight Unit',
        description: 'The unit of measurement for the weight of the product.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const EcommerceStoreSchema = t.Object(
  {
    admin_url: t.Optional(
      t.String({
        format: 'uri',
        pattern: '^https?://',
        example: 'https://mybrand.com/admin',
        title: 'Store Admin URL',
        description: "The store's admin login URL",
      }),
    ),
    created_at: t.Optional(CreatedAtSchema),
    id: IdSchema,
    name: t.Optional(
      t.String({ example: 'My Store', title: 'Store name', description: "The store's name" }),
    ),
    store_url: t.Optional(
      t.String({
        format: 'uri',
        pattern: '^https?://',
        example: 'https://mybrand.com/shop',
        title: 'Store URL',
        description: "The store's website URL",
      }),
    ),
    updated_at: t.Optional(UpdatedAtSchema),
  },
  { additionalProperties: false },
)

export const FirstNameSchema = t.Union([
  t.String({ example: 'Elon', title: 'First name', description: 'The first name of the person.' }),
  t.Null(),
])

export const GenderSchema = t.Union([
  t.UnionEnum(['male', 'female', 'unisex', 'other', 'not_specified'], {
    example: 'male',
    title: 'Gender',
    description: 'The gender represents the gender identity of a person.',
    default: undefined,
  }),
  t.Null(),
])

export const GetEcommerceCustomerResponseSchema = t.Object({
  data: EcommerceCustomerSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'customers', description: 'Unified API resource name' }),
  service: t.String({ example: 'shopify', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const LinksSchema = t.Object(
  {
    current: t.Optional(
      t.String({
        example: 'https://unify.apideck.com/crm/companies',
        description: 'Link to navigate to the current page through the API',
      }),
    ),
    next: t.Optional(
      t.Union([
        t.String({
          example: 'https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjM',
          description: 'Link to navigate to the previous page through the API',
        }),
        t.Null(),
      ]),
    ),
    previous: t.Optional(
      t.Union([
        t.String({
          example: 'https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjE%3D',
          description: 'Link to navigate to the previous page through the API',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Links to navigate to previous or next pages through the API' },
)

export const MetaSchema = t.Object(
  {
    cursors: t.Optional(
      t.Object(
        {
          current: t.Optional(
            t.Union([
              t.String({
                example: 'em9oby1jcm06OnBhZ2U6OjI=',
                description: 'Cursor to navigate to the current page of results through the API',
              }),
              t.Null(),
            ]),
          ),
          next: t.Optional(
            t.Union([
              t.String({
                example: 'em9oby1jcm06OnBhZ2U6OjM=',
                description: 'Cursor to navigate to the next page of results through the API',
              }),
              t.Null(),
            ]),
          ),
          previous: t.Optional(
            t.Union([
              t.String({
                example: 'em9oby1jcm06OnBhZ2U6OjE=',
                description: 'Cursor to navigate to the previous page of results through the API',
              }),
              t.Null(),
            ]),
          ),
        },
        { description: 'Cursors to navigate to previous or next pages through the API' },
      ),
    ),
    items_on_page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 50,
        description: 'Number of items returned in the data property of the response',
      }),
    ),
  },
  { description: 'Response metadata' },
)

export const GetEcommerceCustomersResponseSchema = t.Object({
  data: t.Array(EcommerceCustomerSchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  operation: t.String({ example: 'all', description: 'Operation performed' }),
  resource: t.String({ example: 'customers', description: 'Unified API resource name' }),
  service: t.String({ example: 'shopify', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetEcommerceOrderResponseSchema = t.Object({
  data: EcommerceOrderSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'orders', description: 'Unified API resource name' }),
  service: t.String({ example: 'shopify', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetEcommerceOrdersResponseSchema = t.Object({
  data: t.Array(EcommerceOrderSchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  operation: t.String({ example: 'all', description: 'Operation performed' }),
  resource: t.String({ example: 'orders', description: 'Unified API resource name' }),
  service: t.String({ example: 'shopify', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetProductResponseSchema = t.Object({
  data: EcommerceProductSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'products', description: 'Unified API resource name' }),
  service: t.String({ example: 'shopify', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetProductsResponseSchema = t.Object({
  data: t.Array(EcommerceProductSchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  operation: t.String({ example: 'all', description: 'Operation performed' }),
  resource: t.String({ example: 'products', description: 'Unified API resource name' }),
  service: t.String({ example: 'shopify', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetStoreResponseSchema = t.Object({
  data: EcommerceStoreSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'stores', description: 'Unified API resource name' }),
  service: t.String({ example: 'shopify', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetStoresResponseSchema = t.Object({
  data: t.Array(EcommerceStoreSchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  operation: t.String({ example: 'all', description: 'Operation performed' }),
  resource: t.String({ example: 'stores', description: 'Unified API resource name' }),
  service: t.String({ example: 'shopify', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const LanguageSchema = t.Union([
  t.String({
    example: 'EN',
    description: 'language code according to ISO 639-1. For the United States - EN',
  }),
  t.Null(),
])

export const LastNameSchema = t.Union([
  t.String({ example: 'Musk', title: 'Last name', description: 'The last name of the person.' }),
  t.Null(),
])

export const MiddleNameSchema = t.Union([
  t.String({ example: 'D.', title: 'Middle name', description: 'Middle name of the person.' }),
  t.Null(),
])

export const NotFoundResponseSchema = t.Object({
  detail: t.Optional(
    t.Union(
      [
        t.String({ example: "Could not find widget with id: '123'" }),
        t.Object({}, { example: { not_found: { entity: 'widget', id: '123' } } }),
      ],
      {
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
      },
    ),
  ),
  error: t.Optional(
    t.String({
      example: 'Not Found',
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Unknown Widget',
      description: 'A human-readable message providing more details about the error.',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/errors#entitynotfounderror',
      description: 'Link to documentation of error type',
    }),
  ),
  status_code: t.Optional(t.Number({ example: 404, description: 'HTTP status code' })),
  type_name: t.Optional(
    t.String({ example: 'EntityNotFoundError', description: 'The type of error returned' }),
  ),
})

export const NotImplementedResponseSchema = t.Object({
  detail: t.Optional(
    t.Union(
      [
        t.String({
          example:
            "Failed to retrieve Widget tokenUrl from 'components.securitySchemes.OAuth2.flows'",
        }),
        t.Object({}),
      ],
      {
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
      },
    ),
  ),
  error: t.Optional(
    t.String({
      example: 'Not Implemented',
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Unmapped Attribute',
      description: 'A human-readable message providing more details about the error.',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/errors#mappingerror',
      description: 'Link to documentation of error type',
    }),
  ),
  status_code: t.Optional(t.Number({ example: 501, description: 'HTTP status code' })),
  type_name: t.Optional(
    t.String({ example: 'MappingError', description: 'The type of error returned' }),
  ),
})

export const PaymentRequiredResponseSchema = t.Object({
  detail: t.Optional(
    t.String({
      example: 'You have reached your limit of 2000',
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    }),
  ),
  error: t.Optional(
    t.String({
      example: 'Payment Required',
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Request Limit Reached',
      description: 'A human-readable message providing more details about the error.',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/errors#requestlimiterror',
      description: 'Link to documentation of error type',
    }),
  ),
  status_code: t.Optional(t.Number({ example: 402, description: 'HTTP status code' })),
  type_name: t.Optional(
    t.String({ example: 'RequestLimitError', description: 'The type of error returned' }),
  ),
})

export const PaymentUnitSchema = t.UnionEnum(['hour', 'week', 'month', 'year', 'paycheck'], {
  example: 'year',
  title: 'Payment Unit',
  description: 'Unit of measurement for employee compensation.',
  default: undefined,
})

export const PhotoUrlSchema = t.Union([
  t.String({
    example: 'https://unavatar.io/elon-musk',
    title: 'Photo URL',
    description: 'The URL of the photo of a person.',
  }),
  t.Null(),
])

export const TitleSchema = t.Union([
  t.String({ example: 'CEO', title: 'Job title', description: 'The job title of the person.' }),
  t.Null(),
])

export const TooManyRequestsResponseSchema = t.Object({
  detail: t.Optional(
    t.Object({ context: t.Optional(t.String()), error: t.Optional(t.Object({})) }),
  ),
  error: t.Optional(
    t.String({
      example: 'Too Many Requests',
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 6585)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Connector Rate Limit Error',
      description: 'A human-readable message providing more details about the error.',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/errors#connectorratelimiterror',
      description: 'Link to documentation of error type',
    }),
  ),
  status_code: t.Optional(t.Number({ example: 429, description: 'HTTP status code' })),
  type_name: t.Optional(
    t.String({ example: 'ConnectorRateLimitError', description: 'The type of error returned' }),
  ),
})

export const UnauthorizedResponseSchema = t.Object({
  detail: t.Optional(
    t.String({
      example: 'Failed to generate valid JWT Session. Verify applicationId is correct',
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    }),
  ),
  error: t.Optional(
    t.String({
      example: 'Unauthorized',
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Unauthorized Request',
      description: 'A human-readable message providing more details about the error.',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/errors#unauthorizederror',
      description: 'Link to documentation of error type',
    }),
  ),
  status_code: t.Optional(t.Number({ example: 401, description: 'HTTP status code' })),
  type_name: t.Optional(
    t.String({ example: 'UnauthorizedError', description: 'The type of error returned' }),
  ),
})

export const UnexpectedErrorResponseSchema = t.Object({
  detail: t.Optional(
    t.Union(
      [
        t.String({ example: 'Missing Header: x-apideck-consumer-id' }),
        t.Object({}, { example: { missing: [{ 'x-apideck-consumer-id': 'required' }] } }),
      ],
      {
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
      },
    ),
  ),
  error: t.Optional(
    t.String({
      example: 'Bad Request',
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Invalid Params',
      description: 'A human-readable message providing more details about the error.',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/errors#unauthorizederror',
      description: 'Link to documentation of error type',
    }),
  ),
  status_code: t.Optional(t.Number({ example: 400, description: 'HTTP status code' })),
  type_name: t.Optional(
    t.String({
      example: 'RequestHeadersValidationError',
      description: 'The type of error returned',
    }),
  ),
})

export const UnprocessableResponseSchema = t.Object({
  detail: t.Optional(
    t.String({
      example: 'Unprocessable request, please verify your request headers and body.',
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    }),
  ),
  error: t.Optional(
    t.String({
      example: 'Unprocessable Entity',
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Invalid State',
      description: 'A human-readable message providing more details about the error.',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/errors#invalidstateerror',
      description: 'Link to documentation of error type',
    }),
  ),
  status_code: t.Optional(t.Number({ example: 422, description: 'HTTP status code' })),
  type_name: t.Optional(
    t.String({ example: 'InvalidStateError', description: 'The type of error returned' }),
  ),
})

export const UpdateEcommerceCustomerResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'update', description: 'Operation performed' }),
  resource: t.String({ example: 'customers', description: 'Unified API resource name' }),
  service: t.String({ example: 'shopify', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const UpdateEcommerceOrderResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'update', description: 'Operation performed' }),
  resource: t.String({ example: 'orders', description: 'Unified API resource name' }),
  service: t.String({ example: 'shopify', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const UpdateProductResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'update', description: 'Operation performed' }),
  resource: t.String({ example: 'products', description: 'Unified API resource name' }),
  service: t.String({ example: 'shopify', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const WebsiteSchema = t.Object(
  {
    id: t.Optional(t.Union([t.String({ example: '12345' }), t.Null()])),
    type: t.Optional(
      t.UnionEnum(['primary', 'secondary', 'work', 'personal', 'other'], {
        example: 'primary',
        default: undefined,
      }),
    ),
    url: t.String({ minLength: 1, example: 'http://example.com' }),
  },
  { additionalProperties: false },
)
