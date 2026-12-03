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

export const AssigneeSchema = Type.Object(
  {
    id: Type.String({ description: 'A unique identifier for an object.', examples: ['12345'] }),
    username: Type.Optional(Type.String({ examples: ['Cocoa'], readOnly: true })),
  },
  { ref: 'Assignee', additionalProperties: false },
)

export type Assignee = Static<typeof AssigneeSchema>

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

export const CreatedAtSchema = Type.String({
  ref: 'CreatedAt',
  format: 'date-time',
  description: 'The date and time when the object was created.',
  examples: ['2020-09-30T07:43:32.000Z'],
  readOnly: true,
})

export type CreatedAt = Static<typeof CreatedAtSchema>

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

export const CollectionSchema = Type.Object(
  {
    created_at: Type.Optional(CreatedAtSchema),
    description: Type.Optional(
      Type.String({ description: 'Description of the collection', examples: ['IT Issues'] }),
    ),
    id: IdSchema,
    name: Type.Optional(
      Type.String({ description: 'Name of the collection', examples: ['Main IT Issues'] }),
    ),
    parent_id: Type.Optional(
      Type.String({ description: "The collections's parent ID", examples: ['12345'] }),
    ),
    type: Type.Optional(
      Type.String({ description: "The collections's type", examples: ['Technical'] }),
    ),
    updated_at: Type.Optional(UpdatedAtSchema),
  },
  { ref: 'Collection', additionalProperties: false },
)

export type Collection = Static<typeof CollectionSchema>

export const CollectionTagSchema = Type.Object(
  {
    id: Type.String({ description: 'A unique identifier for an object.', examples: ['12345'] }),
    name: Type.Optional(Type.String({ examples: ['User Experience'], readOnly: true })),
  },
  { ref: 'CollectionTag', additionalProperties: false },
)

export type CollectionTag = Static<typeof CollectionTagSchema>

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

export const CollectionTicketCommentSchema = Type.Object(
  {
    body: Type.Optional(
      Type.String({
        description: 'Body of the comment',
        examples: ['What internet provider do you use?'],
      }),
    ),
    created_at: Type.Optional(CreatedAtSchema),
    created_by: Type.Optional(CreatedBySchema),
    id: Type.Optional(IdSchema),
    updated_at: Type.Optional(UpdatedAtSchema),
  },
  { ref: 'CollectionTicketComment', additionalProperties: false },
)

export type CollectionTicketComment = Static<typeof CollectionTicketCommentSchema>

export const PhotoUrlSchema = Type.Union([
  Type.String({
    ref: 'PhotoUrl',
    description: 'The URL of the photo of a person.',
    examples: ['https://unavatar.io/elon-musk'],
  }),
  Type.Null(),
])

export type PhotoUrl = Static<typeof PhotoUrlSchema>

export const CollectionUserSchema = Type.Object(
  {
    created_at: Type.Optional(CreatedAtSchema),
    email: Type.Optional(Type.Union([Type.String({ examples: ['elon@musk.com'] }), Type.Null()])),
    first_name: Type.Optional(Type.Union([Type.String({ examples: ['Elon'] }), Type.Null()])),
    id: Type.Optional(IdSchema),
    last_name: Type.Optional(Type.Union([Type.String({ examples: ['Musk'] }), Type.Null()])),
    name: Type.Optional(Type.String({ examples: ['Elon Musk'] })),
    photo_url: Type.Optional(PhotoUrlSchema),
    updated_at: Type.Optional(UpdatedAtSchema),
  },
  { ref: 'CollectionUser', additionalProperties: false },
)

export type CollectionUser = Static<typeof CollectionUserSchema>

export const SortDirectionSchema = Type.Optional(
  Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
    ref: 'SortDirection',
    description: 'The direction in which to sort the results',
    default: 'asc',
  }),
)

export type SortDirection = Static<typeof SortDirectionSchema>

