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

export const AnonymizedSchema = Type.Boolean({ ref: 'Anonymized', examples: [true] })

export type Anonymized = Static<typeof AnonymizedSchema>

export const ArchivedSchema = Type.Boolean({ ref: 'Archived', examples: [false] })

export type Archived = Static<typeof ArchivedSchema>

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

export const DeletedSchema = Type.Union([
  Type.Boolean({ ref: 'Deleted', examples: [true] }),
  Type.Null(),
])

export type Deleted = Static<typeof DeletedSchema>

export const DeletedAtSchema = Type.Union([
  Type.String({
    ref: 'DeletedAt',
    format: 'date-time',
    description: 'The time at which the object was deleted.',
    examples: ['2020-09-30T07:43:32.000Z'],
    readOnly: true,
  }),
  Type.Null(),
])

export type DeletedAt = Static<typeof DeletedAtSchema>

export const DeletedBySchema = Type.Union([
  Type.String({
    ref: 'DeletedBy',
    description: 'The user who deleted the object.',
    examples: ['12345'],
    readOnly: true,
  }),
  Type.Null(),
])

export type DeletedBy = Static<typeof DeletedBySchema>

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

export const InitialsSchema = Type.Union([
  Type.String({
    ref: 'Initials',
    description:
      'The initials of the person, usually derived from their first, middle, and last names.',
    examples: ['EM'],
  }),
  Type.Null(),
])

export type Initials = Static<typeof InitialsSchema>

export const LastInteractionAtSchema = Type.String({
  ref: 'LastInteractionAt',
  format: 'date-time',
  examples: ['2020-09-30T07:43:32.000Z'],
  readOnly: true,
})

export type LastInteractionAt = Static<typeof LastInteractionAtSchema>

export const OwnerIdSchema = Type.String({ ref: 'OwnerId', examples: ['54321'] })

export type OwnerId = Static<typeof OwnerIdSchema>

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

export const RecordUrlSchema = Type.Union([
  Type.String({ ref: 'RecordUrl', examples: ['https://app.intercom.io/contacts/12345'] }),
  Type.Null(),
])

export type RecordUrl = Static<typeof RecordUrlSchema>

export const TagsSchema = Type.Array(Type.String(), { ref: 'Tags', examples: [['New']] })

export type Tags = Static<typeof TagsSchema>

export const TitleSchema = Type.Union([
  Type.String({ ref: 'Title', description: 'The job title of the person.', examples: ['CEO'] }),
  Type.Null(),
])

export type Title = Static<typeof TitleSchema>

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

