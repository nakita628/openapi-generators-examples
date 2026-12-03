import { t } from 'elysia'

export const ActiveSchema = t.Union([t.Boolean({ example: true, title: 'Is active' }), t.Null()])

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

export const AvailableSchema = t.Union([t.Boolean({ example: true, title: 'Available' }), t.Null()])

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

export const CreateItemResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'add', description: 'Operation performed' }),
  resource: t.String({ example: 'Items', description: 'Unified API resource name' }),
  service: t.String({ example: 'square', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const CreateLocationResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'add', description: 'Operation performed' }),
  resource: t.String({ example: 'Locations', description: 'Unified API resource name' }),
  service: t.String({ example: 'square', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const CreateMerchantResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'add', description: 'Operation performed' }),
  resource: t.String({ example: 'Merchants', description: 'Unified API resource name' }),
  service: t.String({ example: 'square', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const CreateModifierGroupResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'add', description: 'Operation performed' }),
  resource: t.String({ example: 'ModifierGroups', description: 'Unified API resource name' }),
  service: t.String({ example: 'square', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const CreateModifierResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'add', description: 'Operation performed' }),
  resource: t.String({ example: 'Modifiers', description: 'Unified API resource name' }),
  service: t.String({ example: 'square', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const CreateOrderResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'add', description: 'Operation performed' }),
  resource: t.String({ example: 'orders', description: 'Unified API resource name' }),
  service: t.String({ example: 'clover', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const CreateOrderTypeResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'add', description: 'Operation performed' }),
  resource: t.String({ example: 'OrderTypes', description: 'Unified API resource name' }),
  service: t.String({ example: 'clover', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const CreatePosPaymentResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'add', description: 'Operation performed' }),
  resource: t.String({ example: 'PosPayments', description: 'Unified API resource name' }),
  service: t.String({ example: 'square', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const CreateTenderResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'add', description: 'Operation performed' }),
  resource: t.String({ example: 'Tenders', description: 'Unified API resource name' }),
  service: t.String({ example: 'clover', description: 'Apideck ID of service provider' }),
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

export const DeleteItemResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'delete', description: 'Operation performed' }),
  resource: t.String({ example: 'Items', description: 'Unified API resource name' }),
  service: t.String({ example: 'square', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const DeleteLocationResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'delete', description: 'Operation performed' }),
  resource: t.String({ example: 'Locations', description: 'Unified API resource name' }),
  service: t.String({ example: 'square', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const DeleteMerchantResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'delete', description: 'Operation performed' }),
  resource: t.String({ example: 'Merchants', description: 'Unified API resource name' }),
  service: t.String({ example: 'square', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const DeleteModifierGroupResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'delete', description: 'Operation performed' }),
  resource: t.String({ example: 'ModifierGroups', description: 'Unified API resource name' }),
  service: t.String({ example: 'square', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const DeleteModifierResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'delete', description: 'Operation performed' }),
  resource: t.String({ example: 'Modifiers', description: 'Unified API resource name' }),
  service: t.String({ example: 'square', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const DeleteOrderResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'delete', description: 'Operation performed' }),
  resource: t.String({ example: 'orders', description: 'Unified API resource name' }),
  service: t.String({ example: 'clover', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const DeleteOrderTypeResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'delete', description: 'Operation performed' }),
  resource: t.String({ example: 'OrderTypes', description: 'Unified API resource name' }),
  service: t.String({ example: 'clover', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const DeletePosPaymentResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'delete', description: 'Operation performed' }),
  resource: t.String({ example: 'PosPayments', description: 'Unified API resource name' }),
  service: t.String({ example: 'square', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const DeleteTenderResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'delete', description: 'Operation performed' }),
  resource: t.String({ example: 'Tenders', description: 'Unified API resource name' }),
  service: t.String({ example: 'clover', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const DeletedSchema = t.Union([t.Boolean({ example: true, title: 'Deleted' }), t.Null()])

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

export const IdSchema = t.String({
  example: '12345',
  title: 'ID',
  description: 'A unique identifier for an object.',
  readOnly: true,
})

export const HiddenSchema = t.Union([t.Boolean({ example: true, title: 'Hidden' }), t.Null()])

export const IdempotencyKeySchema = t.String({
  maxLength: 45,
  example: 'random_string',
  description:
    'A value you specify that uniquely identifies this request among requests you have sent.',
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

export const SequenceSchema = t.Union([t.Number({ example: 1, title: 'Sequence' }), t.Null()])

export const ItemSchema = t.Object(
  {
    abbreviation: t.Optional(t.String({ example: 'Ch', title: 'Abbreviation' })),
    absent_at_location_ids: t.Optional(
      t.Array(t.String(), {
        example: ['12345', '67890'],
        description:
          'A list of locations where the object is not present, even if present_at_all_locations is true. This can include locations that are deactivated.',
      }),
    ),
    available: t.Optional(AvailableSchema),
    available_for_pickup: t.Optional(
      t.Boolean({
        example: false,
        title: "If true, the item can be added to pickup orders from the merchant's online store.",
      }),
    ),
    available_online: t.Optional(
      t.Boolean({
        example: false,
        title:
          "If true, the item can be added to shipping orders from the merchant's online store.",
      }),
    ),
    categories: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(IdSchema),
          image_ids: t.Optional(t.Array(IdSchema)),
          name: t.Optional(t.String()),
        }),
        {
          example: [{ id: '12345', image_ids: ['12345', '67890'], name: 'Food' }],
          title: 'Categories',
        },
      ),
    ),
    code: t.Optional(
      t.String({ example: '11910345', title: 'SKU', description: 'Product code, e.g. UPC or EAN' }),
    ),
    cost: t.Optional(t.Number({ example: 2, title: 'Cost' })),
    created_at: t.Optional(CreatedAtSchema),
    created_by: t.Optional(CreatedBySchema),
    deleted: t.Optional(DeletedSchema),
    description: t.Optional(t.String({ example: 'Hot Chocolate', title: 'Description' })),
    hidden: t.Optional(HiddenSchema),
    id: t.Optional(t.String({ example: '#cocoa' })),
    idempotency_key: t.Optional(IdempotencyKeySchema),
    modifier_groups: t.Optional(
      t.Array(t.Object({ id: t.Optional(IdSchema) }), {
        example: [{ id: '12345' }],
        title: 'Variations',
      }),
    ),
    name: t.String({ example: 'Cocoa', title: 'Name' }),
    options: t.Optional(
      t.Array(
        t.Object({
          attribute_id: t.Optional(t.String({ example: '12345', title: 'Attribute ID' })),
          id: t.Optional(t.String({ example: '12345' })),
          name: t.Optional(t.String({ example: 'Option 1', title: 'Name' })),
        }),
        { description: "List of options pertaining to this item's attribute variation" },
      ),
    ),
    present_at_all_locations: t.Optional(
      t.Boolean({ example: false, title: 'Present at all locations' }),
    ),
    price_amount: t.Optional(t.Number({ example: 10, title: 'Price amount' })),
    price_currency: t.Optional(CurrencySchema),
    pricing_type: t.Optional(
      t.UnionEnum(['fixed', 'variable', 'per_unit', 'other'], {
        example: 'fixed',
        title: 'Pricing type',
        default: undefined,
      }),
    ),
    product_type: t.Optional(
      t.UnionEnum(['regular', 'other'], {
        example: 'regular',
        title: 'Product type',
        default: undefined,
      }),
    ),
    sku: t.Optional(
      t.String({ example: '11910345', title: 'SKU', description: 'SKU of the item' }),
    ),
    tax_ids: t.Optional(
      t.Array(t.String(), {
        example: ['12345', '67890'],
        title: 'Tax IDs',
        description: 'A list of Tax IDs for the product.',
      }),
    ),
    updated_at: t.Optional(UpdatedAtSchema),
    updated_by: t.Optional(UpdatedBySchema),
    variations: t.Optional(
      t.Array(
        t.Object({
          created_at: t.Optional(CreatedAtSchema),
          id: t.Optional(IdSchema),
          item_id: t.Optional(IdSchema),
          name: t.Optional(t.String({ example: 'Variation', title: 'Name' })),
          present_at_all_locations: t.Optional(
            t.Boolean({ example: false, title: 'Present at all locations' }),
          ),
          price_amount: t.Optional(t.Number({ example: 10, title: 'Price amount' })),
          price_currency: t.Optional(CurrencySchema),
          pricing_type: t.Optional(
            t.UnionEnum(['fixed', 'variable', 'other'], {
              example: 'fixed',
              title: 'Pricing type',
              default: undefined,
            }),
          ),
          sequence: t.Optional(SequenceSchema),
          sku: t.Optional(t.String({ example: '11910345', title: 'SKU' })),
          stockable: t.Optional(t.Boolean({ example: false, title: 'Stockable' })),
          updated_at: t.Optional(UpdatedAtSchema),
          version: t.Optional(UpdatedBySchema),
        }),
        {
          example: [
            {
              id: '12345',
              image_ids: ['12345', '67890'],
              item_id: '12345',
              name: 'Food',
              price_amount: 10,
              price_currency: 'USD',
              pricing_type: 'fixed',
              sequence: 0,
              sku: '11910345',
            },
          ],
          title: 'Variations',
        },
      ),
    ),
    version: t.Optional(UpdatedBySchema),
  },
  { additionalProperties: false },
)

