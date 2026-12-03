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

export const RowVersionSchema = Type.Union([
  Type.String({
    ref: 'RowVersion',
    description:
      'A binary value used to detect updates to a object and prevent data conflicts. It is incremented each time an update is made to the object.',
    examples: ['1-12345'],
  }),
  Type.Null(),
])

export type RowVersion = Static<typeof RowVersionSchema>

export const AddressSchema = Type.Object(
  {
    city: Type.Optional(
      Type.Union([
        Type.String({ description: 'Name of city.', examples: ['San Francisco'] }),
        Type.Null(),
      ]),
    ),
    contact_name: Type.Optional(
      Type.Union([Type.String({ examples: ['Elon Musk'] }), Type.Null()]),
    ),
    country: Type.Optional(
      Type.Union([
        Type.String({
          description: 'country code according to ISO 3166-1 alpha-2.',
          examples: ['US'],
        }),
        Type.Null(),
      ]),
    ),
    county: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Address field that holds a sublocality, such as a county',
          examples: ['Santa Clara'],
        }),
        Type.Null(),
      ]),
    ),
    email: Type.Optional(Type.Union([Type.String({ examples: ['elon@musk.com'] }), Type.Null()])),
    fax: Type.Optional(Type.Union([Type.String({ examples: ['122-111-1111'] }), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String({ examples: ['123'] }), Type.Null()])),
    latitude: Type.Optional(Type.Union([Type.String({ examples: ['40.759211'] }), Type.Null()])),
    line1: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Line 1 of the address e.g. number, street, suite, apt #, etc.',
          examples: ['Main street'],
        }),
        Type.Null(),
      ]),
    ),
    line2: Type.Optional(
      Type.Union([
        Type.String({ description: 'Line 2 of the address', examples: ['apt #'] }),
        Type.Null(),
      ]),
    ),
    line3: Type.Optional(
      Type.Union([
        Type.String({ description: 'Line 3 of the address', examples: ['Suite #'] }),
        Type.Null(),
      ]),
    ),
    line4: Type.Optional(
      Type.Union([
        Type.String({ description: 'Line 4 of the address', examples: ['delivery instructions'] }),
        Type.Null(),
      ]),
    ),
    longitude: Type.Optional(Type.Union([Type.String({ examples: ['-73.984638'] }), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String({ examples: ['HQ US'] }), Type.Null()])),
    phone_number: Type.Optional(
      Type.Union([Type.String({ examples: ['111-111-1111'] }), Type.Null()]),
    ),
    postal_code: Type.Optional(
      Type.Union([
        Type.String({ description: 'Zip code or equivalent.', examples: ['94104'] }),
        Type.Null(),
      ]),
    ),
    row_version: Type.Optional(RowVersionSchema),
    salutation: Type.Optional(Type.Union([Type.String({ examples: ['Mr'] }), Type.Null()])),
    state: Type.Optional(
      Type.Union([Type.String({ description: 'Name of state', examples: ['CA'] }), Type.Null()]),
    ),
    street_number: Type.Optional(
      Type.Union([Type.String({ description: 'Street number', examples: ['25'] }), Type.Null()]),
    ),
    string: Type.Optional(
      Type.Union([
        Type.String({ examples: ['25 Spring Street, Blackburn, VIC 3130'] }),
        Type.Null(),
      ]),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('primary'),
          Type.Literal('secondary'),
          Type.Literal('home'),
          Type.Literal('office'),
          Type.Literal('shipping'),
          Type.Literal('billing'),
          Type.Literal('other'),
        ],
        { examples: ['primary'] },
      ),
    ),
    website: Type.Optional(
      Type.Union([Type.String({ examples: ['https://elonmusk.com'] }), Type.Null()]),
    ),
  },
  { ref: 'Address', additionalProperties: false },
)

export type Address = Static<typeof AddressSchema>

export const BadRequestResponseSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.Union(
        [
          Type.String({ examples: ['Missing property foobar'] }),
          Type.Object({}, { examples: [{ missing: [{ foobar: 'required' }] }] }),
        ],
        {
          description:
            'Contains parameter or domain specific information related to the error and why it occurred.',
        },
      ),
    ),
    error: Type.Optional(
      Type.String({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Bad Request'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Invalid Params'],
      }),
    ),
    ref: Type.Optional(
      Type.String({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#requestvalidationerror'],
      }),
    ),
    status_code: Type.Optional(Type.Number({ description: 'HTTP status code', examples: [400] })),
    type_name: Type.Optional(
      Type.String({
        description: 'The type of error returned',
        examples: ['RequestValidationError'],
      }),
    ),
  },
  { ref: 'BadRequestResponse' },
)

export type BadRequestResponse = Static<typeof BadRequestResponseSchema>

export const UnifiedIdSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier of the resource',
      examples: ['12345'],
      readOnly: true,
    }),
  },
  { ref: 'UnifiedId' },
)

export type UnifiedId = Static<typeof UnifiedIdSchema>

export const CreateEcommerceCustomerResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['customers'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['shopify'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'CreateEcommerceCustomerResponse' },
)

export type CreateEcommerceCustomerResponse = Static<typeof CreateEcommerceCustomerResponseSchema>

export const CreateEcommerceOrderResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['orders'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['shopify'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'CreateEcommerceOrderResponse' },
)

export type CreateEcommerceOrderResponse = Static<typeof CreateEcommerceOrderResponseSchema>

export const CreateProductResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['products'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['shopify'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'CreateProductResponse' },
)

export type CreateProductResponse = Static<typeof CreateProductResponseSchema>

export const CreatedAtSchema = Type.String({
  ref: 'CreatedAt',
  format: 'date-time',
  description: 'The date and time when the object was created.',
  examples: ['2020-09-30T07:43:32.000Z'],
  readOnly: true,
})

export type CreatedAt = Static<typeof CreatedAtSchema>

export const CreatedBySchema = Type.Union([
  Type.String({
    ref: 'CreatedBy',
    description: 'The user who created the object.',
    examples: ['12345'],
    readOnly: true,
  }),
  Type.Null(),
])

export type CreatedBy = Static<typeof CreatedBySchema>