export const ApplicantSchema = Type.Object(
  {
    addresses: Type.Optional(Type.Array(AddressSchema)),
    anonymized: Type.Optional(AnonymizedSchema),
    applications: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          examples: [
            ['a0d636c6-43b3-4bde-8c70-85b707d992f4', 'a98lfd96-43b3-4bde-8c70-85b707d992e6'],
          ],
        }),
        Type.Null(),
      ]),
    ),
    archived: Type.Optional(ArchivedSchema),
    birthday: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: 'The date of birth of the person.',
          examples: ['2000-08-12'],
        }),
        Type.Null(),
      ]),
    ),
    confidential: Type.Optional(Type.Boolean({ examples: [false] })),
    coordinator_id: Type.Optional(Type.String({ examples: ['12345'] })),
    cover_letter: Type.Optional(
      Type.String({
        examples: [
          'I submit this application to express my sincere interest in the API developer position. In the previous role, I was responsible for leadership and ...',
        ],
      }),
    ),
    created_at: Type.Optional(CreatedAtSchema),
    created_by: Type.Optional(CreatedBySchema),
    custom_fields: Type.Optional(Type.Array(CustomFieldSchema)),
    cv_url: Type.Optional(
      Type.String({
        examples: [
          'https://recruitee-main.s3.eu-central-1.amazonaws.com/candidates/36615291/pdf_cv_38swhu4w42k1.pdf?response-content-disposition=inline&response-content-type=application%2Fpdf&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAQYHB7CA5RLR4Y3ON%2F20220514%2Feu-central-1%2Fs3%2Faws4_request&X-Amz-Date=20220514T235654Z&X-Amz-Expires=36000&X-Amz-SignedHeaders=host&X-Amz-Signature=72c0621f5976db75b54de487eb821a8e73480d7f2a6a4a9713ab997944b0561f',
        ],
        readOnly: true,
      }),
    ),
    deleted: Type.Optional(DeletedSchema),
    deleted_at: Type.Optional(DeletedAtSchema),
    deleted_by: Type.Optional(DeletedBySchema),
    emails: Type.Optional(Type.Array(EmailSchema)),
    first_name: Type.Optional(
      Type.Union([
        Type.String({ description: 'The first name of the person.', examples: ['Elon'] }),
        Type.Null(),
      ]),
    ),
    followers: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          examples: [
            ['a0d636c6-43b3-4bde-8c70-85b707d992f4', 'a98lfd96-43b3-4bde-8c70-85b707d992e6'],
          ],
        }),
        Type.Null(),
      ]),
    ),
    headline: Type.Optional(
      Type.String({
        description:
          'Typically a list of previous companies where the contact has worked or schools that the contact has attended',
        examples: ['PepsiCo, Inc, Central Perk'],
      }),
    ),
    id: Type.Optional(IdSchema),
    initials: Type.Optional(InitialsSchema),
    job_url: Type.Optional(
      Type.Union([
        Type.String({
          examples: ['https://democompany.recruitee.com/o/example-talent-pool'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    last_interaction_at: Type.Optional(LastInteractionAtSchema),
    last_name: Type.Optional(
      Type.Union([
        Type.String({ description: 'The last name of the person.', examples: ['Musk'] }),
        Type.Null(),
      ]),
    ),
    middle_name: Type.Optional(
      Type.Union([
        Type.String({ description: 'Middle name of the person.', examples: ['D.'] }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of an applicant.', examples: ['Elon Musk'] }),
    ),
    owner_id: Type.Optional(OwnerIdSchema),
    phone_numbers: Type.Optional(Type.Array(PhoneNumberSchema)),
    photo_url: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The URL of the photo of a person.',
          examples: ['https://unavatar.io/elon-musk'],
        }),
        Type.Null(),
      ]),
    ),
    position_id: Type.Optional(
      Type.String({ description: 'The PositionId the applicant applied for.', examples: ['123'] }),
    ),
    record_url: Type.Optional(RecordUrlSchema),
    recruiter_id: Type.Optional(Type.String({ examples: ['12345'] })),
    rejected_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          examples: ['2020-09-30T07:43:32.000Z'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    social_links: Type.Optional(
      Type.Array(
        Type.Object(
          {
            id: Type.Optional(Type.Union([Type.String({ examples: ['12345'] }), Type.Null()])),
            type: Type.Optional(Type.Union([Type.String({ examples: ['twitter'] }), Type.Null()])),
            url: Type.String({ minLength: 1, examples: ['https://www.twitter.com/apideck-io'] }),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    source_id: Type.Optional(Type.String({ examples: ['12345'], readOnly: true })),
    sourced_by: Type.Optional(
      Type.Union([Type.String({ examples: ['12345'], readOnly: true }), Type.Null()]),
    ),
    sources: Type.Optional(
      Type.Union([Type.Array(Type.String(), { examples: [['Job site']] }), Type.Null()]),
    ),
    stage_id: Type.Optional(Type.String({ examples: ['12345'] })),
    tags: Type.Optional(TagsSchema),
    title: Type.Optional(TitleSchema),
    updated_at: Type.Optional(UpdatedAtSchema),
    updated_by: Type.Optional(UpdatedBySchema),
    websites: Type.Optional(
      Type.Array(
        Type.Object(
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
          { additionalProperties: false },
        ),
      ),
    ),
  },
  { ref: 'Applicant', additionalProperties: false },
)

export type Applicant = Static<typeof ApplicantSchema>

export const ApplicantsFilterSchema = Type.Object(
  {
    job_id: Type.Optional(
      Type.String({ description: 'Id of the job to filter on', examples: ['1234'] }),
    ),
  },
  { ref: 'ApplicantsFilter', additionalProperties: false, examples: [{ job_id: '1234' }] },
)

export type ApplicantsFilter = Static<typeof ApplicantsFilterSchema>

export const AtsActivitySchema = Type.Object(
  {
    created_at: Type.Optional(CreatedAtSchema),
    created_by: Type.Optional(CreatedBySchema),
    id: Type.Optional(IdSchema),
    updated_at: Type.Optional(UpdatedAtSchema),
    updated_by: Type.Optional(UpdatedBySchema),
  },
  { ref: 'AtsActivity', additionalProperties: false },
)

export type AtsActivity = Static<typeof AtsActivitySchema>

export const AtsEventTypeSchema = Type.Union(
  [
    Type.Literal('ats.job.created'),
    Type.Literal('ats.job.updated'),
    Type.Literal('ats.job.deleted'),
    Type.Literal('ats.applicant.created'),
    Type.Literal('ats.applicant.updated'),
    Type.Literal('ats.applicant.deleted'),
  ],
  { ref: 'AtsEventType', examples: ['ats.job.created'] },
)

export type AtsEventType = Static<typeof AtsEventTypeSchema>

export const AtsWebhookEventSchema = Type.Intersect(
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
    Type.Object({ event_type: Type.Optional(AtsEventTypeSchema) }),
  ],
  { ref: 'AtsWebhookEvent' },
)

export type AtsWebhookEvent = Static<typeof AtsWebhookEventSchema>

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

export const CodeSchema = Type.String({
  ref: 'Code',
  description: 'The code of the job.',
  examples: ['123-OC'],
})

export type Code = Static<typeof CodeSchema>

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

export const CreateApplicantResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Applicants'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['lever'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'CreateApplicantResponse' },
)

export type CreateApplicantResponse = Static<typeof CreateApplicantResponseSchema>

export const CreateJobResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Jobs'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['sage-hr'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'CreateJobResponse' },
)

export type CreateJobResponse = Static<typeof CreateJobResponseSchema>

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

export const DeleteJobResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['delete'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Jobs'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['sage-hr'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'DeleteJobResponse' },
)

export type DeleteJobResponse = Static<typeof DeleteJobResponseSchema>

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

export const GetApplicantResponseSchema = Type.Object(
  {
    data: ApplicantSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Applicants'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['lever'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetApplicantResponse' },
)

export type GetApplicantResponse = Static<typeof GetApplicantResponseSchema>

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

export const GetApplicantsResponseSchema = Type.Object(
  {
    data: Type.Array(ApplicantSchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Applicants'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['lever'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetApplicantsResponse' },
)

export type GetApplicantsResponse = Static<typeof GetApplicantsResponseSchema>

export const LanguageSchema = Type.Union([
  Type.String({
    ref: 'Language',
    description: 'language code according to ISO 639-1. For the United States - EN',
    examples: ['EN'],
  }),
  Type.Null(),
])

export type Language = Static<typeof LanguageSchema>

export const PublishedAtSchema = Type.String({
  ref: 'PublishedAt',
  format: 'date-time',
  examples: ['2020-09-30T07:43:32.000Z'],
  readOnly: true,
})

export type PublishedAt = Static<typeof PublishedAtSchema>

export const JobStatusSchema = Type.Union(
  [
    Type.Literal('draft'),
    Type.Literal('internal'),
    Type.Literal('published'),
    Type.Literal('completed'),
    Type.Literal('on-hold'),
    Type.Literal('private'),
  ],
  { ref: 'JobStatus', description: 'The status of the job.', examples: ['completed'] },
)

export type JobStatus = Static<typeof JobStatusSchema>

export const JobSchema = Type.Object(
  {
    addresses: Type.Optional(Type.Array(AddressSchema)),
    available_to_employees: Type.Optional(
      Type.Boolean({
        description: 'Specifies whether an employee of the organization can apply for the job.',
        examples: [false],
      }),
    ),
    blocks: Type.Optional(
      Type.Array(
        Type.Object({ content: Type.Optional(Type.String()), title: Type.Optional(Type.String()) }),
        { examples: [[{ content: 'string', title: 'string' }]] },
      ),
    ),
    branch: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(IdSchema),
          name: Type.Optional(
            Type.String({ description: 'Name of the branch.', examples: ['HQ NY'] }),
          ),
        },
        {
          description: 'Details of the branch for which the job is created.',
          examples: [{ id: '123', name: 'HQ NY' }],
        },
      ),
    ),
    closing: Type.Optional(
      Type.Union([
        Type.String({ examples: ['The closing section of the job description'] }),
        Type.Null(),
      ]),
    ),
    closing_date: Type.Optional(
      Type.Union([Type.String({ format: 'date', examples: ['2020-10-30'] }), Type.Null()]),
    ),
    closing_html: Type.Optional(
      Type.Union([
        Type.String({ description: 'The closing section of the job description in HTML format' }),
        Type.Null(),
      ]),
    ),
    code: Type.Optional(CodeSchema),
    confidential: Type.Optional(Type.Boolean({ examples: [false] })),
    created_at: Type.Optional(CreatedAtSchema),
    created_by: Type.Optional(CreatedBySchema),
    deleted: Type.Optional(DeletedSchema),
    department: Type.Optional(DepartmentSchema),
    description: Type.Optional(DescriptionSchema),
    description_html: Type.Optional(
      Type.Union([Type.String({ description: 'The job description in HTML format' }), Type.Null()]),
    ),
    employment_terms: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('full-time'),
            Type.Literal('part-time'),
            Type.Literal('internship'),
            Type.Literal('contractor'),
            Type.Literal('employee'),
            Type.Literal('freelance'),
            Type.Literal('temp'),
            Type.Literal('seasonal'),
            Type.Literal('volunteer'),
            Type.Literal('other'),
          ],
          { examples: ['full-time'] },
        ),
        Type.Null(),
      ]),
    ),
    experience: Type.Optional(
      Type.String({
        description: 'Level of experience required for the job role.',
        examples: ['Director/ Vice President'],
      }),
    ),
    followers: Type.Optional(
      Type.Union([
        Type.Array(Type.String({ examples: ['12345'], readOnly: true }), {
          examples: [
            ['a0d636c6-43b3-4bde-8c70-85b707d992f4', 'a98lfd96-43b3-4bde-8c70-85b707d992e6'],
          ],
        }),
        Type.Null(),
      ]),
    ),
    hiring_managers: Type.Optional(
      Type.Array(
        Type.Object({ id: Type.Optional(Type.String({ examples: ['12345'], readOnly: true })) }),
        { examples: [['123456']] },
      ),
    ),
    id: Type.Optional(IdSchema),
    job_portal_url: Type.Optional(
      Type.Union([Type.String({ description: 'URL of the job portal' }), Type.Null()]),
    ),
    language: Type.Optional(LanguageSchema),
    owner_id: Type.Optional(OwnerIdSchema),
    published_at: Type.Optional(PublishedAtSchema),
    record_url: Type.Optional(RecordUrlSchema),
    recruiters: Type.Optional(
      Type.Union([
        Type.Array(Type.String({ examples: ['12345'], readOnly: true }), {
          description:
            'The recruiter is generally someone who is tasked to help the hiring manager find and screen qualified applicant',
          examples: [['a0d636c6-43b3-4bde-8c70-85b707d992f4']],
        }),
        Type.Null(),
      ]),
    ),
    remote: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Specifies whether the posting is for a remote job.',
          examples: [true],
        }),
        Type.Null(),
      ]),
    ),
    requisition_id: Type.Optional(
      Type.String({
        description:
          "A job's Requisition ID (Req ID) allows your organization to identify and track a job based on alphanumeric naming conventions unique to your company's internal processes.",
        examples: ['abc123'],
      }),
    ),
    salary: Type.Optional(
      Type.Object({
        currency: Type.Optional(CurrencySchema),
        max: Type.Optional(
          Type.Integer({
            description: 'Maximum salary payable for the job role.',
            examples: [10000],
          }),
        ),
        min: Type.Optional(
          Type.Integer({
            description: 'Minimum salary payable for the job role.',
            examples: [8000],
          }),
        ),
      }),
    ),
    sequence: Type.Optional(
      Type.Integer({ description: 'Sequence in relation to other jobs.', examples: [3] }),
    ),
    slug: Type.Optional(Type.Union([Type.String({ examples: ['ceo'] }), Type.Null()])),
    status: Type.Optional(JobStatusSchema),
    tags: Type.Optional(TagsSchema),
    title: Type.Optional(TitleSchema),
    updated_at: Type.Optional(UpdatedAtSchema),
    updated_by: Type.Optional(UpdatedBySchema),
    url: Type.Optional(
      Type.Union([Type.String({ description: 'URL of the job description' }), Type.Null()]),
    ),
    visibility: Type.Optional(
      Type.Union([Type.Literal('public'), Type.Literal('internal')], {
        description: 'The visibility of the job',
        examples: ['internal'],
      }),
    ),
  },
  { ref: 'Job', additionalProperties: false },
)