export const GetItemResponseSchema = t.Object({
  data: ItemSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'Items', description: 'Unified API resource name' }),
  service: t.String({ example: 'square', description: 'Apideck ID of service provider' }),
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

export const GetItemsResponseSchema = t.Object({
  data: t.Array(ItemSchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  operation: t.String({ example: 'all', description: 'Operation performed' }),
  resource: t.String({ example: 'Items', description: 'Unified API resource name' }),
  service: t.String({ example: 'square', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const LocationSchema = t.Object(
  {
    address: t.Optional(AddressSchema),
    business_name: t.Optional(
      t.Union([
        t.String({
          example: 'Dunkin Donuts LLC',
          title: 'name',
          description: 'The business name of the location',
        }),
        t.Null(),
      ]),
    ),
    created_at: t.Optional(CreatedAtSchema),
    created_by: t.Optional(CreatedBySchema),
    currency: t.Optional(CurrencySchema),
    id: t.Optional(IdSchema),
    merchant_id: t.Optional(t.String({ example: '12345' })),
    name: t.Optional(
      t.Union([
        t.String({
          example: 'Dunkin Donuts',
          title: 'name',
          description: 'The name of the location',
        }),
        t.Null(),
      ]),
    ),
    status: t.Optional(
      t.Union([
        t.UnionEnum(['active', 'inactive', 'other'], {
          example: 'active',
          title: 'Status',
          description: 'Status of this location.',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    updated_at: t.Optional(UpdatedAtSchema),
    updated_by: t.Optional(UpdatedBySchema),
  },
  { additionalProperties: false },
)

export const GetLocationResponseSchema = t.Object({
  data: LocationSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'Locations', description: 'Unified API resource name' }),
  service: t.String({ example: 'square', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetLocationsResponseSchema = t.Object({
  data: t.Array(LocationSchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  operation: t.String({ example: 'all', description: 'Operation performed' }),
  resource: t.String({ example: 'Locations', description: 'Unified API resource name' }),
  service: t.String({ example: 'square', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const ServiceChargeSchema = t.Object({
  active: t.Optional(ActiveSchema),
  amount: t.Optional(t.Number({ example: 27500, title: 'Amount (in cents)' })),
  currency: t.Optional(CurrencySchema),
  id: t.Optional(IdSchema),
  name: t.Optional(
    t.String({ example: 'Charge for delivery', description: 'Service charge name' }),
  ),
  percentage: t.Optional(
    t.Number({
      example: 12.5,
      description:
        'Service charge percentage. Use this field to calculate the amount of the service charge. Pass a percentage and amount at the same time.',
    }),
  ),
  type: t.Optional(
    t.UnionEnum(['auto_gratuity', 'custom'], {
      description: 'The type of the service charge.',
      default: undefined,
    }),
  ),
})

export const MerchantSchema = t.Object(
  {
    address: t.Optional(AddressSchema),
    created_at: t.Optional(CreatedAtSchema),
    created_by: t.Optional(CreatedBySchema),
    currency: t.Optional(CurrencySchema),
    id: t.Optional(IdSchema),
    language: t.Optional(
      t.Union([
        t.String({
          example: 'EN',
          description: 'language code according to ISO 639-1. For the United States - EN',
        }),
        t.Null(),
      ]),
    ),
    main_location_id: t.Optional(
      t.Union([
        t.String({
          example: '12345',
          title: 'Main location ID',
          description: 'The main location ID of the merchant',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({
          example: 'Dunkin Donuts',
          title: 'name',
          description: 'The name of the merchant',
        }),
        t.Null(),
      ]),
    ),
    owner_id: t.Optional(t.String({ example: '12345', title: 'Owner ID' })),
    service_charges: t.Optional(t.Array(ServiceChargeSchema)),
    status: t.Optional(
      t.Union([
        t.UnionEnum(['active', 'inactive', 'other'], {
          example: 'active',
          title: 'Status',
          description: 'Status of this merchant.',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    updated_at: t.Optional(UpdatedAtSchema),
    updated_by: t.Optional(UpdatedBySchema),
  },
  { additionalProperties: false },
)

export const GetMerchantResponseSchema = t.Object({
  data: MerchantSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'Merchants', description: 'Unified API resource name' }),
  service: t.String({ example: 'square', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetMerchantsResponseSchema = t.Object({
  data: t.Array(MerchantSchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  operation: t.String({ example: 'all', description: 'Operation performed' }),
  resource: t.String({ example: 'Merchants', description: 'Unified API resource name' }),
  service: t.String({ example: 'square', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const ModifierGroupSchema = t.Object(
  {
    alternate_name: t.Optional(t.String({ example: 'Modifier New', title: 'Alternate name' })),
    created_at: t.Optional(CreatedAtSchema),
    created_by: t.Optional(CreatedBySchema),
    deleted: t.Optional(DeletedSchema),
    id: t.Optional(IdSchema),
    maximum_allowed: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 5, title: 'Maximum allowed' }),
    ),
    minimum_required: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 1, title: 'Minimum required' }),
    ),
    modifiers: t.Optional(
      t.Array(
        t.Object({
          alternate_name: t.Optional(
            t.String({ example: 'Modifier New', title: 'Alternate name' }),
          ),
          available: t.Optional(AvailableSchema),
          currency: t.Optional(CurrencySchema),
          id: t.Optional(t.String({ example: '12345', title: 'ID' })),
          name: t.Optional(t.String({ example: 'Modifier', title: 'Name' })),
          price_amount: t.Optional(t.Number({ example: 10, title: 'Price amount' })),
        }),
      ),
    ),
    name: t.Optional(t.String({ example: 'Modifier', title: 'Name' })),
    present_at_all_locations: t.Optional(
      t.Boolean({ example: false, title: 'Present at all locations' }),
    ),
    row_version: t.Optional(RowVersionSchema),
    selection_type: t.Optional(
      t.UnionEnum(['single', 'multiple'], {
        example: 'single',
        title:
          'Indicates whether multiple options from the modifier group can be applied to a single or multiple modifiers',
        default: undefined,
      }),
    ),
    updated_at: t.Optional(UpdatedAtSchema),
    updated_by: t.Optional(UpdatedBySchema),
  },
  { additionalProperties: false },
)

export const GetModifierGroupResponseSchema = t.Object({
  data: ModifierGroupSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'ModifierGroups', description: 'Unified API resource name' }),
  service: t.String({ example: 'square', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetModifierGroupsResponseSchema = t.Object({
  data: t.Array(ModifierGroupSchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  operation: t.String({ example: 'all', description: 'Operation performed' }),
  resource: t.String({ example: 'ModifierGroups', description: 'Unified API resource name' }),
  service: t.String({ example: 'square', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const ModifierSchema = t.Object(
  {
    alternate_name: t.Optional(t.String({ example: 'Modifier New', title: 'Alternate name' })),
    available: t.Optional(AvailableSchema),
    created_at: t.Optional(CreatedAtSchema),
    created_by: t.Optional(CreatedBySchema),
    currency: t.Optional(CurrencySchema),
    id: t.Optional(IdSchema),
    idempotency_key: t.Optional(IdempotencyKeySchema),
    modifier_group_id: t.String({ example: '123', title: 'Modifier group ID' }),
    name: t.String({ example: 'Modifier', title: 'Name' }),
    price_amount: t.Optional(t.Number({ example: 10, title: 'Price amount' })),
    updated_at: t.Optional(UpdatedAtSchema),
    updated_by: t.Optional(UpdatedBySchema),
  },
  { additionalProperties: false },
)

export const GetModifierResponseSchema = t.Object({
  data: ModifierSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'Modifiers', description: 'Unified API resource name' }),
  service: t.String({ example: 'square', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetModifiersResponseSchema = t.Object({
  data: t.Array(ModifierSchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  operation: t.String({ example: 'all', description: 'Operation performed' }),
  resource: t.String({ example: 'Modifiers', description: 'Unified API resource name' }),
  service: t.String({ example: 'square', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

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

export const QuantitySchema = t.Union([t.Number({ example: 1, title: 'Quantity' }), t.Null()])

export const UnitPriceSchema = t.Union([
  t.Number({ example: 27500.5, title: 'Unit price' }),
  t.Null(),
])

export const ServiceChargesSchema = t.Array(ServiceChargeSchema, {
  description: 'Optional service charges or gratuity tip applied to the order.',
})

export const PercentageSchema = t.Number({ example: 15, title: 'Percentage' })

export const VersionSchema = t.Union([
  t.String({ example: '230320320320', title: 'Version' }),
  t.Null(),
])

export const PaymentCardSchema = t.Union([
  t.Object(
    {
      billing_address: t.Optional(AddressSchema),
      bin: t.Optional(
        t.Union([
          t.String({
            example: '41111',
            description:
              'The first six digits of the card number, known as the Bank Identification Number (BIN).',
          }),
          t.Null(),
        ]),
      ),
      card_brand: t.Optional(
        t.Union([
          t.UnionEnum(
            [
              'visa',
              'mastercard',
              'amex',
              'discover',
              'discover-diners',
              'jcb',
              'china-unionpay',
              'square-gift-card',
              'square-capital-card',
              'interac',
              'eftpos',
              'felica',
              'ebt',
              'other',
            ],
            {
              description:
                'The first six digits of the card number, known as the Bank Identification Number (BIN).',
              default: undefined,
            },
          ),
          t.Null(),
        ]),
      ),
      card_type: t.Optional(
        t.Union([
          t.UnionEnum(['credit', 'debit', 'prepaid', 'other'], {
            example: 'credit',
            default: undefined,
          }),
          t.Null(),
        ]),
      ),
      cardholder_name: t.Optional(t.Union([t.String({ example: 'John Doe' }), t.Null()])),
      customer_id: t.Optional(t.Union([t.String({ example: '12345' }), t.Null()])),
      enabled: t.Optional(
        t.Union([
          t.Boolean({
            example: true,
            description: 'Indicates whether or not a card can be used for payments.',
          }),
          t.Null(),
        ]),
      ),
      exp_month: t.Optional(
        t.Union([
          t.Integer({
            minimum: 1,
            maximum: 12,
            example: 1,
            description:
              'The expiration month of the associated card as an integer between 1 and 12.',
          }),
          t.Null(),
        ]),
      ),
      exp_year: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            example: 2022,
            description: "The four-digit year of the card's expiration date.",
          }),
          t.Null(),
        ]),
      ),
      fingerprint: t.Optional(
        t.Union([
          t.String({
            example:
              ' Intended as a POS-assigned identifier, based on the card number, to identify the card across multiple locations within a single application.',
          }),
          t.Null(),
        ]),
      ),
      id: t.Optional(IdSchema),
      last_4: t.Optional(
        t.Union([t.String({ example: 'The last 4 digits of the card number.' }), t.Null()]),
      ),
      merchant_id: t.Optional(t.String({ example: '12345' })),
      prepaid_type: t.Optional(
        t.Union([
          t.UnionEnum(['non-prepaid', 'prepaid', 'unknown'], {
            example: 'prepaid',
            default: undefined,
          }),
          t.Null(),
        ]),
      ),
      reference_id: t.Optional(
        t.Union([
          t.String({
            example: 'card-001',
            title: 'Reference ID',
            description:
              'An optional user-defined reference ID that associates this record with another entity in an external system. For example, a customer ID from an external customer management system.',
          }),
          t.Null(),
        ]),
      ),
      version: t.Optional(VersionSchema),
    },
    { additionalProperties: false, description: "A card's non-confidential details." },
  ),
  t.Null(),
])

export const OrderSchema = t.Object(
  {
    closed_date: t.Optional(t.Union([t.Date({ example: '2022-08-13' }), t.Null()])),
    created_at: t.Optional(CreatedAtSchema),
    created_by: t.Optional(CreatedBySchema),
    currency: t.Optional(CurrencySchema),
    customer_id: t.Optional(t.String({ example: '12345' })),
    customers: t.Optional(
      t.Array(
        t.Object({
          emails: t.Optional(t.Array(EmailSchema)),
          first_name: t.Optional(t.Union([t.String({ example: 'Elon' }), t.Null()])),
          id: t.Optional(t.String({ example: '12345', title: 'Customer ID' })),
          last_name: t.Optional(t.Union([t.String({ example: 'Musk' }), t.Null()])),
          middle_name: t.Optional(t.Union([t.String({ example: 'D.' }), t.Null()])),
          phone_numbers: t.Optional(t.Array(PhoneNumberSchema)),
        }),
      ),
    ),
    discounts: t.Optional(
      t.Array(
        t.Object({
          amount: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 27500, title: 'Amount (in cents)' }),
          ),
          currency: t.Optional(CurrencySchema),
          id: t.Optional(IdSchema),
          name: t.Optional(t.String({ example: '10% off' })),
          product_id: t.Optional(IdSchema),
          scope: t.Optional(
            t.UnionEnum(['order', 'line_item'], { example: 'order', default: undefined }),
          ),
          type: t.Optional(
            t.UnionEnum(['percentage', 'flat_fee'], { example: 'percentage', default: undefined }),
          ),
        }),
      ),
    ),
    employee_id: t.Optional(t.String({ example: '12345' })),
    fulfillments: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String({ example: '12345' })),
          pickup_details: t.Optional(
            t.Object({
              accepted_at: t.ReadonlyOptional(
                t.Union([
                  t.Date({
                    example: '2020-09-30T07:43:32.000Z',
                    title: 'Accepted at (timestamp)',
                    readOnly: true,
                  }),
                  t.Null(),
                ]),
              ),
              auto_complete_duration: t.Optional(
                t.Union([
                  t.String({
                    example: 'P1W3D',
                    description:
                      "The duration of time after which an open and accepted pickup fulfillment is automatically moved to the COMPLETED state. The duration must be in RFC 3339 format (for example, 'P1W3D').",
                  }),
                  t.Null(),
                ]),
              ),
              cancel_reason: t.Optional(
                t.Union([
                  t.String({
                    example: 'Not hungry',
                    description: 'A description of why the pickup was canceled.',
                  }),
                  t.Null(),
                ]),
              ),
              canceled_at: t.Optional(
                t.Date({
                  example: '2016-09-04T23:59:33.123Z',
                  description:
                    'Indicating when the fulfillment was canceled. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                }),
              ),
              curbside_pickup_details: t.Optional(
                t.Object(
                  {
                    buyer_arrived_at: t.Optional(
                      t.Date({
                        example: '2016-09-04T23:59:33.123Z',
                        description:
                          'Indicating when the buyer arrived and is waiting for pickup. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                      }),
                    ),
                    curbside_details: t.Optional(
                      t.String({
                        maxLength: 250,
                        description:
                          'Specific details for curbside pickup, such as parking number and vehicle model.',
                      }),
                    ),
                  },
                  { description: 'Specific details for curbside pickup.' },
                ),
              ),
              expired_at: t.Optional(
                t.Date({
                  example: '2016-09-04T23:59:33.123Z',
                  description:
                    'Indicating when the fulfillment expired. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                }),
              ),
              expires_at: t.Optional(
                t.Date({
                  example: '2016-09-04T23:59:33.123Z',
                  description:
                    'Indicating when this fulfillment expires if it is not accepted. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z"). The expiration time can only be set up to 7 days in the future.\nIf `expires_at` is not set, this pickup fulfillment is automatically accepted when \nplaced.',
                }),
              ),
              is_curbside_pickup: t.Optional(
                t.Boolean({
                  description:
                    'If set to `true`, indicates that this pickup order is for curbside pickup, not in-store pickup.',
                }),
              ),
              note: t.Optional(
                t.String({
                  example: 'Pickup in the back.',
                  description:
                    'A note meant to provide additional instructions about the pickup\nfulfillment displayed in the Square Point of Sale application and set by the API.',
                }),
              ),
              picked_up_at: t.Optional(
                t.Date({
                  example: '2016-09-04T23:59:33.123Z',
                  description:
                    'Indicating when the fulfillment was picked up by the recipient. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                }),
              ),
              pickup_at: t.Optional(
                t.Date({
                  example: '2016-09-04T23:59:33.123Z',
                  description:
                    'The timestamp that represents the start of the pickup window. Must be in RFC 3339 timestamp format, e.g., \n"2016-09-04T23:59:33.123Z".\n\nFor fulfillments with the schedule type `ASAP`, this is automatically set\nto the current time plus the expected duration to prepare the fulfillment.',
                }),
              ),
              pickup_window_duration: t.Optional(
                t.String({
                  example: 'P1W3D',
                  description:
                    'The window of time in which the order should be picked up after the `pickup_at` timestamp.\nMust be in RFC 3339 duration format, e.g., "P1W3D". Can be used as an\ninformational guideline for merchants.',
                }),
              ),
              placed_at: t.Optional(
                t.Date({
                  example: '2016-09-04T23:59:33.123Z',
                  description:
                    'Indicating when the fulfillment was placed. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                }),
              ),
              prep_time_duration: t.Optional(
                t.String({
                  example: 'P1W3D',
                  description:
                    'The duration of time it takes to prepare this fulfillment.\nThe duration must be in RFC 3339 format (for example, "P1W3D").',
                }),
              ),
              ready_at: t.Optional(
                t.Date({
                  example: '2016-09-04T23:59:33.123Z',
                  description:
                    'Indicating when the fulfillment is marked as ready for pickup. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                }),
              ),
              recipient: t.Optional(
                t.Object({
                  address: t.Optional(AddressSchema),
                  customer_id: t.Optional(t.String({ example: '12345' })),
                  display_name: t.Optional(
                    t.String({ example: 'Elon Musk', title: 'Display name' }),
                  ),
                  email: t.Optional(EmailSchema),
                  phone_number: t.Optional(PhoneNumberSchema),
                }),
              ),
              rejected_at: t.Optional(
                t.Date({
                  example: '2016-09-04T23:59:33.123Z',
                  description:
                    'Indicating when the fulfillment was rejected. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                }),
              ),
              schedule_type: t.Optional(
                t.Literal('scheduled', {
                  description: 'The schedule type of the pickup fulfillment.',
                }),
              ),
            }),
          ),
          shipment_details: t.Optional(t.Object({})),
          status: t.Optional(
            t.UnionEnum(
              ['proposed', 'reserved', 'prepared', 'completed', 'cancelled', 'failed', 'other'],
              {
                title: 'Fulfillment status',
                description: 'The state of the fulfillment.',
                default: undefined,
              },
            ),
          ),
          type: t.Optional(
            t.UnionEnum(['pickup', 'shipment'], { example: 'shipment', default: undefined }),
          ),
        }),
      ),
    ),
    id: t.Optional(IdSchema),
    idempotency_key: t.Optional(IdempotencyKeySchema),
    line_items: t.Optional(
      t.Array(
        t.Object({
          applied_discounts: t.Optional(
            t.Array(
              t.Object({
                amount: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 27500,
                    title: 'Amount (in cents)',
                  }),
                ),
                currency: t.Optional(CurrencySchema),
                discount_id: t.Optional(t.String({ example: '12345' })),
                id: t.Optional(IdSchema),
              }),
            ),
          ),
          applied_taxes: t.Optional(
            t.Array(
              t.Object({
                amount: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 27500,
                    title: 'Amount (in cents)',
                  }),
                ),
                currency: t.Optional(CurrencySchema),
                id: t.Optional(IdSchema),
                tax_id: t.Optional(t.String({ example: 'sales-tax' })),
              }),
            ),
          ),
          id: t.Optional(IdSchema),
          item: t.Optional(t.Object({ id: t.Optional(IdSchema) })),
          modifiers: t.Optional(
            t.Array(
              t.Object({
                alternate_name: t.Optional(
                  t.String({ example: 'Modifier New', title: 'Alternate name' }),
                ),
                amount: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 27500,
                    title: 'Amount (in cents)',
                  }),
                ),
                currency: t.Optional(CurrencySchema),
                id: t.Optional(t.String({ example: '12345' })),
                modifier_group_id: t.Optional(
                  t.String({ example: '123', title: 'Modifier group ID' }),
                ),
                name: t.Optional(t.String({ example: 'New York Strip Steak - no cheese' })),
              }),
              {
                description:
                  'Customizable options – toppings, add-ons, or special requests – create item modifiers. Modifiers that are applied to items will display on your customers’ digital receipts',
              },
            ),
          ),
          name: t.Optional(t.String({ example: 'New York Strip Steak' })),
          quantity: t.Optional(QuantitySchema),
          total_amount: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                example: 27500,
                title: 'Total amount (in cents)',
              }),
              t.Null(),
            ]),
          ),
          total_discount: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                example: 3000,
                title: 'Total discount amount (in cents)',
              }),
              t.Null(),
            ]),
          ),
          total_tax: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                example: 2000,
                title: 'Tax amount (in cents)',
              }),
              t.Null(),
            ]),
          ),
          unit_price: t.Optional(UnitPriceSchema),
        }),
      ),
    ),
    location_id: t.String({ example: '12345' }),
    merchant_id: t.String({ example: '12345' }),
    note: t.Optional(
      t.String({
        title: 'Note',
        description:
          'A note with information about this order, may be printed on the order receipt and displayed in apps',
      }),
    ),
    order_date: t.Optional(t.Union([t.Date({ example: '2022-08-12' }), t.Null()])),
    order_number: t.Optional(t.String({ example: '1F' })),
    order_type_id: t.Optional(t.String({ example: '12345' })),
    payment_status: t.Optional(
      t.UnionEnum(
        ['open', 'paid', 'refunded', 'credited', 'partially_paid', 'partially_refunded', 'unknown'],
        {
          example: 'open',
          title: 'PosPayment status',
          description: 'Is this order paid or not?',
          default: undefined,
        },
      ),
    ),
    payments: t.Optional(
      t.Array(
        t.Object({
          amount: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 27500, title: 'Amount (in cents)' }),
          ),
          currency: t.Optional(CurrencySchema),
          id: t.Optional(IdSchema),
        }),
      ),
    ),
    reference_id: t.Optional(
      t.Union([
        t.String({
          example: 'my-order-001',
          title: 'Reference ID',
          description:
            'An optional user-defined reference ID that associates this record with another entity in an external system. For example, a customer ID from an external customer management system.',
        }),
        t.Null(),
      ]),
    ),
    refunded: t.Optional(t.Boolean({ example: false })),
    refunds: t.Optional(
      t.Array(
        t.Object({
          amount: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 27500, title: 'Amount (in cents)' }),
          ),
          currency: t.Optional(CurrencySchema),
          id: t.Optional(IdSchema),
          location_id: t.Optional(IdSchema),
          reason: t.Optional(t.String({ example: 'The reason for the refund being issued.' })),
          status: t.Optional(
            t.UnionEnum(['pending', 'approved', 'rejected', 'failed'], { default: undefined }),
          ),
          tender_id: t.Optional(IdSchema),
          transaction_id: t.Optional(IdSchema),
        }),
      ),
    ),
    seat: t.Optional(t.String({ example: '23F' })),
    service_charges: t.Optional(ServiceChargesSchema),
    source: t.ReadonlyOptional(
      t.Union([
        t.UnionEnum(
          ['in-store', 'online', 'opt', 'api', 'kiosk', 'caller-id', 'google', 'invoice'],
          {
            example: 'api',
            description: 'Source of order. Indicates the way that the order was placed.',
            readOnly: true,
            default: undefined,
          },
        ),
        t.Null(),
      ]),
    ),
    status: t.Optional(
      t.UnionEnum(['open', 'draft', 'delivered', 'delayed', 'voided', 'completed', 'hidden'], {
        example: 'open',
        title: 'Status',
        description:
          "Order status. Clover specific: If no value is set, the status defaults to hidden, which indicates a hidden order. A hidden order is not displayed in user interfaces and can only be retrieved by its id. When creating an order via the REST API the value must be manually set to 'open'. More info [https://docs.clover.com/reference/orderupdateorder]()",
        default: undefined,
      }),
    ),
    table: t.Optional(t.String({ example: '1F' })),
    taxes: t.Optional(
      t.Array(
        t.Object({
          amount: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 27500, title: 'Amount (in cents)' }),
          ),
          auto_applied: t.Optional(
            t.Boolean({
              example: true,
              description:
                'Square-only: Determines whether the tax was automatically applied to the order based on the catalog configuration. For an example, see Automatically Apply Taxes to an Order. [https://developer.squareup.com/docs/orders-api/apply-taxes-and-discounts/auto-apply-taxes]()',
            }),
          ),
          currency: t.Optional(CurrencySchema),
          id: t.Optional(t.String({ example: 'state-sales-tax' })),
          name: t.Optional(
            t.String({ example: 'State Sales Tax', description: "The tax's name." }),
          ),
          percentage: t.Optional(PercentageSchema),
          scope: t.Optional(t.UnionEnum(['order', 'line_item'], { default: undefined })),
          type: t.Optional(
            t.UnionEnum(['unknown', 'additive', 'inclusive'], { default: undefined }),
          ),
        }),
      ),
    ),
    tenders: t.Optional(
      t.Array(
        t.Object({
          amount: t.Optional(t.Number({ example: 27500, title: 'Amount (in cents)' })),
          buyer_tendered_cash_amount: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                example: 27500,
                description:
                  'The amount (in cents) of cash tendered by the buyer. Only applicable when the tender type is cash.',
              }),
              t.Null(),
            ]),
          ),
          card: t.Optional(PaymentCardSchema),
          card_entry_method: t.Optional(
            t.Union([
              t.UnionEnum(['evm', 'swiped', 'keyed', 'on-file', 'contactless'], {
                example: 'swiped',
                description:
                  'The entry method of the card. Only applicable when the tender type is card.',
                default: undefined,
              }),
              t.Null(),
            ]),
          ),
          card_status: t.Optional(
            t.Union([
              t.UnionEnum(['authorized', 'captured', 'failed', 'voided'], {
                example: 'authorized',
                description:
                  'The status of the card. Only applicable when the tender type is card.',
                default: undefined,
              }),
              t.Null(),
            ]),
          ),
          change_back_cash_amount: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                example: 27500,
                description:
                  'The amount (in cents) of cash returned to the buyer. Only applicable when the tender type is cash.',
              }),
              t.Null(),
            ]),
          ),
          currency: t.Optional(CurrencySchema),
          id: t.Optional(IdSchema),
          location_id: t.Optional(IdSchema),
          name: t.Optional(t.String({ example: '10% off' })),
          note: t.Optional(
            t.String({
              example: 'An optional note associated with the tender at the time of payment.',
              title: 'Note',
            }),
          ),
          payment_id: t.Optional(IdSchema),
          percentage: t.Optional(t.Number({ example: 10, title: 'Percentage' })),
          total_amount: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                example: 27.5,
                title: 'Total amount (in cents)',
              }),
              t.Null(),
            ]),
          ),
          total_discount: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                example: 3,
                title: 'Total discount (in cents)',
              }),
              t.Null(),
            ]),
          ),
          total_processing_fee: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                example: 0,
                title: 'Total processing fee (in cents)',
              }),
              t.Null(),
            ]),
          ),
          total_refund: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                example: 0,
                title: 'Total refund (in cents)',
              }),
              t.Null(),
            ]),
          ),
          total_service_charge: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                example: 0,
                title: 'Total service charge (in cents)',
              }),
              t.Null(),
            ]),
          ),
          total_tax: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                example: 2.75,
                title: 'Total tax (in cents)',
              }),
              t.Null(),
            ]),
          ),
          total_tip: t.Optional(
            t.Union([
              t.Integer({ maximum: 9007199254740991, example: 7, title: 'Total tax (in cents)' }),
              t.Null(),
            ]),
          ),
          transaction_id: t.Optional(IdSchema),
          type: t.Optional(
            t.UnionEnum(['cash', 'card', 'other'], { example: 'cash', default: undefined }),
          ),
        }),
      ),
    ),
    title: t.Optional(t.String({ title: 'Title' })),
    total_amount: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, example: 275, title: 'Total amount (in cents)' }),
        t.Null(),
      ]),
    ),
    total_discount: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, example: 300, title: 'Total discount (in cents)' }),
        t.Null(),
      ]),
    ),
    total_refund: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, example: 0, title: 'Total refund (in cents)' }),
        t.Null(),
      ]),
    ),
    total_service_charge: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 0,
          title: 'Total service charge (in cents)',
        }),
        t.Null(),
      ]),
    ),
    total_tax: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, example: 275, title: 'Total tax (in cents)' }),
        t.Null(),
      ]),
    ),
    total_tip: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, example: 700, title: 'Total tax (in cents)' }),
        t.Null(),
      ]),
    ),
    updated_at: t.Optional(UpdatedAtSchema),
    updated_by: t.Optional(UpdatedBySchema),
    version: t.Optional(VersionSchema),
    voided: t.Optional(t.Boolean({ example: false })),
    voided_at: t.ReadonlyOptional(
      t.Date({
        example: '2020-09-30T07:43:32.000Z',
        title: 'Updated at (timestamp)',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false },
)

export const GetOrderResponseSchema = t.Object({
  data: OrderSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'orders', description: 'Unified API resource name' }),
  service: t.String({ example: 'clover', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const OrderTypeSchema = t.Object(
  {
    created_at: t.Optional(CreatedAtSchema),
    created_by: t.Optional(CreatedBySchema),
    default: t.Optional(t.Boolean({ example: true, title: 'Default' })),
    id: t.Optional(IdSchema),
    name: t.Optional(t.String({ example: 'Default order type', title: 'Order type name' })),
    updated_at: t.Optional(UpdatedAtSchema),
    updated_by: t.Optional(UpdatedBySchema),
  },
  { additionalProperties: false },
)

export const GetOrderTypeResponseSchema = t.Object({
  data: OrderTypeSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'OrderTypes', description: 'Unified API resource name' }),
  service: t.String({ example: 'clover', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetOrderTypesResponseSchema = t.Object({
  data: t.Array(OrderTypeSchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  operation: t.String({ example: 'all', description: 'Operation performed' }),
  resource: t.String({ example: 'OrderTypes', description: 'Unified API resource name' }),
  service: t.String({ example: 'clover', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetOrdersResponseSchema = t.Object({
  data: t.Array(OrderSchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  operation: t.String({ example: 'all', description: 'Operation performed' }),
  resource: t.String({ example: 'orders', description: 'Unified API resource name' }),
  service: t.String({ example: 'clover', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const PosBankAccountSchema = t.Object(
  {
    account_ownership_type: t.Optional(
      t.String({
        maxLength: 50,
        description:
          'The ownership type of the bank account performing the transfer.\nThe type can be `INDIVIDUAL`, `COMPANY`, or `UNKNOWN`.',
      }),
    ),
    ach_details: t.Optional(
      t.Object(
        {
          account_number_suffix: t.Optional(
            t.String({
              maxLength: 4,
              description: 'The last few digits of the bank account number.',
            }),
          ),
          account_type: t.Optional(
            t.String({
              maxLength: 50,
              description:
                'The type of the bank account performing the transfer. The account type can be `CHECKING`,\n`SAVINGS`, or `UNKNOWN`.',
            }),
          ),
          routing_number: t.Optional(
            t.String({ maxLength: 50, description: 'The routing number for the bank account.' }),
          ),
        },
        {
          description:
            'ACH-specific details about `BANK_ACCOUNT` type payments with the `transfer_type` of `ACH`.',
        },
      ),
    ),
    bank_name: t.Optional(
      t.String({
        maxLength: 100,
        description: 'The name of the bank associated with the bank account.',
      }),
    ),
    country: t.Optional(
      t.Union([
        t.String({
          minLength: 2,
          maxLength: 2,
          example: 'US',
          title: 'Country Code',
          description: 'Country code according to ISO 3166-1 alpha-2.',
        }),
        t.Null(),
      ]),
    ),
    fingerprint: t.Optional(
      t.String({
        maxLength: 255,
        description:
          'Uniquely identifies the bank account for this seller and can be used\nto determine if payments are from the same bank account.',
      }),
    ),
    statement_description: t.Optional(
      t.String({ maxLength: 1000, description: 'The statement description as sent to the bank.' }),
    ),
    transfer_type: t.Optional(
      t.String({
        maxLength: 50,
        description: 'The type of the bank transfer. The type can be `ACH` or `UNKNOWN`.',
      }),
    ),
  },
  {
    title: 'Bank Account',
    description:
      'Card details for this payment. This field is currently not available. Reach out to our team for more info.',
  },
)

export const PosPaymentSchema = t.Object(
  {
    amount: t.Number({ example: 27.5, title: 'Amount (in cents)' }),
    app_fee: t.Optional(
      t.Number({
        example: 3,
        title: 'App fee',
        description:
          'The amount the developer is taking as a fee for facilitating the payment on behalf of the seller.',
      }),
    ),
    approved: t.Optional(
      t.Number({
        example: 37.5,
        title: 'Approved amount (in cents)',
        description: 'The initial amount of money approved for this payment.',
      }),
    ),
    bank_account: t.Optional(PosBankAccountSchema),
    card_details: t.Optional(t.Object({ card: t.Optional(PaymentCardSchema) })),
    cash: t.Optional(
      t.Object(
        { amount: t.Optional(t.Unknown()), charge_back_amount: t.Optional(t.Unknown()) },
        { title: 'Cash details', description: 'Cash details for this payment' },
      ),
    ),
    change_back_cash_amount: t.Optional(
      t.Number({ example: 20, title: 'Change back cash amount (in cents)' }),
    ),
    created_at: t.Optional(CreatedAtSchema),
    created_by: t.Optional(CreatedBySchema),
    currency: CurrencySchema,
    customer_id: t.String({ example: '12345' }),
    device_id: t.Optional(t.String({ example: '12345' })),
    employee_id: t.Optional(t.String({ example: '12345' })),
    external_details: t.Optional(
      t.Object(
        {
          source: t.String({
            maxLength: 255,
            description:
              'A description of the external payment source. For example, \n"Food Delivery Service".',
          }),
          source_fee_amount: t.Optional(
            t.Number({
              example: 2.5,
              title: 'Source fee',
              description:
                'The fees paid to the source. The amount minus this field is the net amount seller receives.',
            }),
          ),
          source_id: t.Optional(
            t.String({
              maxLength: 255,
              description: 'An ID to associate the payment to its originating source.',
            }),
          ),
          type: t.UnionEnum(
            [
              'check',
              'bank_transfer',
              'other_gift_card',
              'crypto',
              'square_cash',
              'social',
              'external',
              'emoney',
              'card',
              'stored_balance',
              'food_voucher',
              'other',
            ],
            {
              description:
                'The type of external payment the seller received. It can be one of the following:\n- CHECK - Paid using a physical check.\n- BANK_TRANSFER - Paid using external bank transfer.\n- OTHER\\_GIFT\\_CARD - Paid using a non-Square gift card.\n- CRYPTO - Paid using a crypto currency.\n- SQUARE_CASH - Paid using Square Cash App.\n- SOCIAL - Paid using peer-to-peer payment applications.\n- EXTERNAL - A third-party application gathered this payment outside of Square.\n- EMONEY - Paid using an E-money provider.\n- CARD - A credit or debit card that Square does not support.\n- STORED_BALANCE - Use for house accounts, store credit, and so forth.\n- FOOD_VOUCHER - Restaurant voucher provided by employers to employees to pay for meals\n- OTHER - A type not listed here.',
              default: undefined,
            },
          ),
        },
        { description: 'Details about an external payment.' },
      ),
    ),
    external_payment_id: t.Optional(t.String({ example: '12345' })),
    id: t.Optional(IdSchema),
    idempotency_key: t.Optional(IdempotencyKeySchema),
    location_id: t.Optional(t.String({ example: '12345' })),
    merchant_id: t.Optional(t.String({ example: '12345' })),
    order_id: t.String({ example: '12345' }),
    processing_fees: t.Optional(
      t.Array(
        t.Object({
          amount: t.Optional(t.Number({ example: 1.05, title: 'Amount (in cents)' })),
          effective_at: t.Optional(
            t.Date({ example: '2020-09-30T07:43:32.000Z', title: 'Effective at (timestamp)' }),
          ),
          processing_type: t.Optional(
            t.UnionEnum(['initial', 'adjustment'], { title: 'Type', default: undefined }),
          ),
        }),
        {
          example: [
            { amount: 1.05, effective_at: '2020-09-30T07:43:32.000Z', processing_type: 'initial' },
          ],
        },
      ),
    ),
    refunded: t.Optional(
      t.Number({
        example: 37.5,
        title: 'The total amount (in cents) of the payment refunded to date.',
        description: 'The initial amount of money approved for this payment.',
      }),
    ),
    service_charges: t.Optional(ServiceChargesSchema),
    source: t.Optional(
      t.UnionEnum(['card', 'bank_account', 'wallet', 'bnpl', 'cash', 'external', 'other'], {
        example: 'external',
        description: 'Source of this payment.',
        default: undefined,
      }),
    ),
    source_id: t.String({
      example: '12345',
      description:
        'The ID for the source of funds for this payment. Square-only: This can be a payment token (card nonce) generated by the payment form or a card on file made linked to the customer. if recording a payment that the seller received outside of Square, specify either `CASH` or `EXTERNAL`.',
    }),
    status: t.Optional(
      t.UnionEnum(['approved', 'pending', 'completed', 'canceled', 'failed', 'other'], {
        example: 'approved',
        title: 'Status',
        description: 'Status of this payment.',
        default: undefined,
      }),
    ),
    tax: t.Optional(t.Number({ example: 20, title: 'Tax amount (in cents)' })),
    tender_id: t.String({ example: '12345' }),
    tip: t.Optional(t.Number({ example: 7, title: 'Tip amount (in cents)' })),
    total: t.Optional(t.Number({ example: 37.5, title: 'Total amount (in cents)' })),
    updated_at: t.Optional(UpdatedAtSchema),
    updated_by: t.Optional(UpdatedBySchema),
    wallet: t.Optional(
      t.Object(
        {
          status: t.Optional(
            t.UnionEnum(['authorized', 'captured', 'voided', 'failed', 'other'], {
              description:
                'The status of the wallet payment. The status can be AUTHORIZED, CAPTURED, VOIDED, or FAILED.',
              default: undefined,
            }),
          ),
        },
        {
          title: 'Wallet details',
          description:
            'Wallet details for this payment. This field is currently not available. Reach out to our team for more info.',
        },
      ),
    ),
  },
  { additionalProperties: false },
)

export const GetPosPaymentResponseSchema = t.Object({
  data: PosPaymentSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'PosPayments', description: 'Unified API resource name' }),
  service: t.String({ example: 'square', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetPosPaymentsResponseSchema = t.Object({
  data: t.Array(PosPaymentSchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  operation: t.String({ example: 'all', description: 'Operation performed' }),
  resource: t.String({ example: 'PosPayments', description: 'Unified API resource name' }),
  service: t.String({ example: 'square', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const TenderSchema = t.Object(
  {
    active: t.Optional(ActiveSchema),
    allows_tipping: t.Optional(
      t.Boolean({ description: 'Allow tipping on payment from tender', default: true }),
    ),
    created_at: t.Optional(CreatedAtSchema),
    created_by: t.Optional(CreatedBySchema),
    editable: t.Optional(HiddenSchema),
    hidden: t.Optional(HiddenSchema),
    id: t.Optional(IdSchema),
    key: t.Optional(t.Union([t.String({ example: 'com.clover.tender.cash' }), t.Null()])),
    label: t.Optional(t.Union([t.String({ example: 'Cash' }), t.Null()])),
    opens_cash_drawer: t.Optional(
      t.Boolean({ description: 'If this tender opens the cash drawer', default: true }),
    ),
    updated_at: t.Optional(UpdatedAtSchema),
    updated_by: t.Optional(UpdatedBySchema),
  },
  { additionalProperties: false },
)

export const GetTenderResponseSchema = t.Object({
  data: TenderSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'Tenders', description: 'Unified API resource name' }),
  service: t.String({ example: 'clover', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetTendersResponseSchema = t.Object({
  data: t.Array(TenderSchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  operation: t.String({ example: 'all', description: 'Operation performed' }),
  resource: t.String({ example: 'Tenders', description: 'Unified API resource name' }),
  service: t.String({ example: 'clover', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const ModifierGroupFilterSchema = t.Object(
  {
    modifier_group_id: t.Optional(
      t.String({ example: '1234', description: 'Id of the job to filter on' }),
    ),
  },
  { additionalProperties: false, example: { modifier_group_id: '1234' } },
)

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

export const PosWebhookEventSchema = t.Intersect([
  t.Object({
    entity_id: t.Optional(
      t.String({
        example: '123456ASDF',
        description: "The service provider's ID of the entity that triggered this event",
      }),
    ),
    entity_type: t.Optional(
      t.String({ example: 'Company', description: 'The type entity that triggered this event' }),
    ),
    entity_url: t.Optional(
      t.String({
        example: 'https://unify.apideck.com/crm/contacts/123456',
        description: 'The url to retrieve entity detail.',
      }),
    ),
    event_id: t.Optional(
      t.String({
        example: '9755c355-56c3-4a2f-a2da-86ff4411fccb',
        description: 'Unique reference to this request event',
      }),
    ),
    execution_attempt: t.Optional(
      t.Number({
        example: 2,
        description: 'The current count this request event has been attempted',
      }),
    ),
    occurred_at: t.Optional(
      t.String({
        example: '2021-10-01T03:14:55.419Z',
        description: 'ISO Datetime for when the original event occurred',
      }),
    ),
    service_id: t.Optional(
      t.String({ example: 'close', description: 'Service provider identifier' }),
    ),
  }),
  t.Object({
    event_type: t.Optional(
      t.UnionEnum(
        [
          'pos.order.created',
          'pos.order.updated',
          'pos.order.deleted',
          'pos.payment.created',
          'pos.payment.updated',
          'pos.payment.deleted',
          'pos.merchant.created',
          'pos.merchant.updated',
          'pos.merchant.deleted',
          'pos.location.created',
          'pos.location.updated',
          'pos.location.deleted',
          'pos.item.created',
          'pos.item.updated',
          'pos.item.deleted',
          'pos.modifier.created',
          'pos.modifier.updated',
          'pos.modifier.deleted',
          'pos.modifier-group.created',
          'pos.modifier-group.updated',
          'pos.modifier-group.deleted',
        ],
        { example: 'pos.order.created', default: undefined },
      ),
    ),
  }),
])

export const SocialLinkSchema = t.Object(
  {
    id: t.Optional(t.Union([t.String({ example: '12345' }), t.Null()])),
    type: t.Optional(t.Union([t.String({ example: 'twitter' }), t.Null()])),
    url: t.String({ minLength: 1, example: 'https://www.twitter.com/apideck-io' }),
  },
  { additionalProperties: false },
)

export const TagsSchema = t.Array(t.String(), { example: ['New'] })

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

export const UpdateItemResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'update', description: 'Operation performed' }),
  resource: t.String({ example: 'Items', description: 'Unified API resource name' }),
  service: t.String({ example: 'square', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const UpdateLocationResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'update', description: 'Operation performed' }),
  resource: t.String({ example: 'Locations', description: 'Unified API resource name' }),
  service: t.String({ example: 'square', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const UpdateMerchantResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'update', description: 'Operation performed' }),
  resource: t.String({ example: 'Merchants', description: 'Unified API resource name' }),
  service: t.String({ example: 'square', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const UpdateModifierGroupResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'update', description: 'Operation performed' }),
  resource: t.String({ example: 'ModifierGroups', description: 'Unified API resource name' }),
  service: t.String({ example: 'square', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const UpdateModifierResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'update', description: 'Operation performed' }),
  resource: t.String({ example: 'Modifiers', description: 'Unified API resource name' }),
  service: t.String({ example: 'square', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const UpdateOrderResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'update', description: 'Operation performed' }),
  resource: t.String({ example: 'orders', description: 'Unified API resource name' }),
  service: t.String({ example: 'clover', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const UpdateOrderTypeResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'update', description: 'Operation performed' }),
  resource: t.String({ example: 'OrderTypes', description: 'Unified API resource name' }),
  service: t.String({ example: 'clover', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const UpdatePosPaymentResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'update', description: 'Operation performed' }),
  resource: t.String({ example: 'PosPayments', description: 'Unified API resource name' }),
  service: t.String({ example: 'square', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const UpdateTenderResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'update', description: 'Operation performed' }),
  resource: t.String({ example: 'Tenders', description: 'Unified API resource name' }),
  service: t.String({ example: 'clover', description: 'Apideck ID of service provider' }),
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