export const CurrencySchema = Type.Union([
  Type.Union(
    [
      Type.Literal('UNKNOWN_CURRENCY'),
      Type.Literal('AED'),
      Type.Literal('AFN'),
      Type.Literal('ALL'),
      Type.Literal('AMD'),
      Type.Literal('ANG'),
      Type.Literal('AOA'),
      Type.Literal('ARS'),
      Type.Literal('AUD'),
      Type.Literal('AWG'),
      Type.Literal('AZN'),
      Type.Literal('BAM'),
      Type.Literal('BBD'),
      Type.Literal('BDT'),
      Type.Literal('BGN'),
      Type.Literal('BHD'),
      Type.Literal('BIF'),
      Type.Literal('BMD'),
      Type.Literal('BND'),
      Type.Literal('BOB'),
      Type.Literal('BOV'),
      Type.Literal('BRL'),
      Type.Literal('BSD'),
      Type.Literal('BTN'),
      Type.Literal('BWP'),
      Type.Literal('BYR'),
      Type.Literal('BZD'),
      Type.Literal('CAD'),
      Type.Literal('CDF'),
      Type.Literal('CHE'),
      Type.Literal('CHF'),
      Type.Literal('CHW'),
      Type.Literal('CLF'),
      Type.Literal('CLP'),
      Type.Literal('CNY'),
      Type.Literal('COP'),
      Type.Literal('COU'),
      Type.Literal('CRC'),
      Type.Literal('CUC'),
      Type.Literal('CUP'),
      Type.Literal('CVE'),
      Type.Literal('CZK'),
      Type.Literal('DJF'),
      Type.Literal('DKK'),
      Type.Literal('DOP'),
      Type.Literal('DZD'),
      Type.Literal('EGP'),
      Type.Literal('ERN'),
      Type.Literal('ETB'),
      Type.Literal('EUR'),
      Type.Literal('FJD'),
      Type.Literal('FKP'),
      Type.Literal('GBP'),
      Type.Literal('GEL'),
      Type.Literal('GHS'),
      Type.Literal('GIP'),
      Type.Literal('GMD'),
      Type.Literal('GNF'),
      Type.Literal('GTQ'),
      Type.Literal('GYD'),
      Type.Literal('HKD'),
      Type.Literal('HNL'),
      Type.Literal('HRK'),
      Type.Literal('HTG'),
      Type.Literal('HUF'),
      Type.Literal('IDR'),
      Type.Literal('ILS'),
      Type.Literal('INR'),
      Type.Literal('IQD'),
      Type.Literal('IRR'),
      Type.Literal('ISK'),
      Type.Literal('JMD'),
      Type.Literal('JOD'),
      Type.Literal('JPY'),
      Type.Literal('KES'),
      Type.Literal('KGS'),
      Type.Literal('KHR'),
      Type.Literal('KMF'),
      Type.Literal('KPW'),
      Type.Literal('KRW'),
      Type.Literal('KWD'),
      Type.Literal('KYD'),
      Type.Literal('KZT'),
      Type.Literal('LAK'),
      Type.Literal('LBP'),
      Type.Literal('LKR'),
      Type.Literal('LRD'),
      Type.Literal('LSL'),
      Type.Literal('LTL'),
      Type.Literal('LVL'),
      Type.Literal('LYD'),
      Type.Literal('MAD'),
      Type.Literal('MDL'),
      Type.Literal('MGA'),
      Type.Literal('MKD'),
      Type.Literal('MMK'),
      Type.Literal('MNT'),
      Type.Literal('MOP'),
      Type.Literal('MRO'),
      Type.Literal('MUR'),
      Type.Literal('MVR'),
      Type.Literal('MWK'),
      Type.Literal('MXN'),
      Type.Literal('MXV'),
      Type.Literal('MYR'),
      Type.Literal('MZN'),
      Type.Literal('NAD'),
      Type.Literal('NGN'),
      Type.Literal('NIO'),
      Type.Literal('NOK'),
      Type.Literal('NPR'),
      Type.Literal('NZD'),
      Type.Literal('OMR'),
      Type.Literal('PAB'),
      Type.Literal('PEN'),
      Type.Literal('PGK'),
      Type.Literal('PHP'),
      Type.Literal('PKR'),
      Type.Literal('PLN'),
      Type.Literal('PYG'),
      Type.Literal('QAR'),
      Type.Literal('RON'),
      Type.Literal('RSD'),
      Type.Literal('RUB'),
      Type.Literal('RWF'),
      Type.Literal('SAR'),
      Type.Literal('SBD'),
      Type.Literal('SCR'),
      Type.Literal('SDG'),
      Type.Literal('SEK'),
      Type.Literal('SGD'),
      Type.Literal('SHP'),
      Type.Literal('SLL'),
      Type.Literal('SOS'),
      Type.Literal('SRD'),
      Type.Literal('SSP'),
      Type.Literal('STD'),
      Type.Literal('SVC'),
      Type.Literal('SYP'),
      Type.Literal('SZL'),
      Type.Literal('THB'),
      Type.Literal('TJS'),
      Type.Literal('TMT'),
      Type.Literal('TND'),
      Type.Literal('TOP'),
      Type.Literal('TRC'),
      Type.Literal('TRY'),
      Type.Literal('TTD'),
      Type.Literal('TWD'),
      Type.Literal('TZS'),
      Type.Literal('UAH'),
      Type.Literal('UGX'),
      Type.Literal('USD'),
      Type.Literal('USN'),
      Type.Literal('USS'),
      Type.Literal('UYI'),
      Type.Literal('UYU'),
      Type.Literal('UZS'),
      Type.Literal('VEF'),
      Type.Literal('VND'),
      Type.Literal('VUV'),
      Type.Literal('WST'),
      Type.Literal('XAF'),
      Type.Literal('XAG'),
      Type.Literal('XAU'),
      Type.Literal('XBA'),
      Type.Literal('XBB'),
      Type.Literal('XBC'),
      Type.Literal('XBD'),
      Type.Literal('XCD'),
      Type.Literal('XDR'),
      Type.Literal('XOF'),
      Type.Literal('XPD'),
      Type.Literal('XPF'),
      Type.Literal('XPT'),
      Type.Literal('XTS'),
      Type.Literal('XXX'),
      Type.Literal('YER'),
      Type.Literal('ZAR'),
      Type.Literal('ZMK'),
      Type.Literal('ZMW'),
      Type.Literal('BTC'),
      Type.Literal('ETH'),
    ],
    {
      ref: 'Currency',
      description:
        'Indicates the associated currency for an amount of money. Values correspond to [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217).',
      examples: ['USD'],
    },
  ),
  Type.Null(),
])

export type Currency = Static<typeof CurrencySchema>

export const CustomFieldSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'More information about the custom field',
        examples: ['Employee Level'],
      }),
    ),
    id: Type.String({ examples: ['2389328923893298'] }),
    name: Type.Optional(
      Type.String({ description: 'Name of the custom field.', examples: ['employee_level'] }),
    ),
    value: Type.Optional(
      Type.Union([
        Type.Union([Type.String({ examples: ['Uses Salesforce and Marketo'] }), Type.Null()]),
        Type.Union([Type.Number({ examples: [10] }), Type.Null()]),
        Type.Union([Type.Boolean({ examples: [true] }), Type.Null()]),
        Type.Array(Type.String()),
      ]),
    ),
  },
  { ref: 'CustomField', additionalProperties: false },
)