export const CollectionsSortSchema = Type.Object(
  {
    by: Type.Optional(
      Type.Union([Type.Literal('name'), Type.Literal('created_at'), Type.Literal('updated_at')], {
        description: 'The field on which to sort the Collections',
        examples: ['name'],
      }),
    ),
    direction: Type.Optional(SortDirectionSchema),
  },
  {
    ref: 'CollectionsSort',
    additionalProperties: false,
    examples: [{ by: 'name', direction: 'desc' }],
  },
)

export type CollectionsSort = Static<typeof CollectionsSortSchema>

export const CommentsSortSchema = Type.Object(
  {
    by: Type.Optional(
      Type.Union([Type.Literal('created_at'), Type.Literal('updated_at')], {
        description: 'The field on which to sort the Comments',
        examples: ['created_at'],
      }),
    ),
    direction: Type.Optional(SortDirectionSchema),
  },
  {
    ref: 'CommentsSort',
    additionalProperties: false,
    examples: [{ by: 'created_at', direction: 'desc' }],
  },
)

export type CommentsSort = Static<typeof CommentsSortSchema>

export const CompanyIdSchema = Type.Union([
  Type.String({
    ref: 'CompanyId',
    description: 'The unique identifier of the company.',
    examples: ['23456'],
  }),
  Type.Null(),
])

export type CompanyId = Static<typeof CompanyIdSchema>

export const CompanyNameSchema = Type.Union([
  Type.String({
    ref: 'CompanyName',
    description: 'The name of the company.',
    examples: ['SpaceX'],
  }),
  Type.Null(),
])

export type CompanyName = Static<typeof CompanyNameSchema>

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

export const CreateCommentResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Tickets'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['jira'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'CreateCommentResponse' },
)

export type CreateCommentResponse = Static<typeof CreateCommentResponseSchema>

export const CreateTicketResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Tickets'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['jira'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'CreateTicketResponse' },
)

export type CreateTicketResponse = Static<typeof CreateTicketResponseSchema>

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

export const DeleteCommentResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Tickets'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['jira'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'DeleteCommentResponse' },
)

export type DeleteCommentResponse = Static<typeof DeleteCommentResponseSchema>

export const DeleteTicketResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Tickets'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['jira'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'DeleteTicketResponse' },
)

export type DeleteTicketResponse = Static<typeof DeleteTicketResponseSchema>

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

export const GetCollectionResponseSchema = Type.Object(
  {
    data: CollectionSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Tickets'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['jira'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetCollectionResponse' },
)

export type GetCollectionResponse = Static<typeof GetCollectionResponseSchema>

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