export type Job = Static<typeof JobSchema>

export const GetJobResponseSchema = Type.Object(
  {
    data: JobSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Jobs'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['lever'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetJobResponse' },
)

export type GetJobResponse = Static<typeof GetJobResponseSchema>

export const GetJobsResponseSchema = Type.Object(
  {
    data: Type.Array(JobSchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Jobs'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['lever'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetJobsResponse' },
)

export type GetJobsResponse = Static<typeof GetJobsResponseSchema>

export const JobsFilterSchema = Type.Object(
  {
    job_id: Type.Optional(
      Type.String({ description: 'Id of the job to filter on', examples: ['1234'] }),
    ),
  },
  { ref: 'JobsFilter', additionalProperties: false, examples: [{ job_id: '1234' }] },
)

export type JobsFilter = Static<typeof JobsFilterSchema>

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

export const OfferSchema = Type.Object(
  {
    application_id: Type.Optional(Type.String({ examples: ['abc123'] })),
    created_at: Type.Optional(CreatedAtSchema),
    created_by: Type.Optional(CreatedBySchema),
    id: Type.Optional(IdSchema),
    updated_at: Type.Optional(UpdatedAtSchema),
    updated_by: Type.Optional(UpdatedBySchema),
  },
  { ref: 'Offer', additionalProperties: false },
)

export type Offer = Static<typeof OfferSchema>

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

export const UpdateJobResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Jobs'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['sage-hr'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'UpdateJobResponse' },
)