export type CustomField = Static<typeof CustomFieldSchema>

export const DeleteEcommerceCustomerResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['delete'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['customers'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['shopify'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'DeleteEcommerceCustomerResponse' },
)

export type DeleteEcommerceCustomerResponse = Static<typeof DeleteEcommerceCustomerResponseSchema>

export const DeleteEcommerceOrderResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['delete'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['orders'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['shopify'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'DeleteEcommerceOrderResponse' },
)

export type DeleteEcommerceOrderResponse = Static<typeof DeleteEcommerceOrderResponseSchema>

export const DeleteProductResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['delete'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['products'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['shopify'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'DeleteProductResponse' },
)

export type DeleteProductResponse = Static<typeof DeleteProductResponseSchema>

export const IdSchema = Type.String({
  ref: 'Id',
  description: 'A unique identifier for an object.',
  examples: ['12345'],
  readOnly: true,
})

export type Id = Static<typeof IdSchema>

export const UpdatedAtSchema = Type.Union([
  Type.String({
    ref: 'UpdatedAt',
    format: 'date-time',
    description: 'The date and time when the object was last updated.',
    examples: ['2020-09-30T07:43:32.000Z'],
    readOnly: true,
  }),
  Type.Null(),
])

export type UpdatedAt = Static<typeof UpdatedAtSchema>

export const UpdatedBySchema = Type.Union([
  Type.String({
    ref: 'UpdatedBy',
    description: 'The user who last updated the object.',
    examples: ['12345'],
    readOnly: true,
  }),
  Type.Null(),
])

export type UpdatedBy = Static<typeof UpdatedBySchema>

export const DepartmentSchema = Type.Object(
  {
    code: Type.Optional(Type.Union([Type.String({ examples: ['2'] }), Type.Null()])),
    created_at: Type.Optional(CreatedAtSchema),
    created_by: Type.Optional(CreatedBySchema),
    description: Type.Optional(Type.Union([Type.String({ examples: ['R&D'] }), Type.Null()])),
    id: Type.Optional(IdSchema),
    name: Type.Optional(
      Type.Union([Type.String({ description: 'Department name', examples: ['R&D'] }), Type.Null()]),
    ),
    parent_id: Type.Optional(
      Type.String({ description: 'Parent ID', examples: ['22345'], readOnly: true }),
    ),
    updated_at: Type.Optional(UpdatedAtSchema),
    updated_by: Type.Optional(UpdatedBySchema),
  },
  { ref: 'Department', additionalProperties: false },
)

export type Department = Static<typeof DepartmentSchema>

export const DescriptionSchema = Type.Union([
  Type.String({
    ref: 'Description',
    description: 'A description of the object.',
    examples: ['A description'],
  }),
  Type.Null(),
])

export type Description = Static<typeof DescriptionSchema>

export const DivisionSchema = Type.Union([
  Type.String({
    ref: 'Division',
    description:
      'The division the person is currently in. Usually a collection of departments or teams or regions.',
    examples: ['Europe'],
  }),
  Type.Null(),
])

export type Division = Static<typeof DivisionSchema>

export const EcommerceAddressSchema = Type.Object(
  {
    city: Type.Optional(
      Type.String({ description: 'City of the billing address.', examples: ['New York'] }),
    ),
    company_name: Type.Optional(
      Type.String({ description: 'Company name of the customer', examples: ['Acme Inc.'] }),
    ),
    country: Type.Optional(
      Type.String({
        maxLength: 2,
        description: 'Country of the billing address.',
        examples: ['US'],
      }),
    ),
    line1: Type.Optional(
      Type.String({
        description: 'Address line 1 of the billing address.',
        examples: ['123 Main Street'],
      }),
    ),
    line2: Type.Optional(
      Type.String({ description: 'Address line 2 of the billing address.', examples: ['Apt 1'] }),
    ),
    postal_code: Type.Optional(
      Type.String({ description: 'Postal/ZIP code of the billing address.', examples: ['10001'] }),
    ),
    state: Type.Optional(
      Type.String({ description: 'State/province of the billing address.', examples: ['NY'] }),
    ),
  },
  { ref: 'EcommerceAddress', description: 'An object representing a shipping or billing address.' },
)

export type EcommerceAddress = Static<typeof EcommerceAddressSchema>

export const EmailSchema = Type.Object(
  {
    email: Type.String({ format: 'email', minLength: 1, examples: ['elon@musk.com'] }),
    id: Type.Optional(Type.String({ examples: ['123'] })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('primary'),
          Type.Literal('secondary'),
          Type.Literal('work'),
          Type.Literal('personal'),
          Type.Literal('billing'),
          Type.Literal('other'),
        ],
        { examples: ['primary'] },
      ),
    ),
  },
  { ref: 'Email', additionalProperties: false },
)

export type Email = Static<typeof EmailSchema>

export const EcommerceOrderStatusSchema = Type.Union(
  [
    Type.Literal('active'),
    Type.Literal('completed'),
    Type.Literal('cancelled'),
    Type.Literal('archived'),
    Type.Literal('unknown'),
  ],
  {
    ref: 'EcommerceOrderStatus',
    description: 'Current status of the order.',
    examples: ['active'],
  },
)

export type EcommerceOrderStatus = Static<typeof EcommerceOrderStatusSchema>

export const LinkedEcommerceOrderSchema = Type.Object(
  {
    id: Type.Optional(IdSchema),
    status: Type.Optional(EcommerceOrderStatusSchema),
    total: Type.Optional(
      Type.String({ description: 'The total amount of the order.', examples: ['199.99'] }),
    ),
  },
  {
    ref: 'LinkedEcommerceOrder',
    additionalProperties: false,
    description: 'The order this entity is linked to.',
  },
)

export type LinkedEcommerceOrder = Static<typeof LinkedEcommerceOrderSchema>

export const PhoneNumberSchema = Type.Object(
  {
    area_code: Type.Optional(Type.Union([Type.String({ examples: ['323'] }), Type.Null()])),
    country_code: Type.Optional(Type.Union([Type.String({ examples: ['1'] }), Type.Null()])),
    extension: Type.Optional(Type.Union([Type.String({ examples: ['105'] }), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String({ examples: ['12345'] }), Type.Null()])),
    number: Type.String({ minLength: 1, examples: ['111-111-1111'] }),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('primary'),
          Type.Literal('secondary'),
          Type.Literal('home'),
          Type.Literal('work'),
          Type.Literal('office'),
          Type.Literal('mobile'),
          Type.Literal('assistant'),
          Type.Literal('fax'),
          Type.Literal('direct-dial-in'),
          Type.Literal('personal'),
          Type.Literal('other'),
        ],
        { examples: ['primary'] },
      ),
    ),
  },
  { ref: 'PhoneNumber', additionalProperties: false },
)