export const GetCollectionTagsResponseSchema = Type.Object(
  {
    data: Type.Array(CollectionTagSchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Tickets'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['jira'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetCollectionTagsResponse' },
)

export type GetCollectionTagsResponse = Static<typeof GetCollectionTagsResponseSchema>

export const GetCollectionUserResponseSchema = Type.Object(
  {
    data: CollectionUserSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Tickets'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['jira'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetCollectionUserResponse' },
)

export type GetCollectionUserResponse = Static<typeof GetCollectionUserResponseSchema>

export const GetCollectionUsersResponseSchema = Type.Object(
  {
    data: Type.Array(CollectionUserSchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Tickets'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['jira'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetCollectionUsersResponse' },
)

export type GetCollectionUsersResponse = Static<typeof GetCollectionUsersResponseSchema>

export const GetCollectionsResponseSchema = Type.Object(
  {
    data: Type.Array(CollectionSchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Tickets'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['jira'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetCollectionsResponse' },
)

export type GetCollectionsResponse = Static<typeof GetCollectionsResponseSchema>

export const GetCommentResponseSchema = Type.Object(
  {
    data: CollectionTicketCommentSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Tickets'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['sage-hr'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetCommentResponse' },
)

export type GetCommentResponse = Static<typeof GetCommentResponseSchema>

export const GetCommentsResponseSchema = Type.Object(
  {
    data: Type.Array(CollectionTicketCommentSchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Tickets'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['jira'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetCommentsResponse' },
)

export type GetCommentsResponse = Static<typeof GetCommentsResponseSchema>

export const TicketSchema = Type.Object(
  {
    assignees: Type.Optional(Type.Array(AssigneeSchema)),
    collection_id: Type.Optional(
      Type.String({
        description: "The ticket's collection ID",
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    completed_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'When the ticket was completed',
          examples: ['2020-09-30T07:43:32.000Z'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(CreatedAtSchema),
    created_by: Type.Optional(CreatedBySchema),
    description: Type.Optional(
      Type.String({
        description:
          "The ticket's description. HTML version of description is mapped if supported by the third-party platform",
        examples: ['I am facing issues with my internet connection'],
      }),
    ),
    due_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Due date of the ticket',
          examples: ['2020-09-30T07:43:32.000Z'],
        }),
        Type.Null(),
      ]),
    ),
    id: IdSchema,
    parent_id: Type.Optional(
      Type.String({ description: "The ticket's parent ID", examples: ['12345'] }),
    ),
    priority: Type.Optional(
      Type.Union(
        [Type.Literal('low'), Type.Literal('normal'), Type.Literal('high'), Type.Literal('urgent')],
        { description: 'Priority of the ticket', examples: ['high'] },
      ),
    ),
    status: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The current status of the ticket. Possible values include: open, in_progress, closed, or - in cases where there is no clear mapping - the original value passed through.',
          examples: ['open'],
        }),
        Type.Null(),
      ]),
    ),
    subject: Type.Optional(
      Type.String({
        description: 'Subject of the ticket',
        examples: ['Technical Support Request'],
      }),
    ),
    tags: Type.Optional(Type.Array(CollectionTagSchema)),
    type: Type.Optional(Type.String({ description: "The ticket's type", examples: ['Technical'] })),
    updated_at: Type.Optional(UpdatedAtSchema),
  },
  { ref: 'Ticket', additionalProperties: false },
)

export type Ticket = Static<typeof TicketSchema>

export const GetTicketResponseSchema = Type.Object(
  {
    data: TicketSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Tickets'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['sage-hr'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetTicketResponse' },
)

export type GetTicketResponse = Static<typeof GetTicketResponseSchema>

export const GetTicketsResponseSchema = Type.Object(
  {
    data: Type.Array(TicketSchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Tickets'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['jira'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetTicketsResponse' },
)

export type GetTicketsResponse = Static<typeof GetTicketsResponseSchema>

export const IssueTrackingEventTypeSchema = Type.Union(
  [
    Type.Literal('*'),
    Type.Literal('issue-tracking.ticket.created'),
    Type.Literal('issue-tracking.ticket.updated'),
    Type.Literal('issue-tracking.ticket.deleted'),
  ],
  { ref: 'IssueTrackingEventType' },
)

export type IssueTrackingEventType = Static<typeof IssueTrackingEventTypeSchema>

export const IssueTrackingWebhookEventSchema = Type.Intersect(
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
    Type.Object({ event_type: Type.Optional(IssueTrackingEventTypeSchema) }),
  ],
  { ref: 'IssueTrackingWebhookEvent' },
)

export type IssueTrackingWebhookEvent = Static<typeof IssueTrackingWebhookEventSchema>

export const IssuesFilterSchema = Type.Object(
  {
    assignee_id: Type.Optional(
      Type.String({
        description: 'Only return tickets assigned to a specific user',
        examples: ['2332bd9c2eaaa5dcfa14721c'],
      }),
    ),
    since: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Only return tickets since a specific date',
        examples: ['2020-09-30T07:43:32.000Z'],
      }),
    ),
    status: Type.Optional(
      Type.Array(Type.String(), {
        uniqueItems: true,
        description:
          'Filter by ticket status, can be `open`, `closed` or `all`. Will passthrough if none of the above match',
        examples: [['closed']],
        default: [],
      }),
    ),
  },
  { ref: 'IssuesFilter', additionalProperties: false, examples: [{ status: ['open'] }] },
)