export type UpdateJobResponse = Static<typeof UpdateJobResponseSchema>

export const UrlSchema = Type.String({
  ref: 'Url',
  format: 'uri',
  pattern: '^(https?)://',
  description: 'The url pointing to the job.',
  examples: ['https://downstreamconnector.com/job?id=123'],
})

export type Url = Static<typeof UrlSchema>

export const ApplicantsFilterParamsSchema = resolver(toStandardSchemaV1(ApplicantsFilterSchema))
export const ApplicationIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ConsumerIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CursorParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.String(), Type.Null()])),
)
export const FieldsParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.String(), Type.Null()])),
)
export const IdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const JobsFilterParamsSchema = resolver(toStandardSchemaV1(JobsFilterSchema))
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

export const ApiKeySecurityScheme = {
  description:
    'To use API you have to sign up and get your own API key. Unify API accounts have sandbox mode and live mode API keys. \nTo change modes just use the appropriate key to get a live or test object. You can find your API keys on the unify settings of your Apideck app.\nYour Apideck application_id can also be found on the same page.\n\nAuthenticate your API requests by including your test or live secret API key in the request header. \n\n- Bearer authorization header: `Authorization: Bearer <your-apideck-api-key>`\n- Application id header: `x-apideck-app-id: <your-apideck-app-id>`\n\nYou should use the public keys on the SDKs and the secret keys to authenticate API requests.\n\n**Do not share or include your secret API keys on client side code.** Your API keys carry significant privileges. Please ensure to keep them 100% secure and be sure to not share your secret API keys in areas that are publicly accessible like GitHub.\n\nLearn how to set the Authorization header inside Postman https://learning.postman.com/docs/postman/sending-api-requests/authorization/#api-key\n\nGo to Unify to grab your API KEY https://app.apideck.com/unify/api-keys\n',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}

