import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const RowVersionSchema = Schema.NullOr(Schema.String).annotate({
  description:
    'A binary value used to detect updates to a object and prevent data conflicts. It is incremented each time an update is made to the object.',
  jsonSchemaExamples: ['1-12345'],
})

export type RowVersion = Schema.Schema.Type<typeof RowVersionSchema>

export const AddressSchema = Schema.StructWithRest(
  Schema.Struct({
    city: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Name of city.',
        jsonSchemaExamples: ['San Francisco'],
      }),
    ),
    contact_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Elon Musk'] }),
    ),
    country: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'country code according to ISO 3166-1 alpha-2.',
        jsonSchemaExamples: ['US'],
      }),
    ),
    county: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Address field that holds a sublocality, such as a county',
        jsonSchemaExamples: ['Santa Clara'],
      }),
    ),
    email: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['elon@musk.com'] }),
    ),
    fax: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['122-111-1111'] }),
    ),
    id: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['123'] })),
    latitude: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['40.759211'] }),
    ),
    line1: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Line 1 of the address e.g. number, street, suite, apt #, etc.',
        jsonSchemaExamples: ['Main street'],
      }),
    ),
    line2: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Line 2 of the address',
        jsonSchemaExamples: ['apt #'],
      }),
    ),
    line3: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Line 3 of the address',
        jsonSchemaExamples: ['Suite #'],
      }),
    ),
    line4: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Line 4 of the address',
        jsonSchemaExamples: ['delivery instructions'],
      }),
    ),
    longitude: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['-73.984638'] }),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['HQ US'] }),
    ),
    phone_number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['111-111-1111'] }),
    ),
    postal_code: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Zip code or equivalent.',
        jsonSchemaExamples: ['94104'],
      }),
    ),
    row_version: Schema.optionalKey(RowVersionSchema),
    salutation: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Mr'] }),
    ),
    state: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Name of state',
        jsonSchemaExamples: ['CA'],
      }),
    ),
    street_number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Street number',
        jsonSchemaExamples: ['25'],
      }),
    ),
    string: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        jsonSchemaExamples: ['25 Spring Street, Blackburn, VIC 3130'],
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literals([
        'primary',
        'secondary',
        'home',
        'office',
        'shipping',
        'billing',
        'other',
      ]).annotate({ jsonSchemaExamples: ['primary'] }),
    ),
    website: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['https://elonmusk.com'] }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'city',
        'contact_name',
        'country',
        'county',
        'email',
        'fax',
        'id',
        'latitude',
        'line1',
        'line2',
        'line3',
        'line4',
        'longitude',
        'name',
        'phone_number',
        'postal_code',
        'row_version',
        'salutation',
        'state',
        'street_number',
        'string',
        'type',
        'website',
      ].includes(key),
    ),
  ),
)

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const AssigneeSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: 'A unique identifier for an object.',
      jsonSchemaExamples: ['12345'],
    }),
    username: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['Cocoa'], readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'username'].includes(key))),
)

export type Assignee = Schema.Schema.Type<typeof AssigneeSchema>

export const BadRequestResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({ jsonSchemaExamples: ['Missing property foobar'] }),
      Schema.Struct({}).annotate({ jsonSchemaExamples: [{ missing: [{ foobar: 'required' }] }] }),
    ]).annotate({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      jsonSchemaExamples: ['Bad Request'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable message providing more details about the error.',
      jsonSchemaExamples: ['Invalid Params'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to documentation of error type',
      jsonSchemaExamples: ['https://developers.apideck.com/errors#requestvalidationerror'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [400] }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error returned',
      jsonSchemaExamples: ['RequestValidationError'],
    }),
  ),
})

export type BadRequestResponse = Schema.Schema.Type<typeof BadRequestResponseSchema>

export const CreatedAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description: 'The date and time when the object was created.',
  jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
  readOnly: true,
})

export type CreatedAt = Schema.Schema.Type<typeof CreatedAtSchema>

export const IdSchema = Schema.String.annotate({
  description: 'A unique identifier for an object.',
  jsonSchemaExamples: ['12345'],
  readOnly: true,
})

export type Id = Schema.Schema.Type<typeof IdSchema>

export const UpdatedAtSchema = Schema.NullOr(
  Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
).annotate({
  description: 'The date and time when the object was last updated.',
  jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
  readOnly: true,
})

export type UpdatedAt = Schema.Schema.Type<typeof UpdatedAtSchema>

export const CollectionSchema = Schema.StructWithRest(
  Schema.Struct({
    created_at: Schema.optionalKey(CreatedAtSchema),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Description of the collection',
        jsonSchemaExamples: ['IT Issues'],
      }),
    ),
    id: IdSchema,
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Name of the collection',
        jsonSchemaExamples: ['Main IT Issues'],
      }),
    ),
    parent_id: Schema.optionalKey(
      Schema.String.annotate({
        description: "The collections's parent ID",
        jsonSchemaExamples: ['12345'],
      }),
    ),
    type: Schema.optionalKey(
      Schema.String.annotate({
        description: "The collections's type",
        jsonSchemaExamples: ['Technical'],
      }),
    ),
    updated_at: Schema.optionalKey(UpdatedAtSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['created_at', 'description', 'id', 'name', 'parent_id', 'type', 'updated_at'].includes(key),
    ),
  ),
)

