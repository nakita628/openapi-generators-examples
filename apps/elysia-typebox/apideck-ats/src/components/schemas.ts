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

export const AnonymizedSchema = t.Boolean({ example: true, title: 'Anonymized' })

export const ArchivedSchema = t.Boolean({ example: false, title: 'Archived' })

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

export const DeletedSchema = t.Union([t.Boolean({ example: true, title: 'Deleted' }), t.Null()])

export const DeletedAtSchema = t.Union([
  t.Date({
    example: '2020-09-30T07:43:32.000Z',
    title: 'Deleted at (timestamp)',
    description: 'The time at which the object was deleted.',
    readOnly: true,
  }),
  t.Null(),
])

export const DeletedBySchema = t.Union([
  t.String({
    example: '12345',
    title: 'Deleted by',
    description: 'The user who deleted the object.',
    readOnly: true,
  }),
  t.Null(),
])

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

export const InitialsSchema = t.Union([
  t.String({
    example: 'EM',
    title: 'Initials',
    description:
      'The initials of the person, usually derived from their first, middle, and last names.',
  }),
  t.Null(),
])

export const LastInteractionAtSchema = t.Date({
  example: '2020-09-30T07:43:32.000Z',
  title: 'Last interaction at (timestamp)',
  readOnly: true,
})

export const OwnerIdSchema = t.String({ example: '54321', title: 'Owner ID' })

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

export const RecordUrlSchema = t.Union([
  t.String({ example: 'https://app.intercom.io/contacts/12345', title: 'Record URL' }),
  t.Null(),
])

export const TagsSchema = t.Array(t.String(), { example: ['New'] })

export const TitleSchema = t.Union([
  t.String({ example: 'CEO', title: 'Job title', description: 'The job title of the person.' }),
  t.Null(),
])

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

