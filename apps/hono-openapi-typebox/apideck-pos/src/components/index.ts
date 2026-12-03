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

export const ActiveSchema = Type.Union([
  Type.Boolean({ ref: 'Active', examples: [true] }),
  Type.Null(),
])

export type Active = Static<typeof ActiveSchema>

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

export const AvailableSchema = Type.Union([
  Type.Boolean({ ref: 'Available', examples: [true] }),
  Type.Null(),
])

export type Available = Static<typeof AvailableSchema>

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

export const CreateItemResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Items'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['square'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'CreateItemResponse' },
)

export type CreateItemResponse = Static<typeof CreateItemResponseSchema>

export const CreateLocationResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Locations'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['square'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'CreateLocationResponse' },
)

export type CreateLocationResponse = Static<typeof CreateLocationResponseSchema>

export const CreateMerchantResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Merchants'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['square'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'CreateMerchantResponse' },
)

export type CreateMerchantResponse = Static<typeof CreateMerchantResponseSchema>

export const CreateModifierGroupResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
    resource: Type.String({
      description: 'Unified API resource name',
      examples: ['ModifierGroups'],
    }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['square'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'CreateModifierGroupResponse' },
)

export type CreateModifierGroupResponse = Static<typeof CreateModifierGroupResponseSchema>

export const CreateModifierResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Modifiers'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['square'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'CreateModifierResponse' },
)

export type CreateModifierResponse = Static<typeof CreateModifierResponseSchema>

export const CreateOrderResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['orders'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['clover'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'CreateOrderResponse' },
)

export type CreateOrderResponse = Static<typeof CreateOrderResponseSchema>

export const CreateOrderTypeResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['OrderTypes'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['clover'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'CreateOrderTypeResponse' },
)

export type CreateOrderTypeResponse = Static<typeof CreateOrderTypeResponseSchema>

export const CreatePosPaymentResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['PosPayments'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['square'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'CreatePosPaymentResponse' },
)

export type CreatePosPaymentResponse = Static<typeof CreatePosPaymentResponseSchema>

export const CreateTenderResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Tenders'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['clover'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'CreateTenderResponse' },
)

export type CreateTenderResponse = Static<typeof CreateTenderResponseSchema>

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

export const DeleteItemResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['delete'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Items'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['square'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'DeleteItemResponse' },
)

export type DeleteItemResponse = Static<typeof DeleteItemResponseSchema>

export const DeleteLocationResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['delete'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Locations'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['square'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'DeleteLocationResponse' },
)

export type DeleteLocationResponse = Static<typeof DeleteLocationResponseSchema>

export const DeleteMerchantResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['delete'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Merchants'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['square'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'DeleteMerchantResponse' },
)

export type DeleteMerchantResponse = Static<typeof DeleteMerchantResponseSchema>

export const DeleteModifierGroupResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['delete'] }),
    resource: Type.String({
      description: 'Unified API resource name',
      examples: ['ModifierGroups'],
    }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['square'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'DeleteModifierGroupResponse' },
)

export type DeleteModifierGroupResponse = Static<typeof DeleteModifierGroupResponseSchema>

export const DeleteModifierResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['delete'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Modifiers'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['square'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'DeleteModifierResponse' },
)

export type DeleteModifierResponse = Static<typeof DeleteModifierResponseSchema>

export const DeleteOrderResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['delete'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['orders'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['clover'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'DeleteOrderResponse' },
)

export type DeleteOrderResponse = Static<typeof DeleteOrderResponseSchema>

export const DeleteOrderTypeResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['delete'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['OrderTypes'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['clover'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'DeleteOrderTypeResponse' },
)

export type DeleteOrderTypeResponse = Static<typeof DeleteOrderTypeResponseSchema>

export const DeletePosPaymentResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['delete'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['PosPayments'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['square'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'DeletePosPaymentResponse' },
)

export type DeletePosPaymentResponse = Static<typeof DeletePosPaymentResponseSchema>

export const DeleteTenderResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['delete'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Tenders'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['clover'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'DeleteTenderResponse' },
)

export type DeleteTenderResponse = Static<typeof DeleteTenderResponseSchema>

export const DeletedSchema = Type.Union([
  Type.Boolean({ ref: 'Deleted', examples: [true] }),
  Type.Null(),
])

export type Deleted = Static<typeof DeletedSchema>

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

export const IdSchema = Type.String({
  ref: 'Id',
  description: 'A unique identifier for an object.',
  examples: ['12345'],
  readOnly: true,
})

export type Id = Static<typeof IdSchema>

export const HiddenSchema = Type.Union([
  Type.Boolean({ ref: 'Hidden', examples: [true] }),
  Type.Null(),
])

export type Hidden = Static<typeof HiddenSchema>

export const IdempotencyKeySchema = Type.String({
  ref: 'IdempotencyKey',
  maxLength: 45,
  description:
    'A value you specify that uniquely identifies this request among requests you have sent.',
  examples: ['random_string'],
})

export type IdempotencyKey = Static<typeof IdempotencyKeySchema>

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

export const SequenceSchema = Type.Union([
  Type.Number({ ref: 'Sequence', examples: [1] }),
  Type.Null(),
])

export type Sequence = Static<typeof SequenceSchema>

export const ItemSchema = Type.Object(
  {
    abbreviation: Type.Optional(Type.String({ examples: ['Ch'] })),
    absent_at_location_ids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of locations where the object is not present, even if present_at_all_locations is true. This can include locations that are deactivated.',
        examples: [['12345', '67890']],
      }),
    ),
    available: Type.Optional(AvailableSchema),
    available_for_pickup: Type.Optional(Type.Boolean({ examples: [false] })),
    available_online: Type.Optional(Type.Boolean({ examples: [false] })),
    categories: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(IdSchema),
          image_ids: Type.Optional(Type.Array(IdSchema)),
          name: Type.Optional(Type.String()),
        }),
        { examples: [[{ id: '12345', image_ids: ['12345', '67890'], name: 'Food' }]] },
      ),
    ),
    code: Type.Optional(
      Type.String({ description: 'Product code, e.g. UPC or EAN', examples: ['11910345'] }),
    ),
    cost: Type.Optional(Type.Number({ examples: [2] })),
    created_at: Type.Optional(CreatedAtSchema),
    created_by: Type.Optional(CreatedBySchema),
    deleted: Type.Optional(DeletedSchema),
    description: Type.Optional(Type.String({ examples: ['Hot Chocolate'] })),
    hidden: Type.Optional(HiddenSchema),
    id: Type.Optional(Type.String({ examples: ['#cocoa'] })),
    idempotency_key: Type.Optional(IdempotencyKeySchema),
    modifier_groups: Type.Optional(
      Type.Array(Type.Object({ id: Type.Optional(IdSchema) }), { examples: [[{ id: '12345' }]] }),
    ),
    name: Type.String({ examples: ['Cocoa'] }),
    options: Type.Optional(
      Type.Array(
        Type.Object({
          attribute_id: Type.Optional(Type.String({ examples: ['12345'] })),
          id: Type.Optional(Type.String({ examples: ['12345'] })),
          name: Type.Optional(Type.String({ examples: ['Option 1'] })),
        }),
        { description: "List of options pertaining to this item's attribute variation" },
      ),
    ),
    present_at_all_locations: Type.Optional(Type.Boolean({ examples: [false] })),
    price_amount: Type.Optional(Type.Number({ examples: [10] })),
    price_currency: Type.Optional(CurrencySchema),
    pricing_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('fixed'),
          Type.Literal('variable'),
          Type.Literal('per_unit'),
          Type.Literal('other'),
        ],
        { examples: ['fixed'] },
      ),
    ),
    product_type: Type.Optional(
      Type.Union([Type.Literal('regular'), Type.Literal('other')], { examples: ['regular'] }),
    ),
    sku: Type.Optional(Type.String({ description: 'SKU of the item', examples: ['11910345'] })),
    tax_ids: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of Tax IDs for the product.',
        examples: [['12345', '67890']],
      }),
    ),
    updated_at: Type.Optional(UpdatedAtSchema),
    updated_by: Type.Optional(UpdatedBySchema),
    variations: Type.Optional(
      Type.Array(
        Type.Object({
          created_at: Type.Optional(CreatedAtSchema),
          id: Type.Optional(IdSchema),
          item_id: Type.Optional(IdSchema),
          name: Type.Optional(Type.String({ examples: ['Variation'] })),
          present_at_all_locations: Type.Optional(Type.Boolean({ examples: [false] })),
          price_amount: Type.Optional(Type.Number({ examples: [10] })),
          price_currency: Type.Optional(CurrencySchema),
          pricing_type: Type.Optional(
            Type.Union([Type.Literal('fixed'), Type.Literal('variable'), Type.Literal('other')], {
              examples: ['fixed'],
            }),
          ),
          sequence: Type.Optional(SequenceSchema),
          sku: Type.Optional(Type.String({ examples: ['11910345'] })),
          stockable: Type.Optional(Type.Boolean({ examples: [false] })),
          updated_at: Type.Optional(UpdatedAtSchema),
          version: Type.Optional(UpdatedBySchema),
        }),
        {
          examples: [
            [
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
          ],
        },
      ),
    ),
    version: Type.Optional(UpdatedBySchema),
  },
  { ref: 'Item', additionalProperties: false },
)