export type Collection = Schema.Schema.Type<typeof CollectionSchema>

export const CollectionTagSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: 'A unique identifier for an object.',
      jsonSchemaExamples: ['12345'],
    }),
    name: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['User Experience'], readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
)

export type CollectionTag = Schema.Schema.Type<typeof CollectionTagSchema>

export const CreatedBySchema = Schema.NullOr(Schema.String).annotate({
  description: 'The user who created the object.',
  jsonSchemaExamples: ['12345'],
  readOnly: true,
})

export type CreatedBy = Schema.Schema.Type<typeof CreatedBySchema>

export const CollectionTicketCommentSchema = Schema.StructWithRest(
  Schema.Struct({
    body: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Body of the comment',
        jsonSchemaExamples: ['What internet provider do you use?'],
      }),
    ),
    created_at: Schema.optionalKey(CreatedAtSchema),
    created_by: Schema.optionalKey(CreatedBySchema),
    id: Schema.optionalKey(IdSchema),
    updated_at: Schema.optionalKey(UpdatedAtSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['body', 'created_at', 'created_by', 'id', 'updated_at'].includes(key),
    ),
  ),
)

export type CollectionTicketComment = Schema.Schema.Type<typeof CollectionTicketCommentSchema>

export const PhotoUrlSchema = Schema.NullOr(Schema.String).annotate({
  description: 'The URL of the photo of a person.',
  jsonSchemaExamples: ['https://unavatar.io/elon-musk'],
})

export type PhotoUrl = Schema.Schema.Type<typeof PhotoUrlSchema>

export const CollectionUserSchema = Schema.StructWithRest(
  Schema.Struct({
    created_at: Schema.optionalKey(CreatedAtSchema),
    email: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['elon@musk.com'] }),
    ),
    first_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Elon'] }),
    ),
    id: Schema.optionalKey(IdSchema),
    last_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Musk'] }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Elon Musk'] })),
    photo_url: Schema.optionalKey(PhotoUrlSchema),
    updated_at: Schema.optionalKey(UpdatedAtSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'created_at',
        'email',
        'first_name',
        'id',
        'last_name',
        'name',
        'photo_url',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type CollectionUser = Schema.Schema.Type<typeof CollectionUserSchema>

export const SortDirectionSchema = Schema.Literals(['asc', 'desc'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
  .annotate({ description: 'The direction in which to sort the results' })

export type SortDirection = Schema.Schema.Type<typeof SortDirectionSchema>

export const CollectionsSortSchema = Schema.StructWithRest(
  Schema.Struct({
    by: Schema.optionalKey(
      Schema.Literals(['name', 'created_at', 'updated_at']).annotate({
        description: 'The field on which to sort the Collections',
        jsonSchemaExamples: ['name'],
      }),
    ),
    direction: Schema.optionalKey(SortDirectionSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['by', 'direction'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaExamples: [{ by: 'name', direction: 'desc' }] })

export type CollectionsSort = Schema.Schema.Type<typeof CollectionsSortSchema>

export const CommentsSortSchema = Schema.StructWithRest(
  Schema.Struct({
    by: Schema.optionalKey(
      Schema.Literals(['created_at', 'updated_at']).annotate({
        description: 'The field on which to sort the Comments',
        jsonSchemaExamples: ['created_at'],
      }),
    ),
    direction: Schema.optionalKey(SortDirectionSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['by', 'direction'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaExamples: [{ by: 'created_at', direction: 'desc' }] })

export type CommentsSort = Schema.Schema.Type<typeof CommentsSortSchema>

export const CompanyIdSchema = Schema.NullOr(Schema.String).annotate({
  description: 'The unique identifier of the company.',
  jsonSchemaExamples: ['23456'],
})

export type CompanyId = Schema.Schema.Type<typeof CompanyIdSchema>

export const CompanyNameSchema = Schema.NullOr(Schema.String).annotate({
  description: 'The name of the company.',
  jsonSchemaExamples: ['SpaceX'],
})

export type CompanyName = Schema.Schema.Type<typeof CompanyNameSchema>

export const UnifiedIdSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier of the resource',
    jsonSchemaExamples: ['12345'],
    readOnly: true,
  }),
})

export type UnifiedId = Schema.Schema.Type<typeof UnifiedIdSchema>

export const CreateCommentResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['add'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Tickets'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['jira'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type CreateCommentResponse = Schema.Schema.Type<typeof CreateCommentResponseSchema>

export const CreateTicketResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['add'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Tickets'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['jira'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type CreateTicketResponse = Schema.Schema.Type<typeof CreateTicketResponseSchema>

export const CurrencySchema = Schema.NullOr(
  Schema.Literals([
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
  ]),
).annotate({
  description:
    'Indicates the associated currency for an amount of money. Values correspond to [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217).',
  jsonSchemaExamples: ['USD'],
})

export type Currency = Schema.Schema.Type<typeof CurrencySchema>

export const CustomFieldSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'More information about the custom field',
        jsonSchemaExamples: ['Employee Level'],
      }),
    ),
    id: Schema.String.annotate({ jsonSchemaExamples: ['2389328923893298'] }),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Name of the custom field.',
        jsonSchemaExamples: ['employee_level'],
      }),
    ),
    value: Schema.optionalKey(
      Schema.Union([
        Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['Uses Salesforce and Marketo'],
        }),
        Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [10] }),
        Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [true] }),
        Schema.Array(Schema.String),
      ]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['description', 'id', 'name', 'value'].includes(key)),
  ),
)