export type PhoneNumber = Static<typeof PhoneNumberSchema>

export const EcommerceCustomerSchema = Type.Object(
  {
    addresses: Type.Optional(
      Type.Array(
        Type.Object(
          {
            city: Type.Optional(
              Type.String({ description: 'City of the customer', examples: ['Anytown'] }),
            ),
            country: Type.Optional(
              Type.String({ description: 'Country of the customer', examples: ['US'] }),
            ),
            id: Type.Optional(IdSchema),
            line1: Type.Optional(
              Type.String({
                description: 'First line of the street address of the customer',
                examples: ['Main street'],
              }),
            ),
            line2: Type.Optional(
              Type.String({
                description: 'Second line of the street address of the customer',
                examples: ['apt #'],
              }),
            ),
            postal_code: Type.Optional(
              Type.String({ description: 'Postal code of the customer', examples: ['12345'] }),
            ),
            state: Type.Optional(
              Type.String({ description: 'State of the customer', examples: ['Ohio'] }),
            ),
            type: Type.Optional(
              Type.Union(
                [Type.Literal('billing'), Type.Literal('shipping'), Type.Literal('other')],
                { examples: ['billing'] },
              ),
            ),
          },
          { additionalProperties: false },
        ),
        { description: 'An array of addresses for the customer.' },
      ),
    ),
    company_name: Type.Optional(
      Type.String({ description: 'Company name of the customer', examples: ['Acme Inc.'] }),
    ),
    created_at: Type.Optional(CreatedAtSchema),
    currency: Type.Optional(CurrencySchema),
    emails: Type.Optional(
      Type.Array(EmailSchema, { description: 'An array of email addresses for the customer.' }),
    ),
    first_name: Type.Optional(
      Type.String({ description: 'First name of the customer', examples: ['John'] }),
    ),
    id: IdSchema,
    last_name: Type.Optional(
      Type.String({ description: 'Last name of the customer', examples: ['Doe'] }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Full name of the customer', examples: ['John Doe'] }),
    ),
    orders: Type.Optional(Type.Array(LinkedEcommerceOrderSchema)),
    phone_numbers: Type.Optional(
      Type.Array(PhoneNumberSchema, { description: 'An array of phone numbers for the customer.' }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('archived')], {
        description: 'The current status of the customer',
        examples: ['active'],
      }),
    ),
    updated_at: Type.Optional(UpdatedAtSchema),
  },
  { ref: 'EcommerceCustomer', additionalProperties: false },
)

export type EcommerceCustomer = Static<typeof EcommerceCustomerSchema>

export const EcommerceCustomersFilterSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({
        description: 'Customer email address to filter on',
        examples: ['elon@musk.com'],
      }),
    ),
    phone_number: Type.Optional(
      Type.String({
        description: 'Customer phone number to filter on',
        examples: ['111-111-1111'],
      }),
    ),
  },
  {
    ref: 'EcommerceCustomersFilter',
    additionalProperties: false,
    examples: [{ email: 'elon@musk.com', phone_number: '111-111-1111' }],
  },
)

export type EcommerceCustomersFilter = Static<typeof EcommerceCustomersFilterSchema>

export const EcommerceDiscountSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.String({ description: 'The fixed amount of the discount.', examples: ['5.99'] }),
    ),
    code: Type.Optional(
      Type.String({ description: 'The code used to apply the discount.', examples: ['SUMMER20'] }),
    ),
    percentage: Type.Optional(
      Type.String({ description: 'The percentage of the discount.', examples: ['0.1'] }),
    ),
  },
  {
    ref: 'EcommerceDiscount',
    description: 'An object representing a discount applied to an ecommerce order or product.',
  },
)

export type EcommerceDiscount = Static<typeof EcommerceDiscountSchema>

export const LinkedEcommerceCustomerSchema = Type.Object(
  {
    company_name: Type.Optional(
      Type.String({ description: 'Company name of the customer', examples: ['Acme Inc.'] }),
    ),
    emails: Type.Optional(Type.Array(EmailSchema)),
    first_name: Type.Optional(
      Type.String({ description: 'First name of the customer', examples: ['John'] }),
    ),
    id: Type.String({
      description: 'The ID of the customer this entity is linked to.',
      examples: ['12345'],
    }),
    last_name: Type.Optional(
      Type.String({ description: 'Last name of the customer', examples: ['Doe'] }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Full name of the customer', examples: ['John Doe'] }),
    ),
    phone_numbers: Type.Optional(Type.Array(PhoneNumberSchema)),
  },
  {
    ref: 'LinkedEcommerceCustomer',
    additionalProperties: false,
    description: 'The customer this entity is linked to.',
  },
)

export type LinkedEcommerceCustomer = Static<typeof LinkedEcommerceCustomerSchema>

export const EcommerceOrderLineItemSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'The description of the product or variant associated with the line item.',
        examples: [
          'Powerful and portable, the MacBook Pro is perfect for professionals and creatives.',
        ],
      }),
    ),
    discounts: Type.Optional(Type.Array(EcommerceDiscountSchema)),
    id: Type.Optional(IdSchema),
    name: Type.String({
      description: 'The name of the product or variant associated with the line item.',
      examples: ['Midnight 16inch MacBook Pro'],
    }),
    options: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(
            Type.String({
              description: 'A unique identifier for the option.',
              examples: ['jkl012'],
            }),
          ),
          name: Type.Optional(
            Type.String({ description: 'The name of the option.', examples: ['Color'] }),
          ),
          value: Type.Optional(
            Type.String({ description: 'The value of the option.', examples: ['Silver'] }),
          ),
        }),
      ),
    ),
    product_id: Type.Optional(
      Type.String({
        description: 'A unique identifier for the product associated with the line item.',
        examples: ['def456'],
      }),
    ),
    quantity: Type.String({
      description: 'The quantity of the product or variant associated with the line item.',
      examples: ['2'],
    }),
    sku: Type.Optional(
      Type.String({
        description: 'The SKU of the product or variant associated with the line item.',
        examples: ['MBP123-16GB-SILVER-13'],
      }),
    ),
    tax_amount: Type.Optional(
      Type.String({
        description:
          'The total tax amount applied to the product or variant associated with the line item.',
        examples: ['1.6'],
      }),
    ),
    tax_rate: Type.Optional(
      Type.String({
        description:
          'The tax rate applied to the product or variant associated with the line item.',
        examples: ['0.08'],
      }),
    ),
    total_amount: Type.String({
      description:
        'The total amount for the product(s) or variant associated with the line item, including taxes and discounts.',
      examples: ['43.18'],
    }),
    unit_price: Type.Optional(
      Type.String({
        description: 'The unit price of the product or variant associated with the line item.',
        examples: ['19.99'],
      }),
    ),
    variant_id: Type.Optional(
      Type.String({
        description:
          'A unique identifier for the variant of the product associated with the line item, if applicable.',
        examples: ['ghi789'],
      }),
    ),
  },
  {
    ref: 'EcommerceOrderLineItem',
    description:
      'A single line item of an ecommerce order, representing a product or variant with associated options, quantity, and pricing information.',
  },
)