export type Item = Static<typeof ItemSchema>

export const GetItemResponseSchema = Type.Object(
  {
    data: ItemSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Items'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['square'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetItemResponse' },
)

export type GetItemResponse = Static<typeof GetItemResponseSchema>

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

export const GetItemsResponseSchema = Type.Object(
  {
    data: Type.Array(ItemSchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Items'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['square'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetItemsResponse' },
)

export type GetItemsResponse = Static<typeof GetItemsResponseSchema>

export const LocationSchema = Type.Object(
  {
    address: Type.Optional(AddressSchema),
    business_name: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The business name of the location',
          examples: ['Dunkin Donuts LLC'],
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(CreatedAtSchema),
    created_by: Type.Optional(CreatedBySchema),
    currency: Type.Optional(CurrencySchema),
    id: Type.Optional(IdSchema),
    merchant_id: Type.Optional(Type.String({ examples: ['12345'] })),
    name: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the location', examples: ['Dunkin Donuts'] }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('active'), Type.Literal('inactive'), Type.Literal('other')], {
          description: 'Status of this location.',
          examples: ['active'],
        }),
        Type.Null(),
      ]),
    ),
    updated_at: Type.Optional(UpdatedAtSchema),
    updated_by: Type.Optional(UpdatedBySchema),
  },
  { ref: 'Location', additionalProperties: false },
)

export type Location = Static<typeof LocationSchema>

export const GetLocationResponseSchema = Type.Object(
  {
    data: LocationSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Locations'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['square'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetLocationResponse' },
)

export type GetLocationResponse = Static<typeof GetLocationResponseSchema>

export const GetLocationsResponseSchema = Type.Object(
  {
    data: Type.Array(LocationSchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Locations'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['square'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetLocationsResponse' },
)

export type GetLocationsResponse = Static<typeof GetLocationsResponseSchema>

export const ServiceChargeSchema = Type.Object(
  {
    active: Type.Optional(ActiveSchema),
    amount: Type.Optional(Type.Number({ examples: [27500] })),
    currency: Type.Optional(CurrencySchema),
    id: Type.Optional(IdSchema),
    name: Type.Optional(
      Type.String({ description: 'Service charge name', examples: ['Charge for delivery'] }),
    ),
    percentage: Type.Optional(
      Type.Number({
        description:
          'Service charge percentage. Use this field to calculate the amount of the service charge. Pass a percentage and amount at the same time.',
        examples: [12.5],
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('auto_gratuity'), Type.Literal('custom')], {
        description: 'The type of the service charge.',
      }),
    ),
  },
  { ref: 'ServiceCharge' },
)

export type ServiceCharge = Static<typeof ServiceChargeSchema>

export const MerchantSchema = Type.Object(
  {
    address: Type.Optional(AddressSchema),
    created_at: Type.Optional(CreatedAtSchema),
    created_by: Type.Optional(CreatedBySchema),
    currency: Type.Optional(CurrencySchema),
    id: Type.Optional(IdSchema),
    language: Type.Optional(
      Type.Union([
        Type.String({
          description: 'language code according to ISO 639-1. For the United States - EN',
          examples: ['EN'],
        }),
        Type.Null(),
      ]),
    ),
    main_location_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'The main location ID of the merchant', examples: ['12345'] }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the merchant', examples: ['Dunkin Donuts'] }),
        Type.Null(),
      ]),
    ),
    owner_id: Type.Optional(Type.String({ examples: ['12345'] })),
    service_charges: Type.Optional(Type.Array(ServiceChargeSchema)),
    status: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('active'), Type.Literal('inactive'), Type.Literal('other')], {
          description: 'Status of this merchant.',
          examples: ['active'],
        }),
        Type.Null(),
      ]),
    ),
    updated_at: Type.Optional(UpdatedAtSchema),
    updated_by: Type.Optional(UpdatedBySchema),
  },
  { ref: 'Merchant', additionalProperties: false },
)

export type Merchant = Static<typeof MerchantSchema>

export const GetMerchantResponseSchema = Type.Object(
  {
    data: MerchantSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Merchants'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['square'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetMerchantResponse' },
)

export type GetMerchantResponse = Static<typeof GetMerchantResponseSchema>