export type CustomField = Schema.Schema.Type<typeof CustomFieldSchema>

export const DeleteCommentResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['add'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Tickets'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['jira'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type DeleteCommentResponse = Schema.Schema.Type<typeof DeleteCommentResponseSchema>

export const DeleteTicketResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['add'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Tickets'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['jira'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type DeleteTicketResponse = Schema.Schema.Type<typeof DeleteTicketResponseSchema>

export const UpdatedBySchema = Schema.NullOr(Schema.String).annotate({
  description: 'The user who last updated the object.',
  jsonSchemaExamples: ['12345'],
  readOnly: true,
})

export type UpdatedBy = Schema.Schema.Type<typeof UpdatedBySchema>

export const DepartmentSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['2'] })),
    created_at: Schema.optionalKey(CreatedAtSchema),
    created_by: Schema.optionalKey(CreatedBySchema),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['R&D'] }),
    ),
    id: Schema.optionalKey(IdSchema),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Department name',
        jsonSchemaExamples: ['R&D'],
      }),
    ),
    parent_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Parent ID',
        jsonSchemaExamples: ['22345'],
        readOnly: true,
      }),
    ),
    updated_at: Schema.optionalKey(UpdatedAtSchema),
    updated_by: Schema.optionalKey(UpdatedBySchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'code',
        'created_at',
        'created_by',
        'description',
        'id',
        'name',
        'parent_id',
        'updated_at',
        'updated_by',
      ].includes(key),
    ),
  ),
)

export type Department = Schema.Schema.Type<typeof DepartmentSchema>

export const DescriptionSchema = Schema.NullOr(Schema.String).annotate({
  description: 'A description of the object.',
  jsonSchemaExamples: ['A description'],
})

export type Description = Schema.Schema.Type<typeof DescriptionSchema>

export const DivisionSchema = Schema.NullOr(Schema.String).annotate({
  description:
    'The division the person is currently in. Usually a collection of departments or teams or regions.',
  jsonSchemaExamples: ['Europe'],
})

export type Division = Schema.Schema.Type<typeof DivisionSchema>

export const EmailSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ jsonSchemaExamples: ['elon@musk.com'] }),
    id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['123'] })),
    type: Schema.optionalKey(
      Schema.Literals(['primary', 'secondary', 'work', 'personal', 'billing', 'other']).annotate({
        jsonSchemaExamples: ['primary'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['email', 'id', 'type'].includes(key)),
  ),
)

export type Email = Schema.Schema.Type<typeof EmailSchema>

export const FirstNameSchema = Schema.NullOr(Schema.String).annotate({
  description: 'The first name of the person.',
  jsonSchemaExamples: ['Elon'],
})

export type FirstName = Schema.Schema.Type<typeof FirstNameSchema>

export const GenderSchema = Schema.NullOr(
  Schema.Literals(['male', 'female', 'unisex', 'other', 'not_specified']),
).annotate({
  description: 'The gender represents the gender identity of a person.',
  jsonSchemaExamples: ['male'],
})

export type Gender = Schema.Schema.Type<typeof GenderSchema>

export const GetCollectionResponseSchema = Schema.Struct({
  data: CollectionSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Tickets'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['jira'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetCollectionResponse = Schema.Schema.Type<typeof GetCollectionResponseSchema>

export const LinksSchema = Schema.Struct({
  current: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to navigate to the current page through the API',
      jsonSchemaExamples: ['https://unify.apideck.com/crm/companies'],
    }),
  ),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Link to navigate to the previous page through the API',
      jsonSchemaExamples: [
        'https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjM',
      ],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Link to navigate to the previous page through the API',
      jsonSchemaExamples: [
        'https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjE%3D',
      ],
    }),
  ),
}).annotate({ description: 'Links to navigate to previous or next pages through the API' })

export type Links = Schema.Schema.Type<typeof LinksSchema>

export const MetaSchema = Schema.Struct({
  cursors: Schema.optionalKey(
    Schema.Struct({
      current: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Cursor to navigate to the current page of results through the API',
          jsonSchemaExamples: ['em9oby1jcm06OnBhZ2U6OjI='],
        }),
      ),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Cursor to navigate to the next page of results through the API',
          jsonSchemaExamples: ['em9oby1jcm06OnBhZ2U6OjM='],
        }),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Cursor to navigate to the previous page of results through the API',
          jsonSchemaExamples: ['em9oby1jcm06OnBhZ2U6OjE='],
        }),
      ),
    }).annotate({ description: 'Cursors to navigate to previous or next pages through the API' }),
  ),
  items_on_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of items returned in the data property of the response',
      jsonSchemaExamples: [50],
    }),
  ),
}).annotate({ description: 'Response metadata' })

export type Meta = Schema.Schema.Type<typeof MetaSchema>