export const ApplicantSchema = t.Object(
  {
    addresses: t.Optional(t.Array(AddressSchema)),
    anonymized: t.Optional(AnonymizedSchema),
    applications: t.Optional(
      t.Union([
        t.Array(t.String(), {
          example: ['a0d636c6-43b3-4bde-8c70-85b707d992f4', 'a98lfd96-43b3-4bde-8c70-85b707d992e6'],
        }),
        t.Null(),
      ]),
    ),
    archived: t.Optional(ArchivedSchema),
    birthday: t.Optional(
      t.Union([
        t.Date({
          example: '2000-08-12',
          title: 'Birth Date',
          description: 'The date of birth of the person.',
        }),
        t.Null(),
      ]),
    ),
    confidential: t.Optional(t.Boolean({ example: false, title: 'Confidential' })),
    coordinator_id: t.Optional(t.String({ example: '12345', title: 'Coordinator ID' })),
    cover_letter: t.Optional(
      t.String({
        example:
          'I submit this application to express my sincere interest in the API developer position. In the previous role, I was responsible for leadership and ...',
        title: 'Cover letter',
      }),
    ),
    created_at: t.Optional(CreatedAtSchema),
    created_by: t.Optional(CreatedBySchema),
    custom_fields: t.Optional(t.Array(CustomFieldSchema)),
    cv_url: t.ReadonlyOptional(
      t.String({
        example:
          'https://recruitee-main.s3.eu-central-1.amazonaws.com/candidates/36615291/pdf_cv_38swhu4w42k1.pdf?response-content-disposition=inline&response-content-type=application%2Fpdf&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAQYHB7CA5RLR4Y3ON%2F20220514%2Feu-central-1%2Fs3%2Faws4_request&X-Amz-Date=20220514T235654Z&X-Amz-Expires=36000&X-Amz-SignedHeaders=host&X-Amz-Signature=72c0621f5976db75b54de487eb821a8e73480d7f2a6a4a9713ab997944b0561f',
        title: 'CV URL',
        readOnly: true,
      }),
    ),
    deleted: t.Optional(DeletedSchema),
    deleted_at: t.Optional(DeletedAtSchema),
    deleted_by: t.Optional(DeletedBySchema),
    emails: t.Optional(t.Array(EmailSchema)),
    first_name: t.Optional(
      t.Union([
        t.String({
          example: 'Elon',
          title: 'First name',
          description: 'The first name of the person.',
        }),
        t.Null(),
      ]),
    ),
    followers: t.Optional(
      t.Union([
        t.Array(t.String(), {
          example: ['a0d636c6-43b3-4bde-8c70-85b707d992f4', 'a98lfd96-43b3-4bde-8c70-85b707d992e6'],
        }),
        t.Null(),
      ]),
    ),
    headline: t.Optional(
      t.String({
        example: 'PepsiCo, Inc, Central Perk',
        title: 'Headline',
        description:
          'Typically a list of previous companies where the contact has worked or schools that the contact has attended',
      }),
    ),
    id: t.Optional(IdSchema),
    initials: t.Optional(InitialsSchema),
    job_url: t.ReadonlyOptional(
      t.Union([
        t.String({
          example: 'https://democompany.recruitee.com/o/example-talent-pool',
          title: 'Job URL',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    last_interaction_at: t.Optional(LastInteractionAtSchema),
    last_name: t.Optional(
      t.Union([
        t.String({
          example: 'Musk',
          title: 'Last name',
          description: 'The last name of the person.',
        }),
        t.Null(),
      ]),
    ),
    middle_name: t.Optional(
      t.Union([
        t.String({
          example: 'D.',
          title: 'Middle name',
          description: 'Middle name of the person.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.String({ example: 'Elon Musk', description: 'The name of an applicant.' })),
    owner_id: t.Optional(OwnerIdSchema),
    phone_numbers: t.Optional(t.Array(PhoneNumberSchema)),
    photo_url: t.Optional(
      t.Union([
        t.String({
          example: 'https://unavatar.io/elon-musk',
          title: 'Photo URL',
          description: 'The URL of the photo of a person.',
        }),
        t.Null(),
      ]),
    ),
    position_id: t.Optional(
      t.String({ example: '123', description: 'The PositionId the applicant applied for.' }),
    ),
    record_url: t.Optional(RecordUrlSchema),
    recruiter_id: t.Optional(t.String({ example: '12345', title: 'Recruiter ID' })),
    rejected_at: t.ReadonlyOptional(
      t.Union([
        t.Date({
          example: '2020-09-30T07:43:32.000Z',
          title: 'Rejected at (timestamp)',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    social_links: t.Optional(
      t.Array(
        t.Object(
          {
            id: t.Optional(t.Union([t.String({ example: '12345' }), t.Null()])),
            type: t.Optional(t.Union([t.String({ example: 'twitter' }), t.Null()])),
            url: t.String({ minLength: 1, example: 'https://www.twitter.com/apideck-io' }),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    source_id: t.ReadonlyOptional(
      t.String({ example: '12345', title: 'Source ID', readOnly: true }),
    ),
    sourced_by: t.ReadonlyOptional(
      t.Union([t.String({ example: '12345', title: 'Sourced by', readOnly: true }), t.Null()]),
    ),
    sources: t.Optional(t.Union([t.Array(t.String(), { example: ['Job site'] }), t.Null()])),
    stage_id: t.Optional(t.String({ example: '12345', title: 'Stage' })),
    tags: t.Optional(TagsSchema),
    title: t.Optional(TitleSchema),
    updated_at: t.Optional(UpdatedAtSchema),
    updated_by: t.Optional(UpdatedBySchema),
    websites: t.Optional(
      t.Array(
        t.Object(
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
        ),
      ),
    ),
  },
  { additionalProperties: false },
)

export const ApplicantsFilterSchema = t.Object(
  { job_id: t.Optional(t.String({ example: '1234', description: 'Id of the job to filter on' })) },
  { additionalProperties: false, example: { job_id: '1234' } },
)

export const AtsActivitySchema = t.Object(
  {
    created_at: t.Optional(CreatedAtSchema),
    created_by: t.Optional(CreatedBySchema),
    id: t.Optional(IdSchema),
    updated_at: t.Optional(UpdatedAtSchema),
    updated_by: t.Optional(UpdatedBySchema),
  },
  { additionalProperties: false },
)

export const AtsEventTypeSchema = t.UnionEnum(
  [
    'ats.job.created',
    'ats.job.updated',
    'ats.job.deleted',
    'ats.applicant.created',
    'ats.applicant.updated',
    'ats.applicant.deleted',
  ],
  { example: 'ats.job.created', default: undefined },
)

export const AtsWebhookEventSchema = t.Intersect([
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
  t.Object({ event_type: t.Optional(AtsEventTypeSchema) }),
])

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

export const CodeSchema = t.String({ example: '123-OC', description: 'The code of the job.' })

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

export const CreateApplicantResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'add', description: 'Operation performed' }),
  resource: t.String({ example: 'Applicants', description: 'Unified API resource name' }),
  service: t.String({ example: 'lever', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const CreateJobResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'add', description: 'Operation performed' }),
  resource: t.String({ example: 'Jobs', description: 'Unified API resource name' }),
  service: t.String({ example: 'sage-hr', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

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

export const DeleteJobResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'delete', description: 'Operation performed' }),
  resource: t.String({ example: 'Jobs', description: 'Unified API resource name' }),
  service: t.String({ example: 'sage-hr', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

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

export const GetApplicantResponseSchema = t.Object({
  data: ApplicantSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'Applicants', description: 'Unified API resource name' }),
  service: t.String({ example: 'lever', description: 'Apideck ID of service provider' }),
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

export const GetApplicantsResponseSchema = t.Object({
  data: t.Array(ApplicantSchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  operation: t.String({ example: 'all', description: 'Operation performed' }),
  resource: t.String({ example: 'Applicants', description: 'Unified API resource name' }),
  service: t.String({ example: 'lever', description: 'Apideck ID of service provider' }),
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

export const PublishedAtSchema = t.Date({
  example: '2020-09-30T07:43:32.000Z',
  title: 'Published at (timestamp)',
  readOnly: true,
})

export const JobStatusSchema = t.UnionEnum(
  ['draft', 'internal', 'published', 'completed', 'on-hold', 'private'],
  { example: 'completed', description: 'The status of the job.', default: undefined },
)

export const JobSchema = t.Object(
  {
    addresses: t.Optional(t.Array(AddressSchema)),
    available_to_employees: t.Optional(
      t.Boolean({
        example: false,
        title: 'Available to employees',
        description: 'Specifies whether an employee of the organization can apply for the job.',
      }),
    ),
    blocks: t.Optional(
      t.Array(t.Object({ content: t.Optional(t.String()), title: t.Optional(t.String()) }), {
        example: [{ content: 'string', title: 'string' }],
      }),
    ),
    branch: t.Optional(
      t.Object(
        {
          id: t.Optional(IdSchema),
          name: t.Optional(t.String({ example: 'HQ NY', description: 'Name of the branch.' })),
        },
        {
          example: { id: '123', name: 'HQ NY' },
          title: 'Branch',
          description: 'Details of the branch for which the job is created.',
        },
      ),
    ),
    closing: t.Optional(
      t.Union([
        t.String({ example: 'The closing section of the job description', title: 'Closing' }),
        t.Null(),
      ]),
    ),
    closing_date: t.Optional(t.Union([t.Date({ example: '2020-10-30' }), t.Null()])),
    closing_html: t.Optional(
      t.Union([
        t.String({
          title: 'Closing',
          description: 'The closing section of the job description in HTML format',
        }),
        t.Null(),
      ]),
    ),
    code: t.Optional(CodeSchema),
    confidential: t.Optional(t.Boolean({ example: false, title: 'Confidential' })),
    created_at: t.Optional(CreatedAtSchema),
    created_by: t.Optional(CreatedBySchema),
    deleted: t.Optional(DeletedSchema),
    department: t.Optional(DepartmentSchema),
    description: t.Optional(DescriptionSchema),
    description_html: t.Optional(
      t.Union([
        t.String({
          title: 'Description (HTML)',
          description: 'The job description in HTML format',
        }),
        t.Null(),
      ]),
    ),
    employment_terms: t.Optional(
      t.Union([
        t.UnionEnum(
          [
            'full-time',
            'part-time',
            'internship',
            'contractor',
            'employee',
            'freelance',
            'temp',
            'seasonal',
            'volunteer',
            'other',
          ],
          { example: 'full-time', default: undefined },
        ),
        t.Null(),
      ]),
    ),
    experience: t.Optional(
      t.String({
        example: 'Director/ Vice President',
        title: 'Experience',
        description: 'Level of experience required for the job role.',
      }),
    ),
    followers: t.Optional(
      t.Union([
        t.Array(t.String({ example: '12345', readOnly: true }), {
          example: ['a0d636c6-43b3-4bde-8c70-85b707d992f4', 'a98lfd96-43b3-4bde-8c70-85b707d992e6'],
        }),
        t.Null(),
      ]),
    ),
    hiring_managers: t.Optional(
      t.Array(
        t.Object({ id: t.ReadonlyOptional(t.String({ example: '12345', readOnly: true })) }),
        { example: ['123456'] },
      ),
    ),
    id: t.Optional(IdSchema),
    job_portal_url: t.Optional(
      t.Union([t.String({ title: 'URL', description: 'URL of the job portal' }), t.Null()]),
    ),
    language: t.Optional(LanguageSchema),
    owner_id: t.Optional(OwnerIdSchema),
    published_at: t.Optional(PublishedAtSchema),
    record_url: t.Optional(RecordUrlSchema),
    recruiters: t.Optional(
      t.Union([
        t.Array(t.String({ example: '12345', readOnly: true }), {
          example: ['a0d636c6-43b3-4bde-8c70-85b707d992f4'],
          description:
            'The recruiter is generally someone who is tasked to help the hiring manager find and screen qualified applicant',
        }),
        t.Null(),
      ]),
    ),
    remote: t.Optional(
      t.Union([
        t.Boolean({
          example: true,
          title: 'Remote',
          description: 'Specifies whether the posting is for a remote job.',
        }),
        t.Null(),
      ]),
    ),
    requisition_id: t.Optional(
      t.String({
        example: 'abc123',
        title: 'Requisition ID',
        description:
          "A job's Requisition ID (Req ID) allows your organization to identify and track a job based on alphanumeric naming conventions unique to your company's internal processes.",
      }),
    ),
    salary: t.Optional(
      t.Object({
        currency: t.Optional(CurrencySchema),
        max: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 10000,
            description: 'Maximum salary payable for the job role.',
          }),
        ),
        min: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 8000,
            description: 'Minimum salary payable for the job role.',
          }),
        ),
      }),
    ),
    sequence: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 3,
        description: 'Sequence in relation to other jobs.',
      }),
    ),
    slug: t.Optional(t.Union([t.String({ example: 'ceo' }), t.Null()])),
    status: t.Optional(JobStatusSchema),
    tags: t.Optional(TagsSchema),
    title: t.Optional(TitleSchema),
    updated_at: t.Optional(UpdatedAtSchema),
    updated_by: t.Optional(UpdatedBySchema),
    url: t.Optional(
      t.Union([t.String({ title: 'URL', description: 'URL of the job description' }), t.Null()]),
    ),
    visibility: t.Optional(
      t.UnionEnum(['public', 'internal'], {
        example: 'internal',
        description: 'The visibility of the job',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const GetJobResponseSchema = t.Object({
  data: JobSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'Jobs', description: 'Unified API resource name' }),
  service: t.String({ example: 'lever', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetJobsResponseSchema = t.Object({
  data: t.Array(JobSchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  operation: t.String({ example: 'all', description: 'Operation performed' }),
  resource: t.String({ example: 'Jobs', description: 'Unified API resource name' }),
  service: t.String({ example: 'lever', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const JobsFilterSchema = t.Object(
  { job_id: t.Optional(t.String({ example: '1234', description: 'Id of the job to filter on' })) },
  { additionalProperties: false, example: { job_id: '1234' } },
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

export const OfferSchema = t.Object(
  {
    application_id: t.Optional(t.String({ example: 'abc123', title: 'Application ID' })),
    created_at: t.Optional(CreatedAtSchema),
    created_by: t.Optional(CreatedBySchema),
    id: t.Optional(IdSchema),
    updated_at: t.Optional(UpdatedAtSchema),
    updated_by: t.Optional(UpdatedBySchema),
  },
  { additionalProperties: false },
)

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

export const UpdateJobResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'update', description: 'Operation performed' }),
  resource: t.String({ example: 'Jobs', description: 'Unified API resource name' }),
  service: t.String({ example: 'sage-hr', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const UrlSchema = t.String({
  format: 'uri',
  pattern: '^(https?)://',
  example: 'https://downstreamconnector.com/job?id=123',
  description: 'The url pointing to the job.',
})