export const GetMerchantsResponseSchema = Type.Object(
  {
    data: Type.Array(MerchantSchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Merchants'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['square'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetMerchantsResponse' },
)

export type GetMerchantsResponse = Static<typeof GetMerchantsResponseSchema>

export const ModifierGroupSchema = Type.Object(
  {
    alternate_name: Type.Optional(Type.String({ examples: ['Modifier New'] })),
    created_at: Type.Optional(CreatedAtSchema),
    created_by: Type.Optional(CreatedBySchema),
    deleted: Type.Optional(DeletedSchema),
    id: Type.Optional(IdSchema),
    maximum_allowed: Type.Optional(Type.Integer({ examples: [5] })),
    minimum_required: Type.Optional(Type.Integer({ examples: [1] })),
    modifiers: Type.Optional(
      Type.Array(
        Type.Object({
          alternate_name: Type.Optional(Type.String({ examples: ['Modifier New'] })),
          available: Type.Optional(AvailableSchema),
          currency: Type.Optional(CurrencySchema),
          id: Type.Optional(Type.String({ examples: ['12345'] })),
          name: Type.Optional(Type.String({ examples: ['Modifier'] })),
          price_amount: Type.Optional(Type.Number({ examples: [10] })),
        }),
      ),
    ),
    name: Type.Optional(Type.String({ examples: ['Modifier'] })),
    present_at_all_locations: Type.Optional(Type.Boolean({ examples: [false] })),
    row_version: Type.Optional(RowVersionSchema),
    selection_type: Type.Optional(
      Type.Union([Type.Literal('single'), Type.Literal('multiple')], { examples: ['single'] }),
    ),
    updated_at: Type.Optional(UpdatedAtSchema),
    updated_by: Type.Optional(UpdatedBySchema),
  },
  { ref: 'ModifierGroup', additionalProperties: false },
)

export type ModifierGroup = Static<typeof ModifierGroupSchema>

export const GetModifierGroupResponseSchema = Type.Object(
  {
    data: ModifierGroupSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({
      description: 'Unified API resource name',
      examples: ['ModifierGroups'],
    }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['square'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetModifierGroupResponse' },
)

export type GetModifierGroupResponse = Static<typeof GetModifierGroupResponseSchema>

export const GetModifierGroupsResponseSchema = Type.Object(
  {
    data: Type.Array(ModifierGroupSchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({
      description: 'Unified API resource name',
      examples: ['ModifierGroups'],
    }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['square'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetModifierGroupsResponse' },
)

export type GetModifierGroupsResponse = Static<typeof GetModifierGroupsResponseSchema>

export const ModifierSchema = Type.Object(
  {
    alternate_name: Type.Optional(Type.String({ examples: ['Modifier New'] })),
    available: Type.Optional(AvailableSchema),
    created_at: Type.Optional(CreatedAtSchema),
    created_by: Type.Optional(CreatedBySchema),
    currency: Type.Optional(CurrencySchema),
    id: Type.Optional(IdSchema),
    idempotency_key: Type.Optional(IdempotencyKeySchema),
    modifier_group_id: Type.String({ examples: ['123'] }),
    name: Type.String({ examples: ['Modifier'] }),
    price_amount: Type.Optional(Type.Number({ examples: [10] })),
    updated_at: Type.Optional(UpdatedAtSchema),
    updated_by: Type.Optional(UpdatedBySchema),
  },
  { ref: 'Modifier', additionalProperties: false },
)

export type Modifier = Static<typeof ModifierSchema>

export const GetModifierResponseSchema = Type.Object(
  {
    data: ModifierSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Modifiers'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['square'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetModifierResponse' },
)

export type GetModifierResponse = Static<typeof GetModifierResponseSchema>

export const GetModifiersResponseSchema = Type.Object(
  {
    data: Type.Array(ModifierSchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Modifiers'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['square'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetModifiersResponse' },
)

export type GetModifiersResponse = Static<typeof GetModifiersResponseSchema>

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

export const QuantitySchema = Type.Union([
  Type.Number({ ref: 'Quantity', examples: [1] }),
  Type.Null(),
])

export type Quantity = Static<typeof QuantitySchema>

export const UnitPriceSchema = Type.Union([
  Type.Number({ ref: 'UnitPrice', examples: [27500.5] }),
  Type.Null(),
])

export type UnitPrice = Static<typeof UnitPriceSchema>

export const ServiceChargesSchema = Type.Array(ServiceChargeSchema, {
  ref: 'ServiceCharges',
  description: 'Optional service charges or gratuity tip applied to the order.',
})

export type ServiceCharges = Static<typeof ServiceChargesSchema>

export const PercentageSchema = Type.Number({ ref: 'Percentage', examples: [15] })

export type Percentage = Static<typeof PercentageSchema>

export const VersionSchema = Type.Union([
  Type.String({ ref: 'Version', examples: ['230320320320'] }),
  Type.Null(),
])

export type Version = Static<typeof VersionSchema>

export const PaymentCardSchema = Type.Union([
  Type.Object(
    {
      billing_address: Type.Optional(AddressSchema),
      bin: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The first six digits of the card number, known as the Bank Identification Number (BIN).',
            examples: ['41111'],
          }),
          Type.Null(),
        ]),
      ),
      card_brand: Type.Optional(
        Type.Union([
          Type.Union(
            [
              Type.Literal('visa'),
              Type.Literal('mastercard'),
              Type.Literal('amex'),
              Type.Literal('discover'),
              Type.Literal('discover-diners'),
              Type.Literal('jcb'),
              Type.Literal('china-unionpay'),
              Type.Literal('square-gift-card'),
              Type.Literal('square-capital-card'),
              Type.Literal('interac'),
              Type.Literal('eftpos'),
              Type.Literal('felica'),
              Type.Literal('ebt'),
              Type.Literal('other'),
            ],
            {
              description:
                'The first six digits of the card number, known as the Bank Identification Number (BIN).',
            },
          ),
          Type.Null(),
        ]),
      ),
      card_type: Type.Optional(
        Type.Union([
          Type.Union(
            [
              Type.Literal('credit'),
              Type.Literal('debit'),
              Type.Literal('prepaid'),
              Type.Literal('other'),
            ],
            { examples: ['credit'] },
          ),
          Type.Null(),
        ]),
      ),
      cardholder_name: Type.Optional(
        Type.Union([Type.String({ examples: ['John Doe'] }), Type.Null()]),
      ),
      customer_id: Type.Optional(Type.Union([Type.String({ examples: ['12345'] }), Type.Null()])),
      enabled: Type.Optional(
        Type.Union([
          Type.Boolean({
            description: 'Indicates whether or not a card can be used for payments.',
            examples: [true],
          }),
          Type.Null(),
        ]),
      ),
      exp_month: Type.Optional(
        Type.Union([
          Type.Integer({
            minimum: 1,
            maximum: 12,
            description:
              'The expiration month of the associated card as an integer between 1 and 12.',
            examples: [1],
          }),
          Type.Null(),
        ]),
      ),
      exp_year: Type.Optional(
        Type.Union([
          Type.Integer({
            description: "The four-digit year of the card's expiration date.",
            examples: [2022],
          }),
          Type.Null(),
        ]),
      ),
      fingerprint: Type.Optional(
        Type.Union([
          Type.String({
            examples: [
              ' Intended as a POS-assigned identifier, based on the card number, to identify the card across multiple locations within a single application.',
            ],
          }),
          Type.Null(),
        ]),
      ),
      id: Type.Optional(IdSchema),
      last_4: Type.Optional(
        Type.Union([
          Type.String({ examples: ['The last 4 digits of the card number.'] }),
          Type.Null(),
        ]),
      ),
      merchant_id: Type.Optional(Type.String({ examples: ['12345'] })),
      prepaid_type: Type.Optional(
        Type.Union([
          Type.Union(
            [Type.Literal('non-prepaid'), Type.Literal('prepaid'), Type.Literal('unknown')],
            { examples: ['prepaid'] },
          ),
          Type.Null(),
        ]),
      ),
      reference_id: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'An optional user-defined reference ID that associates this record with another entity in an external system. For example, a customer ID from an external customer management system.',
            examples: ['card-001'],
          }),
          Type.Null(),
        ]),
      ),
      version: Type.Optional(VersionSchema),
    },
    {
      ref: 'PaymentCard',
      additionalProperties: false,
      description: "A card's non-confidential details.",
    },
  ),
  Type.Null(),
])

export type PaymentCard = Static<typeof PaymentCardSchema>