export const GetCollectionTagsResponseSchema = Schema.Struct({
  data: Schema.Array(CollectionTagSchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['all'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Tickets'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['jira'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetCollectionTagsResponse = Schema.Schema.Type<typeof GetCollectionTagsResponseSchema>

export const GetCollectionUserResponseSchema = Schema.Struct({
  data: CollectionUserSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Tickets'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['jira'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetCollectionUserResponse = Schema.Schema.Type<typeof GetCollectionUserResponseSchema>

export const GetCollectionUsersResponseSchema = Schema.Struct({
  data: Schema.Array(CollectionUserSchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['all'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Tickets'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['jira'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetCollectionUsersResponse = Schema.Schema.Type<typeof GetCollectionUsersResponseSchema>

export const GetCollectionsResponseSchema = Schema.Struct({
  data: Schema.Array(CollectionSchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['all'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Tickets'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['jira'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetCollectionsResponse = Schema.Schema.Type<typeof GetCollectionsResponseSchema>

export const GetCommentResponseSchema = Schema.Struct({
  data: CollectionTicketCommentSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Tickets'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['sage-hr'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetCommentResponse = Schema.Schema.Type<typeof GetCommentResponseSchema>

export const GetCommentsResponseSchema = Schema.Struct({
  data: Schema.Array(CollectionTicketCommentSchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['all'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Tickets'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['jira'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetCommentsResponse = Schema.Schema.Type<typeof GetCommentsResponseSchema>

export const TicketSchema = Schema.StructWithRest(
  Schema.Struct({
    assignees: Schema.optionalKey(Schema.Array(AssigneeSchema)),
    collection_id: Schema.optionalKey(
      Schema.String.annotate({
        description: "The ticket's collection ID",
        jsonSchemaExamples: ['12345'],
        readOnly: true,
      }),
    ),
    completed_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'When the ticket was completed',
        jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
        readOnly: true,
      }),
    ),
    created_at: Schema.optionalKey(CreatedAtSchema),
    created_by: Schema.optionalKey(CreatedBySchema),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ticket's description. HTML version of description is mapped if supported by the third-party platform",
        jsonSchemaExamples: ['I am facing issues with my internet connection'],
      }),
    ),
    due_date: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'Due date of the ticket',
        jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
      }),
    ),
    id: IdSchema,
    parent_id: Schema.optionalKey(
      Schema.String.annotate({
        description: "The ticket's parent ID",
        jsonSchemaExamples: ['12345'],
      }),
    ),
    priority: Schema.optionalKey(
      Schema.Literals(['low', 'normal', 'high', 'urgent']).annotate({
        description: 'Priority of the ticket',
        jsonSchemaExamples: ['high'],
      }),
    ),
    status: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The current status of the ticket. Possible values include: open, in_progress, closed, or - in cases where there is no clear mapping - the original value passed through.',
        jsonSchemaExamples: ['open'],
      }),
    ),
    subject: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Subject of the ticket',
        jsonSchemaExamples: ['Technical Support Request'],
      }),
    ),
    tags: Schema.optionalKey(Schema.Array(CollectionTagSchema)),
    type: Schema.optionalKey(
      Schema.String.annotate({
        description: "The ticket's type",
        jsonSchemaExamples: ['Technical'],
      }),
    ),
    updated_at: Schema.optionalKey(UpdatedAtSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'assignees',
        'collection_id',
        'completed_at',
        'created_at',
        'created_by',
        'description',
        'due_date',
        'id',
        'parent_id',
        'priority',
        'status',
        'subject',
        'tags',
        'type',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type Ticket = Schema.Schema.Type<typeof TicketSchema>

export const GetTicketResponseSchema = Schema.Struct({
  data: TicketSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Tickets'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['sage-hr'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetTicketResponse = Schema.Schema.Type<typeof GetTicketResponseSchema>

export const GetTicketsResponseSchema = Schema.Struct({
  data: Schema.Array(TicketSchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['all'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Tickets'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['jira'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetTicketsResponse = Schema.Schema.Type<typeof GetTicketsResponseSchema>

export const IssueTrackingEventTypeSchema = Schema.Literals([
  '*',
  'issue-tracking.ticket.created',
  'issue-tracking.ticket.updated',
  'issue-tracking.ticket.deleted',
])

export type IssueTrackingEventType = Schema.Schema.Type<typeof IssueTrackingEventTypeSchema>

export const IssueTrackingWebhookEventSchema = Schema.Struct({
  ...Schema.Struct({
    entity_id: Schema.optionalKey(
      Schema.String.annotate({
        description: "The service provider's ID of the entity that triggered this event",
        jsonSchemaExamples: ['123456ASDF'],
      }),
    ),
    entity_type: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The type entity that triggered this event',
        jsonSchemaExamples: ['Company'],
      }),
    ),
    entity_url: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The url to retrieve entity detail.',
        jsonSchemaExamples: ['https://unify.apideck.com/crm/contacts/123456'],
      }),
    ),
    event_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Unique reference to this request event',
        jsonSchemaExamples: ['9755c355-56c3-4a2f-a2da-86ff4411fccb'],
      }),
    ),
    execution_attempt: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'The current count this request event has been attempted',
        jsonSchemaExamples: [2],
      }),
    ),
    occurred_at: Schema.optionalKey(
      Schema.String.annotate({
        description: 'ISO Datetime for when the original event occurred',
        jsonSchemaExamples: ['2021-10-01T03:14:55.419Z'],
      }),
    ),
    service_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Service provider identifier',
        jsonSchemaExamples: ['close'],
      }),
    ),
  }).fields,
  ...Schema.Struct({ event_type: Schema.optionalKey(IssueTrackingEventTypeSchema) }).fields,
})