export type EcommerceOrderLineItem = Static<typeof EcommerceOrderLineItemSchema>

export const TrackingItemSchema = Type.Object(
  {
    number: Type.Union([
      Type.String({
        description:
          ' The tracking number associated with the shipment, which can be used to track the progress of the delivery.',
        examples: ['1Z9999999999999999'],
      }),
      Type.Null(),
    ]),
    provider: Type.Union([
      Type.String({
        description:
          'The name or code of the carrier or shipping company that is handling the shipment.',
        examples: ['UPS'],
      }),
      Type.Null(),
    ]),
    updated_at: Type.Optional(UpdatedAtSchema),
    url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The URL of the carrier's tracking page, which can be used to view detailed information about the shipment's progress.",
          examples: ['https://www.ups.com/track?tracknum=1Z9999999999999999'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'TrackingItem',
    description: 'Represents the tracking information associated with an ecommerce order.',
  },
)

export type TrackingItem = Static<typeof TrackingItemSchema>

export const EcommerceOrderSchema = Type.Object(
  {
    billing_address: Type.Optional(EcommerceAddressSchema),
    created_at: Type.Optional(CreatedAtSchema),
    currency: Type.Optional(CurrencySchema),
    customer: Type.Optional(LinkedEcommerceCustomerSchema),
    discounts: Type.Optional(Type.Array(EcommerceDiscountSchema)),
    fulfillment_status: Type.Optional(
      Type.Union(
        [
          Type.Literal('pending'),
          Type.Literal('shipped'),
          Type.Literal('partial'),
          Type.Literal('delivered'),
          Type.Literal('cancelled'),
          Type.Literal('returned'),
          Type.Literal('unknown'),
        ],
        { description: 'Current fulfillment status of the order.', examples: ['shipped'] },
      ),
    ),
    id: IdSchema,
    line_items: Type.Optional(Type.Array(EcommerceOrderLineItemSchema)),
    note: Type.Optional(
      Type.String({
        description: 'Note for the order.',
        examples: ['Special instructions for delivery'],
      }),
    ),
    order_number: Type.Optional(
      Type.String({ description: 'Order number, if any.', examples: ['123456789'] }),
    ),
    payment_method: Type.Optional(
      Type.String({
        description: 'Payment method used for this order.',
        examples: ['credit_card'],
      }),
    ),
    payment_status: Type.Optional(
      Type.Union(
        [
          Type.Literal('pending'),
          Type.Literal('authorized'),
          Type.Literal('paid'),
          Type.Literal('partial'),
          Type.Literal('refunded'),
          Type.Literal('voided'),
          Type.Literal('unknown'),
        ],
        { description: 'Current payment status of the order.', examples: ['paid'] },
      ),
    ),
    shipping_address: Type.Optional(EcommerceAddressSchema),
    shipping_cost: Type.Optional(
      Type.String({ description: 'Shipping cost, if any.', examples: ['5.17'] }),
    ),
    status: Type.Optional(EcommerceOrderStatusSchema),
    sub_total: Type.Optional(
      Type.String({ description: 'Sub-total amount, normally before tax.', examples: ['45.17'] }),
    ),
    total_amount: Type.Optional(
      Type.String({ description: 'Total amount due.', examples: ['50.17'] }),
    ),
    total_discount: Type.Optional(
      Type.String({ description: 'Total discount, if any.', examples: ['5.5'] }),
    ),
    total_tax: Type.Optional(
      Type.String({ description: 'Total tax, if any.', examples: ['5.16'] }),
    ),
    tracking: Type.Optional(Type.Array(TrackingItemSchema)),
    updated_at: Type.Optional(UpdatedAtSchema),
  },
  { ref: 'EcommerceOrder', additionalProperties: false },
)

export type EcommerceOrder = Static<typeof EcommerceOrderSchema>

export const EcommerceOrdersFilterSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({
        description: 'Customer email address to filter on',
        examples: ['elon@musk.com'],
      }),
    ),
  },
  {
    ref: 'EcommerceOrdersFilter',
    additionalProperties: false,
    examples: [{ email: 'elon@musk.com' }],
  },
)

export type EcommerceOrdersFilter = Static<typeof EcommerceOrdersFilterSchema>

export const EcommerceProductSchema = Type.Object(
  {
    categories: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(IdSchema),
          name: Type.Optional(
            Type.String({ description: 'The name of the category.', examples: ['Laptops'] }),
          ),
        }),
        {
          description:
            'An array of categories for the product, used for organization and searching.',
        },
      ),
    ),
    created_at: Type.Optional(CreatedAtSchema),
    description: Type.Optional(
      Type.String({
        description: 'A detailed description of the product.',
        examples: [
          'Powerful and portable, the MacBook Pro is perfect for professionals and creatives.',
        ],
      }),
    ),
    id: IdSchema,
    images: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(IdSchema),
          url: Type.Optional(
            Type.String({
              description: 'The URL of an image of the product.',
              examples: ['https://example.com/macbook-pro.jpg'],
            }),
          ),
        }),
        { description: 'An array of image URLs for the product.' },
      ),
    ),
    inventory_quantity: Type.Optional(
      Type.String({ description: 'The quantity of the product in stock.', examples: ['10'] }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the product as it should be displayed to customers.',
        examples: ['MacBook Pro'],
      }),
    ),
    options: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(
            Type.String({
              description: 'A unique identifier for the option of the product.',
              examples: ['1'],
            }),
          ),
          name: Type.Optional(
            Type.String({
              description: 'The name of the option for the product.',
              examples: ['Color'],
            }),
          ),
          values: Type.Optional(
            Type.Array(
              Type.String({
                description: 'The possible values of the option for the product.',
                examples: ['Red'],
              }),
            ),
          ),
        }),
        { description: 'An array of options for the product.' },
      ),
    ),
    price: Type.Optional(
      Type.String({ description: 'The price of the product.', examples: ['1999.99'] }),
    ),
    sku: Type.Optional(
      Type.String({ description: 'The stock keeping unit of the product.', examples: ['MBP123'] }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('archived')], {
        description: 'The current status of the product (active or archived).',
        examples: ['active'],
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String({ examples: ['Apple'] }), {
        description: 'An array of tags for the product, used for organization and searching.',
      }),
    ),
    updated_at: Type.Optional(UpdatedAtSchema),
    variants: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(
            Type.String({
              description: 'A unique identifier for the variant of the product.',
              examples: ['1'],
            }),
          ),
          images: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Optional(IdSchema),
                url: Type.Optional(
                  Type.String({
                    description: 'The URL of an image of the variant.',
                    examples: ['https://example.com/macbook-pro.jpg'],
                  }),
                ),
              }),
            ),
          ),
          inventory_quantity: Type.Optional(
            Type.String({ description: 'The quantity of the variant in stock.', examples: ['5'] }),
          ),
          name: Type.Optional(
            Type.String({
              description: 'The name for the variant, used for displaying to customers.',
              examples: ['Midnight 16inch MacBook Pro'],
            }),
          ),
          options: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Optional(
                  Type.String({
                    description: 'A unique identifier for the option of the variant.',
                    examples: ['1'],
                  }),
                ),
                name: Type.Optional(
                  Type.String({
                    description: 'The name of the option for the variant.',
                    examples: ['Color'],
                  }),
                ),
                value: Type.Optional(
                  Type.String({
                    description: 'The value of the option for the variant.',
                    examples: ['Silver'],
                  }),
                ),
              }),
            ),
          ),
          price: Type.Optional(
            Type.String({ description: 'The price of the variant.', examples: ['1999.99'] }),
          ),
          sku: Type.Optional(
            Type.String({
              description: 'The stock keeping unit of the variant.',
              examples: ['MBP123-16GB-SILVER-13'],
            }),
          ),
          weight: Type.Optional(
            Type.String({ description: 'The weight of the variant.', examples: ['1.25'] }),
          ),
          weight_unit: Type.Optional(
            Type.String({
              description: 'The unit of measurement for the weight of the variant.',
              examples: ['lb'],
            }),
          ),
        }),
      ),
    ),
    weight: Type.Optional(
      Type.String({ description: 'The weight of the product.', examples: ['1.25'] }),
    ),
    weight_unit: Type.Optional(
      Type.String({
        description: 'The unit of measurement for the weight of the product.',
        examples: ['lb'],
      }),
    ),
  },
  { ref: 'EcommerceProduct', additionalProperties: false },
)