export const OrderSchema = Type.Object(
  {
    closed_date: Type.Optional(
      Type.Union([Type.String({ format: 'date', examples: ['2022-08-13'] }), Type.Null()]),
    ),
    created_at: Type.Optional(CreatedAtSchema),
    created_by: Type.Optional(CreatedBySchema),
    currency: Type.Optional(CurrencySchema),
    customer_id: Type.Optional(Type.String({ examples: ['12345'] })),
    customers: Type.Optional(
      Type.Array(
        Type.Object({
          emails: Type.Optional(Type.Array(EmailSchema)),
          first_name: Type.Optional(Type.Union([Type.String({ examples: ['Elon'] }), Type.Null()])),
          id: Type.Optional(Type.String({ examples: ['12345'] })),
          last_name: Type.Optional(Type.Union([Type.String({ examples: ['Musk'] }), Type.Null()])),
          middle_name: Type.Optional(Type.Union([Type.String({ examples: ['D.'] }), Type.Null()])),
          phone_numbers: Type.Optional(Type.Array(PhoneNumberSchema)),
        }),
      ),
    ),
    discounts: Type.Optional(
      Type.Array(
        Type.Object({
          amount: Type.Optional(Type.Integer({ examples: [27500] })),
          currency: Type.Optional(CurrencySchema),
          id: Type.Optional(IdSchema),
          name: Type.Optional(Type.String({ examples: ['10% off'] })),
          product_id: Type.Optional(IdSchema),
          scope: Type.Optional(
            Type.Union([Type.Literal('order'), Type.Literal('line_item')], { examples: ['order'] }),
          ),
          type: Type.Optional(
            Type.Union([Type.Literal('percentage'), Type.Literal('flat_fee')], {
              examples: ['percentage'],
            }),
          ),
        }),
      ),
    ),
    employee_id: Type.Optional(Type.String({ examples: ['12345'] })),
    fulfillments: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(Type.String({ examples: ['12345'] })),
          pickup_details: Type.Optional(
            Type.Object({
              accepted_at: Type.Optional(
                Type.Union([
                  Type.String({
                    format: 'date-time',
                    examples: ['2020-09-30T07:43:32.000Z'],
                    readOnly: true,
                  }),
                  Type.Null(),
                ]),
              ),
              auto_complete_duration: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      "The duration of time after which an open and accepted pickup fulfillment is automatically moved to the COMPLETED state. The duration must be in RFC 3339 format (for example, 'P1W3D').",
                    examples: ['P1W3D'],
                  }),
                  Type.Null(),
                ]),
              ),
              cancel_reason: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'A description of why the pickup was canceled.',
                    examples: ['Not hungry'],
                  }),
                  Type.Null(),
                ]),
              ),
              canceled_at: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Indicating when the fulfillment was canceled. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                  examples: ['2016-09-04T23:59:33.123Z'],
                }),
              ),
              curbside_pickup_details: Type.Optional(
                Type.Object(
                  {
                    buyer_arrived_at: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description:
                          'Indicating when the buyer arrived and is waiting for pickup. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                        examples: ['2016-09-04T23:59:33.123Z'],
                      }),
                    ),
                    curbside_details: Type.Optional(
                      Type.String({
                        maxLength: 250,
                        description:
                          'Specific details for curbside pickup, such as parking number and vehicle model.',
                      }),
                    ),
                  },
                  { description: 'Specific details for curbside pickup.' },
                ),
              ),
              expired_at: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Indicating when the fulfillment expired. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                  examples: ['2016-09-04T23:59:33.123Z'],
                }),
              ),
              expires_at: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Indicating when this fulfillment expires if it is not accepted. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z"). The expiration time can only be set up to 7 days in the future.\nIf `expires_at` is not set, this pickup fulfillment is automatically accepted when \nplaced.',
                  examples: ['2016-09-04T23:59:33.123Z'],
                }),
              ),
              is_curbside_pickup: Type.Optional(
                Type.Boolean({
                  description:
                    'If set to `true`, indicates that this pickup order is for curbside pickup, not in-store pickup.',
                }),
              ),
              note: Type.Optional(
                Type.String({
                  description:
                    'A note meant to provide additional instructions about the pickup\nfulfillment displayed in the Square Point of Sale application and set by the API.',
                  examples: ['Pickup in the back.'],
                }),
              ),
              picked_up_at: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Indicating when the fulfillment was picked up by the recipient. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                  examples: ['2016-09-04T23:59:33.123Z'],
                }),
              ),
              pickup_at: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'The timestamp that represents the start of the pickup window. Must be in RFC 3339 timestamp format, e.g., \n"2016-09-04T23:59:33.123Z".\n\nFor fulfillments with the schedule type `ASAP`, this is automatically set\nto the current time plus the expected duration to prepare the fulfillment.',
                  examples: ['2016-09-04T23:59:33.123Z'],
                }),
              ),
              pickup_window_duration: Type.Optional(
                Type.String({
                  description:
                    'The window of time in which the order should be picked up after the `pickup_at` timestamp.\nMust be in RFC 3339 duration format, e.g., "P1W3D". Can be used as an\ninformational guideline for merchants.',
                  examples: ['P1W3D'],
                }),
              ),
              placed_at: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Indicating when the fulfillment was placed. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                  examples: ['2016-09-04T23:59:33.123Z'],
                }),
              ),
              prep_time_duration: Type.Optional(
                Type.String({
                  description:
                    'The duration of time it takes to prepare this fulfillment.\nThe duration must be in RFC 3339 format (for example, "P1W3D").',
                  examples: ['P1W3D'],
                }),
              ),
              ready_at: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Indicating when the fulfillment is marked as ready for pickup. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                  examples: ['2016-09-04T23:59:33.123Z'],
                }),
              ),
              recipient: Type.Optional(
                Type.Object({
                  address: Type.Optional(AddressSchema),
                  customer_id: Type.Optional(Type.String({ examples: ['12345'] })),
                  display_name: Type.Optional(Type.String({ examples: ['Elon Musk'] })),
                  email: Type.Optional(EmailSchema),
                  phone_number: Type.Optional(PhoneNumberSchema),
                }),
              ),
              rejected_at: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Indicating when the fulfillment was rejected. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                  examples: ['2016-09-04T23:59:33.123Z'],
                }),
              ),
              schedule_type: Type.Optional(
                Type.Literal('scheduled', {
                  description: 'The schedule type of the pickup fulfillment.',
                }),
              ),
            }),
          ),
          shipment_details: Type.Optional(Type.Object({})),
          status: Type.Optional(
            Type.Union(
              [
                Type.Literal('proposed'),
                Type.Literal('reserved'),
                Type.Literal('prepared'),
                Type.Literal('completed'),
                Type.Literal('cancelled'),
                Type.Literal('failed'),
                Type.Literal('other'),
              ],
              { description: 'The state of the fulfillment.' },
            ),
          ),
          type: Type.Optional(
            Type.Union([Type.Literal('pickup'), Type.Literal('shipment')], {
              examples: ['shipment'],
            }),
          ),
        }),
      ),
    ),
    id: Type.Optional(IdSchema),
    idempotency_key: Type.Optional(IdempotencyKeySchema),
    line_items: Type.Optional(
      Type.Array(
        Type.Object({
          applied_discounts: Type.Optional(
            Type.Array(
              Type.Object({
                amount: Type.Optional(Type.Integer({ examples: [27500] })),
                currency: Type.Optional(CurrencySchema),
                discount_id: Type.Optional(Type.String({ examples: ['12345'] })),
                id: Type.Optional(IdSchema),
              }),
            ),
          ),
          applied_taxes: Type.Optional(
            Type.Array(
              Type.Object({
                amount: Type.Optional(Type.Integer({ examples: [27500] })),
                currency: Type.Optional(CurrencySchema),
                id: Type.Optional(IdSchema),
                tax_id: Type.Optional(Type.String({ examples: ['sales-tax'] })),
              }),
            ),
          ),
          id: Type.Optional(IdSchema),
          item: Type.Optional(Type.Object({ id: Type.Optional(IdSchema) })),
          modifiers: Type.Optional(
            Type.Array(
              Type.Object({
                alternate_name: Type.Optional(Type.String({ examples: ['Modifier New'] })),
                amount: Type.Optional(Type.Integer({ examples: [27500] })),
                currency: Type.Optional(CurrencySchema),
                id: Type.Optional(Type.String({ examples: ['12345'] })),
                modifier_group_id: Type.Optional(Type.String({ examples: ['123'] })),
                name: Type.Optional(
                  Type.String({ examples: ['New York Strip Steak - no cheese'] }),
                ),
              }),
              {
                description:
                  'Customizable options – toppings, add-ons, or special requests – create item modifiers. Modifiers that are applied to items will display on your customers’ digital receipts',
              },
            ),
          ),
          name: Type.Optional(Type.String({ examples: ['New York Strip Steak'] })),
          quantity: Type.Optional(QuantitySchema),
          total_amount: Type.Optional(
            Type.Union([Type.Integer({ examples: [27500] }), Type.Null()]),
          ),
          total_discount: Type.Optional(
            Type.Union([Type.Integer({ examples: [3000] }), Type.Null()]),
          ),
          total_tax: Type.Optional(Type.Union([Type.Integer({ examples: [2000] }), Type.Null()])),
          unit_price: Type.Optional(UnitPriceSchema),
        }),
      ),
    ),
    location_id: Type.String({ examples: ['12345'] }),
    merchant_id: Type.String({ examples: ['12345'] }),
    note: Type.Optional(
      Type.String({
        description:
          'A note with information about this order, may be printed on the order receipt and displayed in apps',
      }),
    ),
    order_date: Type.Optional(
      Type.Union([Type.String({ format: 'date', examples: ['2022-08-12'] }), Type.Null()]),
    ),
    order_number: Type.Optional(Type.String({ examples: ['1F'] })),
    order_type_id: Type.Optional(Type.String({ examples: ['12345'] })),
    payment_status: Type.Optional(
      Type.Union(
        [
          Type.Literal('open'),
          Type.Literal('paid'),
          Type.Literal('refunded'),
          Type.Literal('credited'),
          Type.Literal('partially_paid'),
          Type.Literal('partially_refunded'),
          Type.Literal('unknown'),
        ],
        { description: 'Is this order paid or not?', examples: ['open'] },
      ),
    ),
    payments: Type.Optional(
      Type.Array(
        Type.Object({
          amount: Type.Optional(Type.Integer({ examples: [27500] })),
          currency: Type.Optional(CurrencySchema),
          id: Type.Optional(IdSchema),
        }),
      ),
    ),
    reference_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An optional user-defined reference ID that associates this record with another entity in an external system. For example, a customer ID from an external customer management system.',
          examples: ['my-order-001'],
        }),
        Type.Null(),
      ]),
    ),
    refunded: Type.Optional(Type.Boolean({ examples: [false] })),
    refunds: Type.Optional(
      Type.Array(
        Type.Object({
          amount: Type.Optional(Type.Integer({ examples: [27500] })),
          currency: Type.Optional(CurrencySchema),
          id: Type.Optional(IdSchema),
          location_id: Type.Optional(IdSchema),
          reason: Type.Optional(
            Type.String({ examples: ['The reason for the refund being issued.'] }),
          ),
          status: Type.Optional(
            Type.Union([
              Type.Literal('pending'),
              Type.Literal('approved'),
              Type.Literal('rejected'),
              Type.Literal('failed'),
            ]),
          ),
          tender_id: Type.Optional(IdSchema),
          transaction_id: Type.Optional(IdSchema),
        }),
      ),
    ),
    seat: Type.Optional(Type.String({ examples: ['23F'] })),
    service_charges: Type.Optional(ServiceChargesSchema),
    source: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('in-store'),
            Type.Literal('online'),
            Type.Literal('opt'),
            Type.Literal('api'),
            Type.Literal('kiosk'),
            Type.Literal('caller-id'),
            Type.Literal('google'),
            Type.Literal('invoice'),
          ],
          {
            description: 'Source of order. Indicates the way that the order was placed.',
            examples: ['api'],
            readOnly: true,
          },
        ),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('open'),
          Type.Literal('draft'),
          Type.Literal('delivered'),
          Type.Literal('delayed'),
          Type.Literal('voided'),
          Type.Literal('completed'),
          Type.Literal('hidden'),
        ],
        {
          description:
            "Order status. Clover specific: If no value is set, the status defaults to hidden, which indicates a hidden order. A hidden order is not displayed in user interfaces and can only be retrieved by its id. When creating an order via the REST API the value must be manually set to 'open'. More info [https://docs.clover.com/reference/orderupdateorder]()",
          examples: ['open'],
        },
      ),
    ),
    table: Type.Optional(Type.String({ examples: ['1F'] })),
    taxes: Type.Optional(
      Type.Array(
        Type.Object({
          amount: Type.Optional(Type.Integer({ examples: [27500] })),
          auto_applied: Type.Optional(
            Type.Boolean({
              description:
                'Square-only: Determines whether the tax was automatically applied to the order based on the catalog configuration. For an example, see Automatically Apply Taxes to an Order. [https://developer.squareup.com/docs/orders-api/apply-taxes-and-discounts/auto-apply-taxes]()',
              examples: [true],
            }),
          ),
          currency: Type.Optional(CurrencySchema),
          id: Type.Optional(Type.String({ examples: ['state-sales-tax'] })),
          name: Type.Optional(
            Type.String({ description: "The tax's name.", examples: ['State Sales Tax'] }),
          ),
          percentage: Type.Optional(PercentageSchema),
          scope: Type.Optional(Type.Union([Type.Literal('order'), Type.Literal('line_item')])),
          type: Type.Optional(
            Type.Union([
              Type.Literal('unknown'),
              Type.Literal('additive'),
              Type.Literal('inclusive'),
            ]),
          ),
        }),
      ),
    ),
    tenders: Type.Optional(
      Type.Array(
        Type.Object({
          amount: Type.Optional(Type.Number({ examples: [27500] })),
          buyer_tendered_cash_amount: Type.Optional(
            Type.Union([
              Type.Integer({
                description:
                  'The amount (in cents) of cash tendered by the buyer. Only applicable when the tender type is cash.',
                examples: [27500],
              }),
              Type.Null(),
            ]),
          ),
          card: Type.Optional(PaymentCardSchema),
          card_entry_method: Type.Optional(
            Type.Union([
              Type.Union(
                [
                  Type.Literal('evm'),
                  Type.Literal('swiped'),
                  Type.Literal('keyed'),
                  Type.Literal('on-file'),
                  Type.Literal('contactless'),
                ],
                {
                  description:
                    'The entry method of the card. Only applicable when the tender type is card.',
                  examples: ['swiped'],
                },
              ),
              Type.Null(),
            ]),
          ),
          card_status: Type.Optional(
            Type.Union([
              Type.Union(
                [
                  Type.Literal('authorized'),
                  Type.Literal('captured'),
                  Type.Literal('failed'),
                  Type.Literal('voided'),
                ],
                {
                  description:
                    'The status of the card. Only applicable when the tender type is card.',
                  examples: ['authorized'],
                },
              ),
              Type.Null(),
            ]),
          ),
          change_back_cash_amount: Type.Optional(
            Type.Union([
              Type.Integer({
                description:
                  'The amount (in cents) of cash returned to the buyer. Only applicable when the tender type is cash.',
                examples: [27500],
              }),
              Type.Null(),
            ]),
          ),
          currency: Type.Optional(CurrencySchema),
          id: Type.Optional(IdSchema),
          location_id: Type.Optional(IdSchema),
          name: Type.Optional(Type.String({ examples: ['10% off'] })),
          note: Type.Optional(
            Type.String({
              examples: ['An optional note associated with the tender at the time of payment.'],
            }),
          ),
          payment_id: Type.Optional(IdSchema),
          percentage: Type.Optional(Type.Number({ examples: [10] })),
          total_amount: Type.Optional(
            Type.Union([Type.Integer({ examples: [27.5] }), Type.Null()]),
          ),
          total_discount: Type.Optional(Type.Union([Type.Integer({ examples: [3] }), Type.Null()])),
          total_processing_fee: Type.Optional(
            Type.Union([Type.Integer({ examples: [0] }), Type.Null()]),
          ),
          total_refund: Type.Optional(Type.Union([Type.Integer({ examples: [0] }), Type.Null()])),
          total_service_charge: Type.Optional(
            Type.Union([Type.Integer({ examples: [0] }), Type.Null()]),
          ),
          total_tax: Type.Optional(Type.Union([Type.Integer({ examples: [2.75] }), Type.Null()])),
          total_tip: Type.Optional(Type.Union([Type.Integer({ examples: [7] }), Type.Null()])),
          transaction_id: Type.Optional(IdSchema),
          type: Type.Optional(
            Type.Union([Type.Literal('cash'), Type.Literal('card'), Type.Literal('other')], {
              examples: ['cash'],
            }),
          ),
        }),
      ),
    ),
    title: Type.Optional(Type.String()),
    total_amount: Type.Optional(Type.Union([Type.Integer({ examples: [275] }), Type.Null()])),
    total_discount: Type.Optional(Type.Union([Type.Integer({ examples: [300] }), Type.Null()])),
    total_refund: Type.Optional(Type.Union([Type.Integer({ examples: [0] }), Type.Null()])),
    total_service_charge: Type.Optional(Type.Union([Type.Integer({ examples: [0] }), Type.Null()])),
    total_tax: Type.Optional(Type.Union([Type.Integer({ examples: [275] }), Type.Null()])),
    total_tip: Type.Optional(Type.Union([Type.Integer({ examples: [700] }), Type.Null()])),
    updated_at: Type.Optional(UpdatedAtSchema),
    updated_by: Type.Optional(UpdatedBySchema),
    version: Type.Optional(VersionSchema),
    voided: Type.Optional(Type.Boolean({ examples: [false] })),
    voided_at: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
    ),
  },
  { ref: 'Order', additionalProperties: false },
)