export type IssueTrackingWebhookEvent = Schema.Schema.Type<typeof IssueTrackingWebhookEventSchema>

export const IssuesFilterSchema = Schema.StructWithRest(
  Schema.Struct({
    assignee_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Only return tickets assigned to a specific user',
        jsonSchemaExamples: ['2332bd9c2eaaa5dcfa14721c'],
      }),
    ),
    since: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'Only return tickets since a specific date',
        jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
      }),
    ),
    status: Schema.Array(Schema.String)
      .check(Schema.isUnique())
      .pipe(Schema.withDecodingDefault(Effect.succeed([])))
      .annotate({
        description:
          'Filter by ticket status, can be `open`, `closed` or `all`. Will passthrough if none of the above match',
        jsonSchemaExamples: [['closed']],
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['assignee_id', 'since', 'status'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaExamples: [{ status: ['open'] }] })

export type IssuesFilter = Schema.Schema.Type<typeof IssuesFilterSchema>

export const LanguageSchema = Schema.NullOr(Schema.String).annotate({
  description: 'language code according to ISO 639-1. For the United States - EN',
  jsonSchemaExamples: ['EN'],
})

export type Language = Schema.Schema.Type<typeof LanguageSchema>

export const LastNameSchema = Schema.NullOr(Schema.String).annotate({
  description: 'The last name of the person.',
  jsonSchemaExamples: ['Musk'],
})

export type LastName = Schema.Schema.Type<typeof LastNameSchema>

export const MiddleNameSchema = Schema.NullOr(Schema.String).annotate({
  description: 'Middle name of the person.',
  jsonSchemaExamples: ['D.'],
})

export type MiddleName = Schema.Schema.Type<typeof MiddleNameSchema>

export const NotFoundResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({ jsonSchemaExamples: ["Could not find widget with id: '123'"] }),
      Schema.Struct({}).annotate({
        jsonSchemaExamples: [{ not_found: { entity: 'widget', id: '123' } }],
      }),
    ]).annotate({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      jsonSchemaExamples: ['Not Found'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable message providing more details about the error.',
      jsonSchemaExamples: ['Unknown Widget'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to documentation of error type',
      jsonSchemaExamples: ['https://developers.apideck.com/errors#entitynotfounderror'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [404] }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error returned',
      jsonSchemaExamples: ['EntityNotFoundError'],
    }),
  ),
})

export type NotFoundResponse = Schema.Schema.Type<typeof NotFoundResponseSchema>

export const NotImplementedResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({
        jsonSchemaExamples: [
          "Failed to retrieve Widget tokenUrl from 'components.securitySchemes.OAuth2.flows'",
        ],
      }),
      Schema.Struct({}),
    ]).annotate({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      jsonSchemaExamples: ['Not Implemented'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable message providing more details about the error.',
      jsonSchemaExamples: ['Unmapped Attribute'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to documentation of error type',
      jsonSchemaExamples: ['https://developers.apideck.com/errors#mappingerror'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [501] }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error returned',
      jsonSchemaExamples: ['MappingError'],
    }),
  ),
})

export type NotImplementedResponse = Schema.Schema.Type<typeof NotImplementedResponseSchema>

export const PassThroughQuerySchema = Schema.Struct({
  example_downstream_property: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'All passthrough query parameters are passed along to the connector as is (?pass_through[search]=leads becomes ?search=leads)',
    }),
  ),
})

export type PassThroughQuery = Schema.Schema.Type<typeof PassThroughQuerySchema>

export const PaymentRequiredResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
      jsonSchemaExamples: ['You have reached your limit of 2000'],
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      jsonSchemaExamples: ['Payment Required'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable message providing more details about the error.',
      jsonSchemaExamples: ['Request Limit Reached'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to documentation of error type',
      jsonSchemaExamples: ['https://developers.apideck.com/errors#requestlimiterror'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [402] }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error returned',
      jsonSchemaExamples: ['RequestLimitError'],
    }),
  ),
})

export type PaymentRequiredResponse = Schema.Schema.Type<typeof PaymentRequiredResponseSchema>

export const PaymentUnitSchema = Schema.Literals([
  'hour',
  'week',
  'month',
  'year',
  'paycheck',
]).annotate({
  description: 'Unit of measurement for employee compensation.',
  jsonSchemaExamples: ['year'],
})

export type PaymentUnit = Schema.Schema.Type<typeof PaymentUnitSchema>

export const PhoneNumberSchema = Schema.StructWithRest(
  Schema.Struct({
    area_code: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['323'] }),
    ),
    country_code: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['1'] }),
    ),
    extension: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['105'] }),
    ),
    id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
    ),
    number: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ jsonSchemaExamples: ['111-111-1111'] }),
    type: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({ jsonSchemaExamples: ['primary'] }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['area_code', 'country_code', 'extension', 'id', 'number', 'type'].includes(key),
    ),
  ),
)