export type EcommerceProduct = Static<typeof EcommerceProductSchema>

export const EcommerceStoreSchema = Type.Object(
  {
    admin_url: Type.Optional(
      Type.String({
        format: 'uri',
        pattern: '^https?://',
        description: "The store's admin login URL",
        examples: ['https://mybrand.com/admin'],
      }),
    ),
    created_at: Type.Optional(CreatedAtSchema),
    id: IdSchema,
    name: Type.Optional(Type.String({ description: "The store's name", examples: ['My Store'] })),
    store_url: Type.Optional(
      Type.String({
        format: 'uri',
        pattern: '^https?://',
        description: "The store's website URL",
        examples: ['https://mybrand.com/shop'],
      }),
    ),
    updated_at: Type.Optional(UpdatedAtSchema),
  },
  { ref: 'EcommerceStore', additionalProperties: false },
)

export type EcommerceStore = Static<typeof EcommerceStoreSchema>

export const FirstNameSchema = Type.Union([
  Type.String({
    ref: 'FirstName',
    description: 'The first name of the person.',
    examples: ['Elon'],
  }),
  Type.Null(),
])

export type FirstName = Static<typeof FirstNameSchema>

export const GenderSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('male'),
      Type.Literal('female'),
      Type.Literal('unisex'),
      Type.Literal('other'),
      Type.Literal('not_specified'),
    ],
    {
      ref: 'Gender',
      description: 'The gender represents the gender identity of a person.',
      examples: ['male'],
    },
  ),
  Type.Null(),
])

export type Gender = Static<typeof GenderSchema>

export const GetEcommerceCustomerResponseSchema = Type.Object(
  {
    data: EcommerceCustomerSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['customers'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['shopify'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetEcommerceCustomerResponse' },
)

export type GetEcommerceCustomerResponse = Static<typeof GetEcommerceCustomerResponseSchema>

export const LinksSchema = Type.Object(
  {
    current: Type.Optional(
      Type.String({
        description: 'Link to navigate to the current page through the API',
        examples: ['https://unify.apideck.com/crm/companies'],
      }),
    ),
    next: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Link to navigate to the previous page through the API',
          examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjM'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Link to navigate to the previous page through the API',
          examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjE%3D'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Links', description: 'Links to navigate to previous or next pages through the API' },
)

export type Links = Static<typeof LinksSchema>

export const MetaSchema = Type.Object(
  {
    cursors: Type.Optional(
      Type.Object(
        {
          current: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Cursor to navigate to the current page of results through the API',
                examples: ['em9oby1jcm06OnBhZ2U6OjI='],
              }),
              Type.Null(),
            ]),
          ),
          next: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Cursor to navigate to the next page of results through the API',
                examples: ['em9oby1jcm06OnBhZ2U6OjM='],
              }),
              Type.Null(),
            ]),
          ),
          previous: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Cursor to navigate to the previous page of results through the API',
                examples: ['em9oby1jcm06OnBhZ2U6OjE='],
              }),
              Type.Null(),
            ]),
          ),
        },
        { description: 'Cursors to navigate to previous or next pages through the API' },
      ),
    ),
    items_on_page: Type.Optional(
      Type.Integer({
        description: 'Number of items returned in the data property of the response',
        examples: [50],
      }),
    ),
  },
  { ref: 'Meta', description: 'Response metadata' },
)

export type Meta = Static<typeof MetaSchema>