export type Order = Static<typeof OrderSchema>

export const GetOrderResponseSchema = Type.Object(
  {
    data: OrderSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['orders'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['clover'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetOrderResponse' },
)

export type GetOrderResponse = Static<typeof GetOrderResponseSchema>

export const OrderTypeSchema = Type.Object(
  {
    created_at: Type.Optional(CreatedAtSchema),
    created_by: Type.Optional(CreatedBySchema),
    default: Type.Optional(Type.Boolean({ examples: [true] })),
    id: Type.Optional(IdSchema),
    name: Type.Optional(Type.String({ examples: ['Default order type'] })),
    updated_at: Type.Optional(UpdatedAtSchema),
    updated_by: Type.Optional(UpdatedBySchema),
  },
  { ref: 'OrderType', additionalProperties: false },
)

export type OrderType = Static<typeof OrderTypeSchema>

export const GetOrderTypeResponseSchema = Type.Object(
  {
    data: OrderTypeSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['OrderTypes'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['clover'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetOrderTypeResponse' },
)

export type GetOrderTypeResponse = Static<typeof GetOrderTypeResponseSchema>

export const GetOrderTypesResponseSchema = Type.Object(
  {
    data: Type.Array(OrderTypeSchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['OrderTypes'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['clover'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetOrderTypesResponse' },
)

export type GetOrderTypesResponse = Static<typeof GetOrderTypesResponseSchema>

export const GetOrdersResponseSchema = Type.Object(
  {
    data: Type.Array(OrderSchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['orders'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['clover'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetOrdersResponse' },
)

export type GetOrdersResponse = Static<typeof GetOrdersResponseSchema>

export const PosBankAccountSchema = Type.Object(
  {
    account_ownership_type: Type.Optional(
      Type.String({
        maxLength: 50,
        description:
          'The ownership type of the bank account performing the transfer.\nThe type can be `INDIVIDUAL`, `COMPANY`, or `UNKNOWN`.',
      }),
    ),
    ach_details: Type.Optional(
      Type.Object(
        {
          account_number_suffix: Type.Optional(
            Type.String({
              maxLength: 4,
              description: 'The last few digits of the bank account number.',
            }),
          ),
          account_type: Type.Optional(
            Type.String({
              maxLength: 50,
              description:
                'The type of the bank account performing the transfer. The account type can be `CHECKING`,\n`SAVINGS`, or `UNKNOWN`.',
            }),
          ),
          routing_number: Type.Optional(
            Type.String({ maxLength: 50, description: 'The routing number for the bank account.' }),
          ),
        },
        {
          description:
            'ACH-specific details about `BANK_ACCOUNT` type payments with the `transfer_type` of `ACH`.',
        },
      ),
    ),
    bank_name: Type.Optional(
      Type.String({
        maxLength: 100,
        description: 'The name of the bank associated with the bank account.',
      }),
    ),
    country: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 2,
          maxLength: 2,
          description: 'Country code according to ISO 3166-1 alpha-2.',
          examples: ['US'],
        }),
        Type.Null(),
      ]),
    ),
    fingerprint: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          'Uniquely identifies the bank account for this seller and can be used\nto determine if payments are from the same bank account.',
      }),
    ),
    statement_description: Type.Optional(
      Type.String({
        maxLength: 1000,
        description: 'The statement description as sent to the bank.',
      }),
    ),
    transfer_type: Type.Optional(
      Type.String({
        maxLength: 50,
        description: 'The type of the bank transfer. The type can be `ACH` or `UNKNOWN`.',
      }),
    ),
  },
  {
    ref: 'PosBankAccount',
    description:
      'Card details for this payment. This field is currently not available. Reach out to our team for more info.',
  },
)

export type PosBankAccount = Static<typeof PosBankAccountSchema>

export const PosPaymentSchema = Type.Object(
  {
    amount: Type.Number({ examples: [27.5] }),
    app_fee: Type.Optional(
      Type.Number({
        description:
          'The amount the developer is taking as a fee for facilitating the payment on behalf of the seller.',
        examples: [3],
      }),
    ),
    approved: Type.Optional(
      Type.Number({
        description: 'The initial amount of money approved for this payment.',
        examples: [37.5],
      }),
    ),
    bank_account: Type.Optional(PosBankAccountSchema),
    card_details: Type.Optional(Type.Object({ card: Type.Optional(PaymentCardSchema) })),
    cash: Type.Optional(
      Type.Object(
        {
          amount: Type.Optional(
            Type.Any({ description: 'The amount of cash given by the customer.' }),
          ),
          charge_back_amount: Type.Optional(
            Type.Any({
              description:
                'The amount of change due back to the buyer. For Square: this read-only field is calculated from the amount_money and buyer_supplied_money fields.',
            }),
          ),
        },
        { description: 'Cash details for this payment' },
      ),
    ),
    change_back_cash_amount: Type.Optional(Type.Number({ examples: [20] })),
    created_at: Type.Optional(CreatedAtSchema),
    created_by: Type.Optional(CreatedBySchema),
    currency: CurrencySchema,
    customer_id: Type.String({ examples: ['12345'] }),
    device_id: Type.Optional(Type.String({ examples: ['12345'] })),
    employee_id: Type.Optional(Type.String({ examples: ['12345'] })),
    external_details: Type.Optional(
      Type.Object(
        {
          source: Type.String({
            maxLength: 255,
            description:
              'A description of the external payment source. For example, \n"Food Delivery Service".',
          }),
          source_fee_amount: Type.Optional(
            Type.Number({
              description:
                'The fees paid to the source. The amount minus this field is the net amount seller receives.',
              examples: [2.5],
            }),
          ),
          source_id: Type.Optional(
            Type.String({
              maxLength: 255,
              description: 'An ID to associate the payment to its originating source.',
            }),
          ),
          type: Type.Union(
            [
              Type.Literal('check'),
              Type.Literal('bank_transfer'),
              Type.Literal('other_gift_card'),
              Type.Literal('crypto'),
              Type.Literal('square_cash'),
              Type.Literal('social'),
              Type.Literal('external'),
              Type.Literal('emoney'),
              Type.Literal('card'),
              Type.Literal('stored_balance'),
              Type.Literal('food_voucher'),
              Type.Literal('other'),
            ],
            {
              description:
                'The type of external payment the seller received. It can be one of the following:\n- CHECK - Paid using a physical check.\n- BANK_TRANSFER - Paid using external bank transfer.\n- OTHER\\_GIFT\\_CARD - Paid using a non-Square gift card.\n- CRYPTO - Paid using a crypto currency.\n- SQUARE_CASH - Paid using Square Cash App.\n- SOCIAL - Paid using peer-to-peer payment applications.\n- EXTERNAL - A third-party application gathered this payment outside of Square.\n- EMONEY - Paid using an E-money provider.\n- CARD - A credit or debit card that Square does not support.\n- STORED_BALANCE - Use for house accounts, store credit, and so forth.\n- FOOD_VOUCHER - Restaurant voucher provided by employers to employees to pay for meals\n- OTHER - A type not listed here.',
            },
          ),
        },
        { description: 'Details about an external payment.' },
      ),
    ),
    external_payment_id: Type.Optional(Type.String({ examples: ['12345'] })),
    id: Type.Optional(IdSchema),
    idempotency_key: Type.Optional(IdempotencyKeySchema),
    location_id: Type.Optional(Type.String({ examples: ['12345'] })),
    merchant_id: Type.Optional(Type.String({ examples: ['12345'] })),
    order_id: Type.String({ examples: ['12345'] }),
    processing_fees: Type.Optional(
      Type.Array(
        Type.Object({
          amount: Type.Optional(Type.Number({ examples: [1.05] })),
          effective_at: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2020-09-30T07:43:32.000Z'] }),
          ),
          processing_type: Type.Optional(
            Type.Union([Type.Literal('initial'), Type.Literal('adjustment')]),
          ),
        }),
        {
          examples: [
            [
              {
                amount: 1.05,
                effective_at: '2020-09-30T07:43:32.000Z',
                processing_type: 'initial',
              },
            ],
          ],
        },
      ),
    ),
    refunded: Type.Optional(
      Type.Number({
        description: 'The initial amount of money approved for this payment.',
        examples: [37.5],
      }),
    ),
    service_charges: Type.Optional(ServiceChargesSchema),
    source: Type.Optional(
      Type.Union(
        [
          Type.Literal('card'),
          Type.Literal('bank_account'),
          Type.Literal('wallet'),
          Type.Literal('bnpl'),
          Type.Literal('cash'),
          Type.Literal('external'),
          Type.Literal('other'),
        ],
        { description: 'Source of this payment.', examples: ['external'] },
      ),
    ),
    source_id: Type.String({
      description:
        'The ID for the source of funds for this payment. Square-only: This can be a payment token (card nonce) generated by the payment form or a card on file made linked to the customer. if recording a payment that the seller received outside of Square, specify either `CASH` or `EXTERNAL`.',
      examples: ['12345'],
    }),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('approved'),
          Type.Literal('pending'),
          Type.Literal('completed'),
          Type.Literal('canceled'),
          Type.Literal('failed'),
          Type.Literal('other'),
        ],
        { description: 'Status of this payment.', examples: ['approved'] },
      ),
    ),
    tax: Type.Optional(Type.Number({ examples: [20] })),
    tender_id: Type.String({ examples: ['12345'] }),
    tip: Type.Optional(Type.Number({ examples: [7] })),
    total: Type.Optional(Type.Number({ examples: [37.5] })),
    updated_at: Type.Optional(UpdatedAtSchema),
    updated_by: Type.Optional(UpdatedBySchema),
    wallet: Type.Optional(
      Type.Object(
        {
          status: Type.Optional(
            Type.Union(
              [
                Type.Literal('authorized'),
                Type.Literal('captured'),
                Type.Literal('voided'),
                Type.Literal('failed'),
                Type.Literal('other'),
              ],
              {
                description:
                  'The status of the wallet payment. The status can be AUTHORIZED, CAPTURED, VOIDED, or FAILED.',
              },
            ),
          ),
        },
        {
          description:
            'Wallet details for this payment. This field is currently not available. Reach out to our team for more info.',
        },
      ),
    ),
  },
  { ref: 'PosPayment', additionalProperties: false },
)

export type PosPayment = Static<typeof PosPaymentSchema>

export const GetPosPaymentResponseSchema = Type.Object(
  {
    data: PosPaymentSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['PosPayments'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['square'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetPosPaymentResponse' },
)

export type GetPosPaymentResponse = Static<typeof GetPosPaymentResponseSchema>

export const GetPosPaymentsResponseSchema = Type.Object(
  {
    data: Type.Array(PosPaymentSchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['PosPayments'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['square'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetPosPaymentsResponse' },
)

export type GetPosPaymentsResponse = Static<typeof GetPosPaymentsResponseSchema>

export const TenderSchema = Type.Object(
  {
    active: Type.Optional(ActiveSchema),
    allows_tipping: Type.Optional(
      Type.Boolean({ description: 'Allow tipping on payment from tender', default: true }),
    ),
    created_at: Type.Optional(CreatedAtSchema),
    created_by: Type.Optional(CreatedBySchema),
    editable: Type.Optional(HiddenSchema),
    hidden: Type.Optional(HiddenSchema),
    id: Type.Optional(IdSchema),
    key: Type.Optional(
      Type.Union([Type.String({ examples: ['com.clover.tender.cash'] }), Type.Null()]),
    ),
    label: Type.Optional(Type.Union([Type.String({ examples: ['Cash'] }), Type.Null()])),
    opens_cash_drawer: Type.Optional(
      Type.Boolean({ description: 'If this tender opens the cash drawer', default: true }),
    ),
    updated_at: Type.Optional(UpdatedAtSchema),
    updated_by: Type.Optional(UpdatedBySchema),
  },
  { ref: 'Tender', additionalProperties: false },
)

export type Tender = Static<typeof TenderSchema>

export const GetTenderResponseSchema = Type.Object(
  {
    data: TenderSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Tenders'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['clover'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetTenderResponse' },
)

export type GetTenderResponse = Static<typeof GetTenderResponseSchema>

export const GetTendersResponseSchema = Type.Object(
  {
    data: Type.Array(TenderSchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Tenders'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['clover'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetTendersResponse' },
)

export type GetTendersResponse = Static<typeof GetTendersResponseSchema>

export const ModifierGroupFilterSchema = Type.Object(
  {
    modifier_group_id: Type.Optional(
      Type.String({ description: 'Id of the job to filter on', examples: ['1234'] }),
    ),
  },
  {
    ref: 'ModifierGroupFilter',
    additionalProperties: false,
    examples: [{ modifier_group_id: '1234' }],
  },
)

export type ModifierGroupFilter = Static<typeof ModifierGroupFilterSchema>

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

export const PosWebhookEventSchema = Type.Intersect(
  [
    Type.Object({
      entity_id: Type.Optional(
        Type.String({
          description: "The service provider's ID of the entity that triggered this event",
          examples: ['123456ASDF'],
        }),
      ),
      entity_type: Type.Optional(
        Type.String({
          description: 'The type entity that triggered this event',
          examples: ['Company'],
        }),
      ),
      entity_url: Type.Optional(
        Type.String({
          description: 'The url to retrieve entity detail.',
          examples: ['https://unify.apideck.com/crm/contacts/123456'],
        }),
      ),
      event_id: Type.Optional(
        Type.String({
          description: 'Unique reference to this request event',
          examples: ['9755c355-56c3-4a2f-a2da-86ff4411fccb'],
        }),
      ),
      execution_attempt: Type.Optional(
        Type.Number({
          description: 'The current count this request event has been attempted',
          examples: [2],
        }),
      ),
      occurred_at: Type.Optional(
        Type.String({
          description: 'ISO Datetime for when the original event occurred',
          examples: ['2021-10-01T03:14:55.419Z'],
        }),
      ),
      service_id: Type.Optional(
        Type.String({ description: 'Service provider identifier', examples: ['close'] }),
      ),
    }),
    Type.Object({
      event_type: Type.Optional(
        Type.Union(
          [
            Type.Literal('pos.order.created'),
            Type.Literal('pos.order.updated'),
            Type.Literal('pos.order.deleted'),
            Type.Literal('pos.payment.created'),
            Type.Literal('pos.payment.updated'),
            Type.Literal('pos.payment.deleted'),
            Type.Literal('pos.merchant.created'),
            Type.Literal('pos.merchant.updated'),
            Type.Literal('pos.merchant.deleted'),
            Type.Literal('pos.location.created'),
            Type.Literal('pos.location.updated'),
            Type.Literal('pos.location.deleted'),
            Type.Literal('pos.item.created'),
            Type.Literal('pos.item.updated'),
            Type.Literal('pos.item.deleted'),
            Type.Literal('pos.modifier.created'),
            Type.Literal('pos.modifier.updated'),
            Type.Literal('pos.modifier.deleted'),
            Type.Literal('pos.modifier-group.created'),
            Type.Literal('pos.modifier-group.updated'),
            Type.Literal('pos.modifier-group.deleted'),
          ],
          { examples: ['pos.order.created'] },
        ),
      ),
    }),
  ],
  { ref: 'PosWebhookEvent' },
)

export type PosWebhookEvent = Static<typeof PosWebhookEventSchema>

export const SocialLinkSchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.String({ examples: ['12345'] }), Type.Null()])),
    type: Type.Optional(Type.Union([Type.String({ examples: ['twitter'] }), Type.Null()])),
    url: Type.String({ minLength: 1, examples: ['https://www.twitter.com/apideck-io'] }),
  },
  { ref: 'SocialLink', additionalProperties: false },
)

export type SocialLink = Static<typeof SocialLinkSchema>

export const TagsSchema = Type.Array(Type.String(), { ref: 'Tags', examples: [['New']] })

export type Tags = Static<typeof TagsSchema>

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

export const UpdateItemResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Items'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['square'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'UpdateItemResponse' },
)

export type UpdateItemResponse = Static<typeof UpdateItemResponseSchema>

export const UpdateLocationResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Locations'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['square'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'UpdateLocationResponse' },
)

export type UpdateLocationResponse = Static<typeof UpdateLocationResponseSchema>

export const UpdateMerchantResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Merchants'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['square'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'UpdateMerchantResponse' },
)

export type UpdateMerchantResponse = Static<typeof UpdateMerchantResponseSchema>

export const UpdateModifierGroupResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
    resource: Type.String({
      description: 'Unified API resource name',
      examples: ['ModifierGroups'],
    }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['square'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'UpdateModifierGroupResponse' },
)

export type UpdateModifierGroupResponse = Static<typeof UpdateModifierGroupResponseSchema>

export const UpdateModifierResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Modifiers'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['square'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'UpdateModifierResponse' },
)

export type UpdateModifierResponse = Static<typeof UpdateModifierResponseSchema>

export const UpdateOrderResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['orders'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['clover'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'UpdateOrderResponse' },
)

export type UpdateOrderResponse = Static<typeof UpdateOrderResponseSchema>

export const UpdateOrderTypeResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['OrderTypes'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['clover'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'UpdateOrderTypeResponse' },
)

export type UpdateOrderTypeResponse = Static<typeof UpdateOrderTypeResponseSchema>

export const UpdatePosPaymentResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['PosPayments'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['square'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'UpdatePosPaymentResponse' },
)

export type UpdatePosPaymentResponse = Static<typeof UpdatePosPaymentResponseSchema>

export const UpdateTenderResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Tenders'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['clover'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'UpdateTenderResponse' },
)