export type PhoneNumber = Schema.Schema.Type<typeof PhoneNumberSchema>

export const TicketsSortSchema = Schema.StructWithRest(
  Schema.Struct({
    by: Schema.optionalKey(
      Schema.Literals(['created_at', 'updated_at']).annotate({
        description: 'The field on which to sort the Tickets',
        jsonSchemaExamples: ['created_at'],
      }),
    ),
    direction: Schema.optionalKey(SortDirectionSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['by', 'direction'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaExamples: [{ by: 'created_at', direction: 'desc' }] })

export type TicketsSort = Schema.Schema.Type<typeof TicketsSortSchema>

export const TitleSchema = Schema.NullOr(Schema.String).annotate({
  description: 'The job title of the person.',
  jsonSchemaExamples: ['CEO'],
})

export type Title = Schema.Schema.Type<typeof TitleSchema>

export const TooManyRequestsResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.Struct({
      context: Schema.optionalKey(Schema.String),
      error: Schema.optionalKey(Schema.Unknown),
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 6585)',
      jsonSchemaExamples: ['Too Many Requests'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable message providing more details about the error.',
      jsonSchemaExamples: ['Connector Rate Limit Error'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to documentation of error type',
      jsonSchemaExamples: ['https://developers.apideck.com/errors#connectorratelimiterror'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [429] }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error returned',
      jsonSchemaExamples: ['ConnectorRateLimitError'],
    }),
  ),
})

export type TooManyRequestsResponse = Schema.Schema.Type<typeof TooManyRequestsResponseSchema>

export const UnauthorizedResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
      jsonSchemaExamples: ['Failed to generate valid JWT Session. Verify applicationId is correct'],
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      jsonSchemaExamples: ['Unauthorized'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable message providing more details about the error.',
      jsonSchemaExamples: ['Unauthorized Request'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to documentation of error type',
      jsonSchemaExamples: ['https://developers.apideck.com/errors#unauthorizederror'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [401] }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error returned',
      jsonSchemaExamples: ['UnauthorizedError'],
    }),
  ),
})

export type UnauthorizedResponse = Schema.Schema.Type<typeof UnauthorizedResponseSchema>

export const UnexpectedErrorResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({ jsonSchemaExamples: ['Missing Header: x-apideck-consumer-id'] }),
      Schema.Struct({}).annotate({
        jsonSchemaExamples: [{ missing: [{ 'x-apideck-consumer-id': 'required' }] }],
      }),
    ]).annotate({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      jsonSchemaExamples: ['Bad Request'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable message providing more details about the error.',
      jsonSchemaExamples: ['Invalid Params'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to documentation of error type',
      jsonSchemaExamples: ['https://developers.apideck.com/errors#unauthorizederror'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [400] }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error returned',
      jsonSchemaExamples: ['RequestHeadersValidationError'],
    }),
  ),
})

export type UnexpectedErrorResponse = Schema.Schema.Type<typeof UnexpectedErrorResponseSchema>

export const UnprocessableResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
      jsonSchemaExamples: ['Unprocessable request, please verify your request headers and body.'],
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      jsonSchemaExamples: ['Unprocessable Entity'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable message providing more details about the error.',
      jsonSchemaExamples: ['Invalid State'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to documentation of error type',
      jsonSchemaExamples: ['https://developers.apideck.com/errors#invalidstateerror'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [422] }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error returned',
      jsonSchemaExamples: ['InvalidStateError'],
    }),
  ),
})

export type UnprocessableResponse = Schema.Schema.Type<typeof UnprocessableResponseSchema>

export const UpdateCommentResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['update'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Tickets'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['github'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type UpdateCommentResponse = Schema.Schema.Type<typeof UpdateCommentResponseSchema>

export const UpdateTicketResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['update'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Tickets'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['github'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type UpdateTicketResponse = Schema.Schema.Type<typeof UpdateTicketResponseSchema>

export const WebsiteSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
    ),
    type: Schema.optionalKey(
      Schema.Literals(['primary', 'secondary', 'work', 'personal', 'other']).annotate({
        jsonSchemaExamples: ['primary'],
      }),
    ),
    url: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ jsonSchemaExamples: ['http://example.com'] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'type', 'url'].includes(key)),
  ),
)

export type Website = Schema.Schema.Type<typeof WebsiteSchema>

export const ApplicationIdParamsSchema = Schema.String
export const CollectionIdParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['apideck-io'],
})
export const CollectionsSortParamsSchema = CollectionsSortSchema
export const CommentsSortParamsSchema = CommentsSortSchema
export const ConsumerIdParamsSchema = Schema.String
export const CursorParamsSchema = Schema.NullOr(Schema.String)
export const FieldsParamsSchema = Schema.NullOr(Schema.String)
export const IdParamsSchema = Schema.String
export const IssuesFilterParamsSchema = IssuesFilterSchema
export const LimitParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
export const RawParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
)
  .pipe(
    Schema.decodeTo(
      Schema.Boolean,
      SchemaTransformation.transform({
        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
        encode: (output) => (output ? 'true' : 'false'),
      }),
    ),
  )
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
export const ServiceIdParamsSchema = Schema.String
export const TicketIdParamsSchema = Schema.String
export const TicketsSortParamsSchema = TicketsSortSchema