export const GetEcommerceCustomersResponseSchema = Type.Object(
  {
    data: Type.Array(EcommerceCustomerSchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['customers'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['shopify'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetEcommerceCustomersResponse' },
)

export type GetEcommerceCustomersResponse = Static<typeof GetEcommerceCustomersResponseSchema>

export const GetEcommerceOrderResponseSchema = Type.Object(
  {
    data: EcommerceOrderSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['orders'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['shopify'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetEcommerceOrderResponse' },
)

export type GetEcommerceOrderResponse = Static<typeof GetEcommerceOrderResponseSchema>

export const GetEcommerceOrdersResponseSchema = Type.Object(
  {
    data: Type.Array(EcommerceOrderSchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['orders'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['shopify'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetEcommerceOrdersResponse' },
)

export type GetEcommerceOrdersResponse = Static<typeof GetEcommerceOrdersResponseSchema>

export const GetProductResponseSchema = Type.Object(
  {
    data: EcommerceProductSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['products'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['shopify'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetProductResponse' },
)

export type GetProductResponse = Static<typeof GetProductResponseSchema>

export const GetProductsResponseSchema = Type.Object(
  {
    data: Type.Array(EcommerceProductSchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['products'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['shopify'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetProductsResponse' },
)

export type GetProductsResponse = Static<typeof GetProductsResponseSchema>

export const GetStoreResponseSchema = Type.Object(
  {
    data: EcommerceStoreSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['stores'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['shopify'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetStoreResponse' },
)

export type GetStoreResponse = Static<typeof GetStoreResponseSchema>

export const GetStoresResponseSchema = Type.Object(
  {
    data: Type.Array(EcommerceStoreSchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['stores'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['shopify'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetStoresResponse' },
)

export type GetStoresResponse = Static<typeof GetStoresResponseSchema>

export const LanguageSchema = Type.Union([
  Type.String({
    ref: 'Language',
    description: 'language code according to ISO 639-1. For the United States - EN',
    examples: ['EN'],
  }),
  Type.Null(),
])

export type Language = Static<typeof LanguageSchema>

export const LastNameSchema = Type.Union([
  Type.String({ ref: 'LastName', description: 'The last name of the person.', examples: ['Musk'] }),
  Type.Null(),
])

export type LastName = Static<typeof LastNameSchema>

export const MiddleNameSchema = Type.Union([
  Type.String({ ref: 'MiddleName', description: 'Middle name of the person.', examples: ['D.'] }),
  Type.Null(),
])

export type MiddleName = Static<typeof MiddleNameSchema>

export const NotFoundResponseSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.Union(
        [
          Type.String({ examples: ["Could not find widget with id: '123'"] }),
          Type.Object({}, { examples: [{ not_found: { entity: 'widget', id: '123' } }] }),
        ],
        {
          description:
            'Contains parameter or domain specific information related to the error and why it occurred.',
        },
      ),
    ),
    error: Type.Optional(
      Type.String({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Not Found'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Unknown Widget'],
      }),
    ),
    ref: Type.Optional(
      Type.String({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#entitynotfounderror'],
      }),
    ),
    status_code: Type.Optional(Type.Number({ description: 'HTTP status code', examples: [404] })),
    type_name: Type.Optional(
      Type.String({ description: 'The type of error returned', examples: ['EntityNotFoundError'] }),
    ),
  },
  { ref: 'NotFoundResponse' },
)

export type NotFoundResponse = Static<typeof NotFoundResponseSchema>

export const NotImplementedResponseSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.Union(
        [
          Type.String({
            examples: [
              "Failed to retrieve Widget tokenUrl from 'components.securitySchemes.OAuth2.flows'",
            ],
          }),
          Type.Object({}),
        ],
        {
          description:
            'Contains parameter or domain specific information related to the error and why it occurred.',
        },
      ),
    ),
    error: Type.Optional(
      Type.String({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Not Implemented'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Unmapped Attribute'],
      }),
    ),
    ref: Type.Optional(
      Type.String({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#mappingerror'],
      }),
    ),
    status_code: Type.Optional(Type.Number({ description: 'HTTP status code', examples: [501] })),
    type_name: Type.Optional(
      Type.String({ description: 'The type of error returned', examples: ['MappingError'] }),
    ),
  },
  { ref: 'NotImplementedResponse' },
)

export type NotImplementedResponse = Static<typeof NotImplementedResponseSchema>

export const PaymentRequiredResponseSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.String({
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
        examples: ['You have reached your limit of 2000'],
      }),
    ),
    error: Type.Optional(
      Type.String({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Payment Required'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Request Limit Reached'],
      }),
    ),
    ref: Type.Optional(
      Type.String({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#requestlimiterror'],
      }),
    ),
    status_code: Type.Optional(Type.Number({ description: 'HTTP status code', examples: [402] })),
    type_name: Type.Optional(
      Type.String({ description: 'The type of error returned', examples: ['RequestLimitError'] }),
    ),
  },
  { ref: 'PaymentRequiredResponse' },
)

export type PaymentRequiredResponse = Static<typeof PaymentRequiredResponseSchema>

export const PaymentUnitSchema = Type.Union(
  [
    Type.Literal('hour'),
    Type.Literal('week'),
    Type.Literal('month'),
    Type.Literal('year'),
    Type.Literal('paycheck'),
  ],
  {
    ref: 'PaymentUnit',
    description: 'Unit of measurement for employee compensation.',
    examples: ['year'],
  },
)

export type PaymentUnit = Static<typeof PaymentUnitSchema>

export const PhotoUrlSchema = Type.Union([
  Type.String({
    ref: 'PhotoUrl',
    description: 'The URL of the photo of a person.',
    examples: ['https://unavatar.io/elon-musk'],
  }),
  Type.Null(),
])

export type PhotoUrl = Static<typeof PhotoUrlSchema>

export const TitleSchema = Type.Union([
  Type.String({ ref: 'Title', description: 'The job title of the person.', examples: ['CEO'] }),
  Type.Null(),
])

export type Title = Static<typeof TitleSchema>

export const TooManyRequestsResponseSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.Object({ context: Type.Optional(Type.String()), error: Type.Optional(Type.Any()) }),
    ),
    error: Type.Optional(
      Type.String({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 6585)',
        examples: ['Too Many Requests'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Connector Rate Limit Error'],
      }),
    ),
    ref: Type.Optional(
      Type.String({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#connectorratelimiterror'],
      }),
    ),
    status_code: Type.Optional(Type.Number({ description: 'HTTP status code', examples: [429] })),
    type_name: Type.Optional(
      Type.String({
        description: 'The type of error returned',
        examples: ['ConnectorRateLimitError'],
      }),
    ),
  },
  { ref: 'TooManyRequestsResponse' },
)

export type TooManyRequestsResponse = Static<typeof TooManyRequestsResponseSchema>

export const UnauthorizedResponseSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.String({
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
        examples: ['Failed to generate valid JWT Session. Verify applicationId is correct'],
      }),
    ),
    error: Type.Optional(
      Type.String({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Unauthorized'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Unauthorized Request'],
      }),
    ),
    ref: Type.Optional(
      Type.String({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#unauthorizederror'],
      }),
    ),
    status_code: Type.Optional(Type.Number({ description: 'HTTP status code', examples: [401] })),
    type_name: Type.Optional(
      Type.String({ description: 'The type of error returned', examples: ['UnauthorizedError'] }),
    ),
  },
  { ref: 'UnauthorizedResponse' },
)

export type UnauthorizedResponse = Static<typeof UnauthorizedResponseSchema>

export const UnexpectedErrorResponseSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.Union(
        [
          Type.String({ examples: ['Missing Header: x-apideck-consumer-id'] }),
          Type.Object({}, { examples: [{ missing: [{ 'x-apideck-consumer-id': 'required' }] }] }),
        ],
        {
          description:
            'Contains parameter or domain specific information related to the error and why it occurred.',
        },
      ),
    ),
    error: Type.Optional(
      Type.String({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Bad Request'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Invalid Params'],
      }),
    ),
    ref: Type.Optional(
      Type.String({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#unauthorizederror'],
      }),
    ),
    status_code: Type.Optional(Type.Number({ description: 'HTTP status code', examples: [400] })),
    type_name: Type.Optional(
      Type.String({
        description: 'The type of error returned',
        examples: ['RequestHeadersValidationError'],
      }),
    ),
  },
  { ref: 'UnexpectedErrorResponse' },
)

export type UnexpectedErrorResponse = Static<typeof UnexpectedErrorResponseSchema>

export const UnprocessableResponseSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.String({
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
        examples: ['Unprocessable request, please verify your request headers and body.'],
      }),
    ),
    error: Type.Optional(
      Type.String({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Unprocessable Entity'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Invalid State'],
      }),
    ),
    ref: Type.Optional(
      Type.String({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#invalidstateerror'],
      }),
    ),
    status_code: Type.Optional(Type.Number({ description: 'HTTP status code', examples: [422] })),
    type_name: Type.Optional(
      Type.String({ description: 'The type of error returned', examples: ['InvalidStateError'] }),
    ),
  },
  { ref: 'UnprocessableResponse' },
)