export type UpdateTenderResponse = Static<typeof UpdateTenderResponseSchema>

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
export const LocationIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const MerchantIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ModifierGroupFilterParamsSchema = resolver(
  toStandardSchemaV1(ModifierGroupFilterSchema),
)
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
export const CreateItemResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CreateItemResponseSchema)) },
  },
  description: 'Items',
}
export const CreateLocationResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CreateLocationResponseSchema)) },
  },
  description: 'Locations',
}
export const CreateMerchantResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CreateMerchantResponseSchema)) },
  },
  description: 'Merchants',
}
export const CreateModifierGroupResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CreateModifierGroupResponseSchema)) },
  },
  description: 'ModifierGroups',
}
export const CreateModifierResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CreateModifierResponseSchema)) },
  },
  description: 'Modifiers',
}
export const CreateOrderResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CreateOrderResponseSchema)) },
  },
  description: 'Orders',
}
export const CreateOrderTypeResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CreateOrderTypeResponseSchema)) },
  },
  description: 'OrderTypes',
}
export const CreatePosPaymentResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CreatePosPaymentResponseSchema)) },
  },
  description: 'PosPayments',
}
export const CreateTenderResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CreateTenderResponseSchema)) },
  },
  description: 'Tenders',
}
export const DeleteItemResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeleteItemResponseSchema)) },
  },
  description: 'Items',
}
export const DeleteLocationResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeleteLocationResponseSchema)) },
  },
  description: 'Locations',
}
export const DeleteMerchantResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeleteMerchantResponseSchema)) },
  },
  description: 'Merchants',
}
export const DeleteModifierGroupResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeleteModifierGroupResponseSchema)) },
  },
  description: 'ModifierGroups',
}
export const DeleteModifierResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeleteModifierResponseSchema)) },
  },
  description: 'Modifiers',
}
export const DeleteOrderResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeleteOrderResponseSchema)) },
  },
  description: 'Orders',
}
export const DeleteOrderTypeResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeleteOrderTypeResponseSchema)) },
  },
  description: 'OrderTypes',
}
export const DeletePosPaymentResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeletePosPaymentResponseSchema)) },
  },
  description: 'PosPayments',
}
export const DeleteTenderResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeleteTenderResponseSchema)) },
  },
  description: 'Tenders',
}
export const GetItemResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(GetItemResponseSchema)) } },
  description: 'Items',
}
export const GetItemsResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(GetItemsResponseSchema)) } },
  description: 'Items',
}
export const GetLocationResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetLocationResponseSchema)) },
  },
  description: 'Locations',
}
export const GetLocationsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetLocationsResponseSchema)) },
  },
  description: 'Locations',
}
export const GetMerchantResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetMerchantResponseSchema)) },
  },
  description: 'Merchants',
}
export const GetMerchantsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetMerchantsResponseSchema)) },
  },
  description: 'Merchants',
}
export const GetModifierGroupResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetModifierGroupResponseSchema)) },
  },
  description: 'ModifierGroups',
}
export const GetModifierGroupsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetModifierGroupsResponseSchema)) },
  },
  description: 'ModifierGroups',
}
export const GetModifierResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetModifierResponseSchema)) },
  },
  description: 'Modifiers',
}
export const GetModifiersResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetModifiersResponseSchema)) },
  },
  description: 'Modifiers',
}
export const GetOrderResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(GetOrderResponseSchema)) } },
  description: 'Orders',
}
export const GetOrderTypeResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetOrderTypeResponseSchema)) },
  },
  description: 'OrderTypes',
}
export const GetOrderTypesResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetOrderTypesResponseSchema)) },
  },
  description: 'OrderTypes',
}
export const GetOrdersResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetOrdersResponseSchema)) },
  },
  description: 'Orders',
}
export const GetPosPaymentResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetPosPaymentResponseSchema)) },
  },
  description: 'PosPayments',
}
export const GetPosPaymentsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetPosPaymentsResponseSchema)) },
  },
  description: 'PosPayments',
}
export const GetTenderResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetTenderResponseSchema)) },
  },
  description: 'Tenders',
}
export const GetTendersResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetTendersResponseSchema)) },
  },
  description: 'Tenders',
}
export const ItemResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ItemSchema)) } },
  description: 'Items',
}
export const LocationResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(LocationSchema)) } },
  description: 'Locations',
}
export const MerchantResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(MerchantSchema)) } },
  description: 'Merchants',
}
export const ModifierResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ModifierSchema)) } },
  description: 'Modifiers',
}
export const ModifierGroupResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ModifierGroupSchema)) } },
  description: 'ModifierGroups',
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
export const OrderResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(OrderSchema)) } },
  description: 'Orders',
}
export const OrderTypeResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(OrderTypeSchema)) } },
  description: 'OrderTypes',
}
export const PaymentRequiredResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(PaymentRequiredResponseSchema)) },
  },
  description: 'Payment Required',
}
export const PosPaymentResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(PosPaymentSchema)) } },
  description: 'PosPayments',
}
export const TenderResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(TenderSchema)) } },
  description: 'Tenders',
}
export const TooManyRequestsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(TooManyRequestsResponseSchema)) },
  },
  description: 'Too Many Requests',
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
export const UpdateItemResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UpdateItemResponseSchema)) },
  },
  description: 'Items',
}
export const UpdateLocationResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UpdateLocationResponseSchema)) },
  },
  description: 'Locations',
}
export const UpdateMerchantResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UpdateMerchantResponseSchema)) },
  },
  description: 'Merchants',
}
export const UpdateModifierGroupResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UpdateModifierGroupResponseSchema)) },
  },
  description: 'ModifierGroups',
}
export const UpdateModifierResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UpdateModifierResponseSchema)) },
  },
  description: 'Modifiers',
}
export const UpdateOrderResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UpdateOrderResponseSchema)) },
  },
  description: 'Orders',
}
export const UpdateOrderTypeResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UpdateOrderTypeResponseSchema)) },
  },
  description: 'OrderTypes',
}
export const UpdatePosPaymentResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UpdatePosPaymentResponseSchema)) },
  },
  description: 'PosPayments',
}
export const UpdateTenderResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UpdateTenderResponseSchema)) },
  },
  description: 'Tenders',
}