export type IssuesFilter = Static<typeof IssuesFilterSchema>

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

export const PassThroughQuerySchema = Type.Object(
  {
    example_downstream_property: Type.Optional(
      Type.String({
        description:
          'All passthrough query parameters are passed along to the connector as is (?pass_through[search]=leads becomes ?search=leads)',
      }),
    ),
  },
  { ref: 'PassThroughQuery' },
)

export type PassThroughQuery = Static<typeof PassThroughQuerySchema>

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

export const TicketsSortSchema = Type.Object(
  {
    by: Type.Optional(
      Type.Union([Type.Literal('created_at'), Type.Literal('updated_at')], {
        description: 'The field on which to sort the Tickets',
        examples: ['created_at'],
      }),
    ),
    direction: Type.Optional(SortDirectionSchema),
  },
  {
    ref: 'TicketsSort',
    additionalProperties: false,
    examples: [{ by: 'created_at', direction: 'desc' }],
  },
)

export type TicketsSort = Static<typeof TicketsSortSchema>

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

export const UpdateCommentResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Tickets'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['github'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'UpdateCommentResponse' },
)

export type UpdateCommentResponse = Static<typeof UpdateCommentResponseSchema>

export const UpdateTicketResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Tickets'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['github'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'UpdateTicketResponse' },
)

export type UpdateTicketResponse = Static<typeof UpdateTicketResponseSchema>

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
export const CollectionIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['apideck-io'] })),
)
export const CollectionsSortParamsSchema = resolver(toStandardSchemaV1(CollectionsSortSchema))
export const CommentsSortParamsSchema = resolver(toStandardSchemaV1(CommentsSortSchema))
export const ConsumerIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CursorParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.String(), Type.Null()])),
)
export const FieldsParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.String(), Type.Null()])),
)
export const IdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IssuesFilterParamsSchema = resolver(toStandardSchemaV1(IssuesFilterSchema))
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
export const TicketIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TicketsSortParamsSchema = resolver(toStandardSchemaV1(TicketsSortSchema))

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
export const CreateCommentResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CreateCommentResponseSchema)) },
  },
  description: 'Create a Comment',
}
export const CreateTicketResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CreateTicketResponseSchema)) },
  },
  description: 'Create a Ticket',
}
export const DeleteCommentResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeleteCommentResponseSchema)) },
  },
  description: 'Delete a Comment',
}
export const DeleteTicketResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeleteTicketResponseSchema)) },
  },
  description: 'Delete a Ticket',
}
export const GetCollectionResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetCollectionResponseSchema)) },
  },
  description: 'Get a Collection',
}
export const GetCollectionTagsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetCollectionTagsResponseSchema)) },
  },
  description: 'List Tags',
}
export const GetCollectionUserResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetCollectionUserResponseSchema)) },
  },
  description: 'User',
}
export const GetCollectionUsersResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetCollectionUsersResponseSchema)) },
  },
  description: 'Users',
}
export const GetCollectionsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetCollectionsResponseSchema)) },
  },
  description: 'List Collections',
}
export const GetCommentResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetCommentResponseSchema)) },
  },
  description: 'Get a Comment',
}
export const GetCommentsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetCommentsResponseSchema)) },
  },
  description: 'List Comments',
}
export const GetTicketResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetTicketResponseSchema)) },
  },
  description: 'Get a Ticket',
}
export const GetTicketsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetTicketsResponseSchema)) },
  },
  description: 'List Tickets',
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
export const UpdateCommentResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UpdateCommentResponseSchema)) },
  },
  description: 'Update a Comment',
}
export const UpdateTicketResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UpdateTicketResponseSchema)) },
  },
  description: 'Update a Ticket',
}