export type UnprocessableResponse = Static<typeof UnprocessableResponseSchema>

export const UpdateEcommerceCustomerResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['customers'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['shopify'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'UpdateEcommerceCustomerResponse' },
)

export type UpdateEcommerceCustomerResponse = Static<typeof UpdateEcommerceCustomerResponseSchema>

export const UpdateEcommerceOrderResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['orders'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['shopify'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'UpdateEcommerceOrderResponse' },
)

export type UpdateEcommerceOrderResponse = Static<typeof UpdateEcommerceOrderResponseSchema>

export const UpdateProductResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['products'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['shopify'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'UpdateProductResponse' },
)

export type UpdateProductResponse = Static<typeof UpdateProductResponseSchema>

export const WebsiteSchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.String({ examples: ['12345'] }), Type.Null()])),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('primary'),
          Type.Literal('secondary'),
          Type.Literal('work'),
          Type.Literal('personal'),
          Type.Literal('other'),
        ],
        { examples: ['primary'] },
      ),
    ),
    url: Type.String({ minLength: 1, examples: ['http://example.com'] }),
  },
  { ref: 'Website', additionalProperties: false },
)

export type Website = Static<typeof WebsiteSchema>

export const ApplicationIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ConsumerIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CursorParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.String(), Type.Null()])),
)
export const CustomersFilterParamsSchema = resolver(
  toStandardSchemaV1(EcommerceCustomersFilterSchema),
)
export const FieldsParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.String(), Type.Null()])),
)
export const IdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 200,
          () => 'must be <= 200',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const OrdersFilterParamsSchema = resolver(toStandardSchemaV1(EcommerceOrdersFilterSchema))
export const RawParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'false',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const ServiceIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const ApiKeySecurityScheme = {
  description:
    'To use API you have to sign up and get your own API key. Unify API accounts have sandbox mode and live mode API keys. \nTo change modes just use the appropriate key to get a live or test object. You can find your API keys on the unify settings of your Apideck app.\nYour Apideck application_id can also be found on the same page.\n\nAuthenticate your API requests by including your test or live secret API key in the request header. \n\n- Bearer authorization header: `Authorization: Bearer <your-apideck-api-key>`\n- Application id header: `x-apideck-app-id: <your-apideck-app-id>`\n\nYou should use the public keys on the SDKs and the secret keys to authenticate API requests.\n\n**Do not share or include your secret API keys on client side code.** Your API keys carry significant privileges. Please ensure to keep them 100% secure and be sure to not share your secret API keys in areas that are publicly accessible like GitHub.\n\nLearn how to set the Authorization header inside Postman https://learning.postman.com/docs/postman/sending-api-requests/authorization/#api-key\n\nGo to Unify to grab your API KEY https://app.apideck.com/unify/api-keys\n',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}

export const BadRequestResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(BadRequestResponseSchema)) },
  },
  description: 'Bad Request',
}
export const CreateEcommerceCustomerResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(CreateEcommerceCustomerResponseSchema)),
    },
  },
  description: 'Customers',
}
export const CreateEcommerceOrderResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(CreateEcommerceOrderResponseSchema)),
    },
  },
  description: 'Orders',
}
export const CreateProductResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CreateProductResponseSchema)) },
  },
  description: 'Products',
}
export const DeleteEcommerceCustomerResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(DeleteEcommerceCustomerResponseSchema)),
    },
  },
  description: 'Customers',
}
export const DeleteEcommerceOrderResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(DeleteEcommerceOrderResponseSchema)),
    },
  },
  description: 'Orders',
}
export const DeleteProductResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeleteProductResponseSchema)) },
  },
  description: 'Products',
}
export const GetEcommerceCustomerResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetEcommerceCustomerResponseSchema)),
    },
  },
  description: 'Customers',
}
export const GetEcommerceCustomersResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(GetEcommerceCustomersResponseSchema)),
    },
  },
  description: 'Customers',
}
export const GetEcommerceOrderResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetEcommerceOrderResponseSchema)) },
  },
  description: 'Orders',
}
export const GetEcommerceOrdersResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetEcommerceOrdersResponseSchema)) },
  },
  description: 'Orders',
}
export const GetProductResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetProductResponseSchema)) },
  },
  description: 'Products',
}
export const GetProductsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetProductsResponseSchema)) },
  },
  description: 'Products',
}
export const GetStoreResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(GetStoreResponseSchema)) } },
  description: 'Stores',
}
export const GetStoresResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetStoresResponseSchema)) },
  },
  description: 'Stores',
}
export const NotFoundResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(NotFoundResponseSchema)) } },
  description: 'The specified resource was not found',
}
export const NotImplementedResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(NotImplementedResponseSchema)) },
  },
  description: 'Not Implemented',
}
export const PaymentRequiredResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(PaymentRequiredResponseSchema)) },
  },
  description: 'Payment Required',
}
export const UnauthorizedResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UnauthorizedResponseSchema)) },
  },
  description: 'Unauthorized',
}
export const UnexpectedErrorResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UnexpectedErrorResponseSchema)) },
  },
  description: 'Unexpected error',
}
export const UnprocessableResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UnprocessableResponseSchema)) },
  },
  description: 'Unprocessable',
}
export const UpdateEcommerceCustomerResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(UpdateEcommerceCustomerResponseSchema)),
    },
  },
  description: 'Customers',
}
export const UpdateEcommerceOrderResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(UpdateEcommerceOrderResponseSchema)),
    },
  },
  description: 'Orders',
}
export const UpdateProductResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UpdateProductResponseSchema)) },
  },
  description: 'Products',
}