export const ApiKeySecurityScheme = {
  description:
    'To use API you have to sign up and get your own API key. Unify API accounts have sandbox mode and live mode API keys. \nTo change modes just use the appropriate key to get a live or test object. You can find your API keys on the unify settings of your Apideck app.\nYour Apideck application_id can also be found on the same page.\n\nAuthenticate your API requests by including your test or live secret API key in the request header. \n\n- Bearer authorization header: `Authorization: Bearer <your-apideck-api-key>`\n- Application id header: `x-apideck-app-id: <your-apideck-app-id>`\n\nYou should use the public keys on the SDKs and the secret keys to authenticate API requests.\n\n**Do not share or include your secret API keys on client side code.** Your API keys carry significant privileges. Please ensure to keep them 100% secure and be sure to not share your secret API keys in areas that are publicly accessible like GitHub.\n\nLearn how to set the Authorization header inside Postman https://learning.postman.com/docs/postman/sending-api-requests/authorization/#api-key\n\nGo to Unify to grab your API KEY https://app.apideck.com/unify/api-keys\n',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}

export const BadRequestResponseResponse = {
  content: { 'application/json': { schema: BadRequestResponseSchema } },
  description: 'Bad Request',
}
export const CreateCommentResponseResponse = {
  content: { 'application/json': { schema: CreateCommentResponseSchema } },
  description: 'Create a Comment',
}
export const CreateTicketResponseResponse = {
  content: { 'application/json': { schema: CreateTicketResponseSchema } },
  description: 'Create a Ticket',
}
export const DeleteCommentResponseResponse = {
  content: { 'application/json': { schema: DeleteCommentResponseSchema } },
  description: 'Delete a Comment',
}
export const DeleteTicketResponseResponse = {
  content: { 'application/json': { schema: DeleteTicketResponseSchema } },
  description: 'Delete a Ticket',
}
export const GetCollectionResponseResponse = {
  content: { 'application/json': { schema: GetCollectionResponseSchema } },
  description: 'Get a Collection',
}
export const GetCollectionTagsResponseResponse = {
  content: { 'application/json': { schema: GetCollectionTagsResponseSchema } },
  description: 'List Tags',
}
export const GetCollectionUserResponseResponse = {
  content: { 'application/json': { schema: GetCollectionUserResponseSchema } },
  description: 'User',
}
export const GetCollectionUsersResponseResponse = {
  content: { 'application/json': { schema: GetCollectionUsersResponseSchema } },
  description: 'Users',
}
export const GetCollectionsResponseResponse = {
  content: { 'application/json': { schema: GetCollectionsResponseSchema } },
  description: 'List Collections',
}
export const GetCommentResponseResponse = {
  content: { 'application/json': { schema: GetCommentResponseSchema } },
  description: 'Get a Comment',
}
export const GetCommentsResponseResponse = {
  content: { 'application/json': { schema: GetCommentsResponseSchema } },
  description: 'List Comments',
}
export const GetTicketResponseResponse = {
  content: { 'application/json': { schema: GetTicketResponseSchema } },
  description: 'Get a Ticket',
}
export const GetTicketsResponseResponse = {
  content: { 'application/json': { schema: GetTicketsResponseSchema } },
  description: 'List Tickets',
}
export const NotFoundResponseResponse = {
  content: { 'application/json': { schema: NotFoundResponseSchema } },
  description: 'The specified resource was not found',
}
export const NotImplementedResponseResponse = {
  content: { 'application/json': { schema: NotImplementedResponseSchema } },
  description: 'Not Implemented',
}
export const PaymentRequiredResponseResponse = {
  content: { 'application/json': { schema: PaymentRequiredResponseSchema } },
  description: 'Payment Required',
}
export const UnauthorizedResponseResponse = {
  content: { 'application/json': { schema: UnauthorizedResponseSchema } },
  description: 'Unauthorized',
}
export const UnexpectedErrorResponseResponse = {
  content: { 'application/json': { schema: UnexpectedErrorResponseSchema } },
  description: 'Unexpected error',
}
export const UnprocessableResponseResponse = {
  content: { 'application/json': { schema: UnprocessableResponseSchema } },
  description: 'Unprocessable',
}
export const UpdateCommentResponseResponse = {
  content: { 'application/json': { schema: UpdateCommentResponseSchema } },
  description: 'Update a Comment',
}
export const UpdateTicketResponseResponse = {
  content: { 'application/json': { schema: UpdateTicketResponseSchema } },
  description: 'Update a Ticket',
}

export const getIssueTrackingCollectionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      sort: Schema.StructWithRest(
        Schema.Struct({
          by: Schema.optionalKey(
            Schema.Literals(['name', 'created_at', 'updated_at']).annotate({
              description: 'The field on which to sort the Collections',
              jsonSchemaExamples: ['name'],
            }),
          ),
          direction: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('asc')))
            .annotate({ description: 'The direction in which to sort the results' }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['by', 'direction'].includes(key)),
          ),
        )
        .annotate({ jsonSchemaExamples: [{ by: 'name', direction: 'desc' }] }),
      fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetCollectionsResponseSchema),
})

export const getIssueTrackingCollectionsCollectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_id: Schema.String.annotate({ jsonSchemaExamples: ['apideck-io'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetCollectionResponseSchema),
})

export const getIssueTrackingCollectionsCollectionIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_id: Schema.String.annotate({ jsonSchemaExamples: ['apideck-io'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetCollectionTagsResponseSchema),
})

export const getIssueTrackingCollectionsCollectionIdTicketsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_id: Schema.String.annotate({ jsonSchemaExamples: ['apideck-io'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      sort: Schema.StructWithRest(
        Schema.Struct({
          by: Schema.optionalKey(
            Schema.Literals(['created_at', 'updated_at']).annotate({
              description: 'The field on which to sort the Tickets',
              jsonSchemaExamples: ['created_at'],
            }),
          ),
          direction: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('asc')))
            .annotate({ description: 'The direction in which to sort the results' }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['by', 'direction'].includes(key)),
          ),
        )
        .annotate({ jsonSchemaExamples: [{ by: 'created_at', direction: 'desc' }] }),
      filter: Schema.StructWithRest(
        Schema.Struct({
          assignee_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Only return tickets assigned to a specific user',
              jsonSchemaExamples: ['2332bd9c2eaaa5dcfa14721c'],
            }),
          ),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Only return tickets since a specific date',
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
            }),
          ),
          status: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
          )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
            .annotate({
              description:
                'Filter by ticket status, can be `open`, `closed` or `all`. Will passthrough if none of the above match',
              jsonSchemaExamples: [['closed']],
            }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['assignee_id', 'since', 'status'].includes(key)),
          ),
        )
        .annotate({ jsonSchemaExamples: [{ status: ['open'] }] }),
      fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetTicketsResponseSchema),
})

export const postIssueTrackingCollectionsCollectionIdTicketsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_id: Schema.String.annotate({ jsonSchemaExamples: ['apideck-io'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TicketSchema),
  response: Schema.toStandardSchemaV1(CreateTicketResponseSchema),
})

export const getIssueTrackingCollectionsCollectionIdTicketsTicketIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ticket_id: Schema.String,
      collection_id: Schema.String.annotate({ jsonSchemaExamples: ['apideck-io'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetTicketResponseSchema),
})

export const deleteIssueTrackingCollectionsCollectionIdTicketsTicketIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ticket_id: Schema.String,
      collection_id: Schema.String.annotate({ jsonSchemaExamples: ['apideck-io'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeleteTicketResponseSchema),
})

export const patchIssueTrackingCollectionsCollectionIdTicketsTicketIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ticket_id: Schema.String,
      collection_id: Schema.String.annotate({ jsonSchemaExamples: ['apideck-io'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TicketSchema),
  response: Schema.toStandardSchemaV1(UpdateTicketResponseSchema),
})

export const getIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_id: Schema.String.annotate({ jsonSchemaExamples: ['apideck-io'] }),
      ticket_id: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      sort: Schema.StructWithRest(
        Schema.Struct({
          by: Schema.optionalKey(
            Schema.Literals(['created_at', 'updated_at']).annotate({
              description: 'The field on which to sort the Comments',
              jsonSchemaExamples: ['created_at'],
            }),
          ),
          direction: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('asc')))
            .annotate({ description: 'The direction in which to sort the results' }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['by', 'direction'].includes(key)),
          ),
        )
        .annotate({ jsonSchemaExamples: [{ by: 'created_at', direction: 'desc' }] }),
      fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetCommentsResponseSchema),
})

export const postIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        collection_id: Schema.String.annotate({ jsonSchemaExamples: ['apideck-io'] }),
        ticket_id: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        raw: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-apideck-consumer-id': Schema.String,
        'x-apideck-app-id': Schema.String,
        'x-apideck-service-id': Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(CollectionTicketCommentSchema),
    response: Schema.toStandardSchemaV1(CreateCommentResponseSchema),
  },
)

export const getIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String,
        collection_id: Schema.String.annotate({ jsonSchemaExamples: ['apideck-io'] }),
        ticket_id: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        raw: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
        limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
        fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-apideck-consumer-id': Schema.String,
        'x-apideck-app-id': Schema.String,
        'x-apideck-service-id': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(GetCommentResponseSchema),
  })

export const deleteIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String,
        collection_id: Schema.String.annotate({ jsonSchemaExamples: ['apideck-io'] }),
        ticket_id: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        raw: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-apideck-consumer-id': Schema.String,
        'x-apideck-app-id': Schema.String,
        'x-apideck-service-id': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(DeleteCommentResponseSchema),
  })

export const patchIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String,
        collection_id: Schema.String.annotate({ jsonSchemaExamples: ['apideck-io'] }),
        ticket_id: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        raw: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-apideck-consumer-id': Schema.String,
        'x-apideck-app-id': Schema.String,
        'x-apideck-service-id': Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(CollectionTicketCommentSchema),
    response: Schema.toStandardSchemaV1(UpdateCommentResponseSchema),
  })

export const getIssueTrackingCollectionsCollectionIdUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_id: Schema.String.annotate({ jsonSchemaExamples: ['apideck-io'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetCollectionUsersResponseSchema),
})

export const getIssueTrackingCollectionsCollectionIdUsersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection_id: Schema.String.annotate({ jsonSchemaExamples: ['apideck-io'] }),
      id: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetCollectionUserResponseSchema),
})