export const AtsActivityResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(AtsActivitySchema)) } },
  description: 'Activities',
}
export const BadRequestResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(BadRequestResponseSchema)) },
  },
  description: 'Bad Request',
}
export const CreateApplicantResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CreateApplicantResponseSchema)) },
  },
  description: 'Applicants',
}
export const CreateJobResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CreateJobResponseSchema)) },
  },
  description: 'Jobs',
}
export const DeleteJobResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeleteJobResponseSchema)) },
  },
  description: 'Jobs',
}
export const GetApplicantResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetApplicantResponseSchema)) },
  },
  description: 'Applicants',
}
export const GetApplicantsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetApplicantsResponseSchema)) },
  },
  description: 'Applicants',
}
export const GetJobResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(GetJobResponseSchema)) } },
  description: 'Jobs',
}
export const GetJobsResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(GetJobsResponseSchema)) } },
  description: 'Jobs',
}
export const JobResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(JobSchema)) } },
  description: 'Jobs',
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
export const OfferResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(OfferSchema)) } },
  description: 'Offers',
}
export const PaymentRequiredResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(PaymentRequiredResponseSchema)) },
  },
  description: 'Payment Required',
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
export const UpdateJobResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UpdateJobResponseSchema)) },
  },
  description: 'Jobs',
}
