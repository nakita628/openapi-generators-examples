import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const RowVersionSchema = z
  .string()
  .nullable()
  .meta({
    description:
      'A binary value used to detect updates to a object and prevent data conflicts. It is incremented each time an update is made to the object.',
    examples: ['1-12345'],
  })
  .meta({ ref: 'RowVersion' })

export type RowVersion = z.infer<typeof RowVersionSchema>

export const AddressSchema = z
  .strictObject({
    city: z
      .string()
      .nullable()
      .meta({ description: 'Name of city.', examples: ['San Francisco'] })
      .exactOptional(),
    contact_name: z
      .string()
      .nullable()
      .meta({ examples: ['Elon Musk'] })
      .exactOptional(),
    country: z
      .string()
      .nullable()
      .meta({ description: 'country code according to ISO 3166-1 alpha-2.', examples: ['US'] })
      .exactOptional(),
    county: z
      .string()
      .nullable()
      .meta({
        description: 'Address field that holds a sublocality, such as a county',
        examples: ['Santa Clara'],
      })
      .exactOptional(),
    email: z
      .string()
      .nullable()
      .meta({ examples: ['elon@musk.com'] })
      .exactOptional(),
    fax: z
      .string()
      .nullable()
      .meta({ examples: ['122-111-1111'] })
      .exactOptional(),
    id: z
      .string()
      .nullable()
      .meta({ examples: ['123'] })
      .exactOptional(),
    latitude: z
      .string()
      .nullable()
      .meta({ examples: ['40.759211'] })
      .exactOptional(),
    line1: z
      .string()
      .nullable()
      .meta({
        description: 'Line 1 of the address e.g. number, street, suite, apt #, etc.',
        examples: ['Main street'],
      })
      .exactOptional(),
    line2: z
      .string()
      .nullable()
      .meta({ description: 'Line 2 of the address', examples: ['apt #'] })
      .exactOptional(),
    line3: z
      .string()
      .nullable()
      .meta({ description: 'Line 3 of the address', examples: ['Suite #'] })
      .exactOptional(),
    line4: z
      .string()
      .nullable()
      .meta({ description: 'Line 4 of the address', examples: ['delivery instructions'] })
      .exactOptional(),
    longitude: z
      .string()
      .nullable()
      .meta({ examples: ['-73.984638'] })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ examples: ['HQ US'] })
      .exactOptional(),
    phone_number: z
      .string()
      .nullable()
      .meta({ examples: ['111-111-1111'] })
      .exactOptional(),
    postal_code: z
      .string()
      .nullable()
      .meta({ description: 'Zip code or equivalent.', examples: ['94104'] })
      .exactOptional(),
    row_version: RowVersionSchema.exactOptional(),
    salutation: z
      .string()
      .nullable()
      .meta({ examples: ['Mr'] })
      .exactOptional(),
    state: z
      .string()
      .nullable()
      .meta({ description: 'Name of state', examples: ['CA'] })
      .exactOptional(),
    street_number: z
      .string()
      .nullable()
      .meta({ description: 'Street number', examples: ['25'] })
      .exactOptional(),
    string: z
      .string()
      .nullable()
      .meta({ examples: ['25 Spring Street, Blackburn, VIC 3130'] })
      .exactOptional(),
    type: z
      .enum(['primary', 'secondary', 'home', 'office', 'shipping', 'billing', 'other'])
      .meta({ examples: ['primary'] })
      .exactOptional(),
    website: z
      .string()
      .nullable()
      .meta({ examples: ['https://elonmusk.com'] })
      .exactOptional(),
  })
  .meta({ ref: 'Address' })

export type Address = z.infer<typeof AddressSchema>

export const AnonymizedSchema = z
  .boolean()
  .meta({ examples: [true] })
  .meta({ ref: 'Anonymized' })

export type Anonymized = z.infer<typeof AnonymizedSchema>

export const ArchivedSchema = z
  .boolean()
  .meta({ examples: [false] })
  .meta({ ref: 'Archived' })

export type Archived = z.infer<typeof ArchivedSchema>

export const CreatedAtSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description: 'The date and time when the object was created.',
    examples: ['2020-09-30T07:43:32.000Z'],
    readOnly: true,
  })
  .meta({ ref: 'CreatedAt' })

export type CreatedAt = z.infer<typeof CreatedAtSchema>

export const CreatedBySchema = z
  .string()
  .nullable()
  .meta({ description: 'The user who created the object.', examples: ['12345'], readOnly: true })
  .meta({ ref: 'CreatedBy' })

export type CreatedBy = z.infer<typeof CreatedBySchema>

export const CustomFieldSchema = z
  .strictObject({
    description: z
      .string()
      .meta({
        description: 'More information about the custom field',
        examples: ['Employee Level'],
      })
      .exactOptional(),
    id: z.string().meta({ examples: ['2389328923893298'] }),
    name: z
      .string()
      .meta({ description: 'Name of the custom field.', examples: ['employee_level'] })
      .exactOptional(),
    value: z
      .union([
        z
          .string()
          .nullable()
          .meta({ examples: ['Uses Salesforce and Marketo'] }),
        z
          .number()
          .nullable()
          .meta({ examples: [10] }),
        z
          .boolean()
          .nullable()
          .meta({ examples: [true] }),
        z.array(z.string()),
      ])
      .exactOptional(),
  })
  .meta({ ref: 'CustomField' })

export type CustomField = z.infer<typeof CustomFieldSchema>

export const DeletedSchema = z
  .boolean()
  .nullable()
  .meta({ examples: [true] })
  .meta({ ref: 'Deleted' })

export type Deleted = z.infer<typeof DeletedSchema>

export const DeletedAtSchema = z.iso
  .datetime({ offset: true })
  .nullable()
  .meta({
    description: 'The time at which the object was deleted.',
    examples: ['2020-09-30T07:43:32.000Z'],
    readOnly: true,
  })
  .meta({ ref: 'DeletedAt' })

export type DeletedAt = z.infer<typeof DeletedAtSchema>

export const DeletedBySchema = z
  .string()
  .nullable()
  .meta({ description: 'The user who deleted the object.', examples: ['12345'], readOnly: true })
  .meta({ ref: 'DeletedBy' })

export type DeletedBy = z.infer<typeof DeletedBySchema>

export const EmailSchema = z
  .strictObject({
    email: z
      .email()
      .min(1)
      .meta({ examples: ['elon@musk.com'] }),
    id: z
      .string()
      .meta({ examples: ['123'] })
      .exactOptional(),
    type: z
      .enum(['primary', 'secondary', 'work', 'personal', 'billing', 'other'])
      .meta({ examples: ['primary'] })
      .exactOptional(),
  })
  .meta({ ref: 'Email' })

export type Email = z.infer<typeof EmailSchema>

export const IdSchema = z
  .string()
  .meta({ description: 'A unique identifier for an object.', examples: ['12345'], readOnly: true })
  .meta({ ref: 'Id' })

export type Id = z.infer<typeof IdSchema>

export const InitialsSchema = z
  .string()
  .nullable()
  .meta({
    description:
      'The initials of the person, usually derived from their first, middle, and last names.',
    examples: ['EM'],
  })
  .meta({ ref: 'Initials' })

export type Initials = z.infer<typeof InitialsSchema>

export const LastInteractionAtSchema = z.iso
  .datetime({ offset: true })
  .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
  .meta({ ref: 'LastInteractionAt' })

export type LastInteractionAt = z.infer<typeof LastInteractionAtSchema>

export const OwnerIdSchema = z
  .string()
  .meta({ examples: ['54321'] })
  .meta({ ref: 'OwnerId' })

export type OwnerId = z.infer<typeof OwnerIdSchema>

export const PhoneNumberSchema = z
  .strictObject({
    area_code: z
      .string()
      .nullable()
      .meta({ examples: ['323'] })
      .exactOptional(),
    country_code: z
      .string()
      .nullable()
      .meta({ examples: ['1'] })
      .exactOptional(),
    extension: z
      .string()
      .nullable()
      .meta({ examples: ['105'] })
      .exactOptional(),
    id: z
      .string()
      .nullable()
      .meta({ examples: ['12345'] })
      .exactOptional(),
    number: z
      .string()
      .min(1)
      .meta({ examples: ['111-111-1111'] }),
    type: z
      .enum([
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
      ])
      .meta({ examples: ['primary'] })
      .exactOptional(),
  })
  .meta({ ref: 'PhoneNumber' })

export type PhoneNumber = z.infer<typeof PhoneNumberSchema>

export const RecordUrlSchema = z
  .string()
  .nullable()
  .meta({ examples: ['https://app.intercom.io/contacts/12345'] })
  .meta({ ref: 'RecordUrl' })

export type RecordUrl = z.infer<typeof RecordUrlSchema>

export const TagsSchema = z
  .array(z.string())
  .meta({ examples: [['New']] })
  .meta({ ref: 'Tags' })

export type Tags = z.infer<typeof TagsSchema>

export const TitleSchema = z
  .string()
  .nullable()
  .meta({ description: 'The job title of the person.', examples: ['CEO'] })
  .meta({ ref: 'Title' })

export type Title = z.infer<typeof TitleSchema>

export const UpdatedAtSchema = z.iso
  .datetime({ offset: true })
  .nullable()
  .meta({
    description: 'The date and time when the object was last updated.',
    examples: ['2020-09-30T07:43:32.000Z'],
    readOnly: true,
  })
  .meta({ ref: 'UpdatedAt' })

export type UpdatedAt = z.infer<typeof UpdatedAtSchema>

export const UpdatedBySchema = z
  .string()
  .nullable()
  .meta({
    description: 'The user who last updated the object.',
    examples: ['12345'],
    readOnly: true,
  })
  .meta({ ref: 'UpdatedBy' })

export type UpdatedBy = z.infer<typeof UpdatedBySchema>

export const ApplicantSchema = z
  .strictObject({
    addresses: z.array(AddressSchema).exactOptional(),
    anonymized: AnonymizedSchema.exactOptional(),
    applications: z
      .array(z.string())
      .nullable()
      .meta({
        examples: [
          ['a0d636c6-43b3-4bde-8c70-85b707d992f4', 'a98lfd96-43b3-4bde-8c70-85b707d992e6'],
        ],
      })
      .exactOptional(),
    archived: ArchivedSchema.exactOptional(),
    birthday: z.iso
      .date()
      .nullable()
      .meta({ description: 'The date of birth of the person.', examples: ['2000-08-12'] })
      .exactOptional(),
    confidential: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    coordinator_id: z
      .string()
      .meta({ examples: ['12345'] })
      .exactOptional(),
    cover_letter: z
      .string()
      .meta({
        examples: [
          'I submit this application to express my sincere interest in the API developer position. In the previous role, I was responsible for leadership and ...',
        ],
      })
      .exactOptional(),
    created_at: CreatedAtSchema.exactOptional(),
    created_by: CreatedBySchema.exactOptional(),
    custom_fields: z.array(CustomFieldSchema).exactOptional(),
    cv_url: z
      .string()
      .meta({
        examples: [
          'https://recruitee-main.s3.eu-central-1.amazonaws.com/candidates/36615291/pdf_cv_38swhu4w42k1.pdf?response-content-disposition=inline&response-content-type=application%2Fpdf&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAQYHB7CA5RLR4Y3ON%2F20220514%2Feu-central-1%2Fs3%2Faws4_request&X-Amz-Date=20220514T235654Z&X-Amz-Expires=36000&X-Amz-SignedHeaders=host&X-Amz-Signature=72c0621f5976db75b54de487eb821a8e73480d7f2a6a4a9713ab997944b0561f',
        ],
        readOnly: true,
      })
      .exactOptional(),
    deleted: DeletedSchema.exactOptional(),
    deleted_at: DeletedAtSchema.exactOptional(),
    deleted_by: DeletedBySchema.exactOptional(),
    emails: z.array(EmailSchema).exactOptional(),
    first_name: z
      .string()
      .nullable()
      .meta({ description: 'The first name of the person.', examples: ['Elon'] })
      .exactOptional(),
    followers: z
      .array(z.string())
      .nullable()
      .meta({
        examples: [
          ['a0d636c6-43b3-4bde-8c70-85b707d992f4', 'a98lfd96-43b3-4bde-8c70-85b707d992e6'],
        ],
      })
      .exactOptional(),
    headline: z
      .string()
      .meta({
        description:
          'Typically a list of previous companies where the contact has worked or schools that the contact has attended',
        examples: ['PepsiCo, Inc, Central Perk'],
      })
      .exactOptional(),
    id: IdSchema.exactOptional(),
    initials: InitialsSchema.exactOptional(),
    job_url: z
      .string()
      .nullable()
      .meta({
        examples: ['https://democompany.recruitee.com/o/example-talent-pool'],
        readOnly: true,
      })
      .exactOptional(),
    last_interaction_at: LastInteractionAtSchema.exactOptional(),
    last_name: z
      .string()
      .nullable()
      .meta({ description: 'The last name of the person.', examples: ['Musk'] })
      .exactOptional(),
    middle_name: z
      .string()
      .nullable()
      .meta({ description: 'Middle name of the person.', examples: ['D.'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of an applicant.', examples: ['Elon Musk'] })
      .exactOptional(),
    owner_id: OwnerIdSchema.exactOptional(),
    phone_numbers: z.array(PhoneNumberSchema).exactOptional(),
    photo_url: z
      .string()
      .nullable()
      .meta({
        description: 'The URL of the photo of a person.',
        examples: ['https://unavatar.io/elon-musk'],
      })
      .exactOptional(),
    position_id: z
      .string()
      .meta({ description: 'The PositionId the applicant applied for.', examples: ['123'] })
      .exactOptional(),
    record_url: RecordUrlSchema.exactOptional(),
    recruiter_id: z
      .string()
      .meta({ examples: ['12345'] })
      .exactOptional(),
    rejected_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
      .exactOptional(),
    social_links: z
      .array(
        z.strictObject({
          id: z
            .string()
            .nullable()
            .meta({ examples: ['12345'] })
            .exactOptional(),
          type: z
            .string()
            .nullable()
            .meta({ examples: ['twitter'] })
            .exactOptional(),
          url: z
            .string()
            .min(1)
            .meta({ examples: ['https://www.twitter.com/apideck-io'] }),
        }),
      )
      .exactOptional(),
    source_id: z
      .string()
      .meta({ examples: ['12345'], readOnly: true })
      .exactOptional(),
    sourced_by: z
      .string()
      .nullable()
      .meta({ examples: ['12345'], readOnly: true })
      .exactOptional(),
    sources: z
      .array(z.string())
      .nullable()
      .meta({ examples: [['Job site']] })
      .exactOptional(),
    stage_id: z
      .string()
      .meta({ examples: ['12345'] })
      .exactOptional(),
    tags: TagsSchema.exactOptional(),
    title: TitleSchema.exactOptional(),
    updated_at: UpdatedAtSchema.exactOptional(),
    updated_by: UpdatedBySchema.exactOptional(),
    websites: z
      .array(
        z.strictObject({
          id: z
            .string()
            .nullable()
            .meta({ examples: ['12345'] })
            .exactOptional(),
          type: z
            .enum(['primary', 'secondary', 'work', 'personal', 'other'])
            .meta({ examples: ['primary'] })
            .exactOptional(),
          url: z
            .string()
            .min(1)
            .meta({ examples: ['http://example.com'] }),
        }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'Applicant' })

export type Applicant = z.infer<typeof ApplicantSchema>

export const ApplicantsFilterSchema = z
  .strictObject({
    job_id: z
      .string()
      .meta({ description: 'Id of the job to filter on', examples: ['1234'] })
      .exactOptional(),
  })
  .meta({ examples: [{ job_id: '1234' }] })
  .meta({ ref: 'ApplicantsFilter' })

export type ApplicantsFilter = z.infer<typeof ApplicantsFilterSchema>

export const AtsActivitySchema = z
  .strictObject({
    created_at: CreatedAtSchema.exactOptional(),
    created_by: CreatedBySchema.exactOptional(),
    id: IdSchema.exactOptional(),
    updated_at: UpdatedAtSchema.exactOptional(),
    updated_by: UpdatedBySchema.exactOptional(),
  })
  .meta({ ref: 'AtsActivity' })

export type AtsActivity = z.infer<typeof AtsActivitySchema>

export const AtsEventTypeSchema = z
  .enum([
    'ats.job.created',
    'ats.job.updated',
    'ats.job.deleted',
    'ats.applicant.created',
    'ats.applicant.updated',
    'ats.applicant.deleted',
  ])
  .meta({ examples: ['ats.job.created'] })
  .meta({ ref: 'AtsEventType' })

export type AtsEventType = z.infer<typeof AtsEventTypeSchema>

export const AtsWebhookEventSchema = z
  .intersection(
    z.object({
      entity_id: z
        .string()
        .meta({
          description: "The service provider's ID of the entity that triggered this event",
          examples: ['123456ASDF'],
        })
        .exactOptional(),
      entity_type: z
        .string()
        .meta({ description: 'The type entity that triggered this event', examples: ['Company'] })
        .exactOptional(),
      entity_url: z
        .string()
        .meta({
          description: 'The url to retrieve entity detail.',
          examples: ['https://unify.apideck.com/crm/contacts/123456'],
        })
        .exactOptional(),
      event_id: z
        .string()
        .meta({
          description: 'Unique reference to this request event',
          examples: ['9755c355-56c3-4a2f-a2da-86ff4411fccb'],
        })
        .exactOptional(),
      execution_attempt: z
        .number()
        .meta({
          description: 'The current count this request event has been attempted',
          examples: [2],
        })
        .exactOptional(),
      occurred_at: z
        .string()
        .meta({
          description: 'ISO Datetime for when the original event occurred',
          examples: ['2021-10-01T03:14:55.419Z'],
        })
        .exactOptional(),
      service_id: z
        .string()
        .meta({ description: 'Service provider identifier', examples: ['close'] })
        .exactOptional(),
    }),
    z.object({ event_type: AtsEventTypeSchema.exactOptional() }),
  )
  .meta({ ref: 'AtsWebhookEvent' })

export type AtsWebhookEvent = z.infer<typeof AtsWebhookEventSchema>

export const BadRequestResponseSchema = z
  .object({
    detail: z
      .union([
        z.string().meta({ examples: ['Missing property foobar'] }),
        z.object({}).meta({ examples: [{ missing: [{ foobar: 'required' }] }] }),
      ])
      .meta({
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
      })
      .exactOptional(),
    error: z
      .string()
      .meta({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Bad Request'],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Invalid Params'],
      })
      .exactOptional(),
    ref: z
      .string()
      .meta({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#requestvalidationerror'],
      })
      .exactOptional(),
    status_code: z
      .number()
      .meta({ description: 'HTTP status code', examples: [400] })
      .exactOptional(),
    type_name: z
      .string()
      .meta({ description: 'The type of error returned', examples: ['RequestValidationError'] })
      .exactOptional(),
  })
  .meta({ ref: 'BadRequestResponse' })

export type BadRequestResponse = z.infer<typeof BadRequestResponseSchema>

export const CodeSchema = z
  .string()
  .meta({ description: 'The code of the job.', examples: ['123-OC'] })
  .meta({ ref: 'Code' })

export type Code = z.infer<typeof CodeSchema>

export const UnifiedIdSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier of the resource',
        examples: ['12345'],
        readOnly: true,
      }),
  })
  .meta({ ref: 'UnifiedId' })

export type UnifiedId = z.infer<typeof UnifiedIdSchema>

export const CreateApplicantResponseSchema = z
  .object({
    data: UnifiedIdSchema,
    operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
    resource: z
      .string()
      .meta({ description: 'Unified API resource name', examples: ['Applicants'] }),
    service: z
      .string()
      .meta({ description: 'Apideck ID of service provider', examples: ['lever'] }),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'CreateApplicantResponse' })

export type CreateApplicantResponse = z.infer<typeof CreateApplicantResponseSchema>

export const CreateJobResponseSchema = z
  .object({
    data: UnifiedIdSchema,
    operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
    resource: z.string().meta({ description: 'Unified API resource name', examples: ['Jobs'] }),
    service: z
      .string()
      .meta({ description: 'Apideck ID of service provider', examples: ['sage-hr'] }),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'CreateJobResponse' })

export type CreateJobResponse = z.infer<typeof CreateJobResponseSchema>

export const CurrencySchema = z
  .enum([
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
  ])
  .nullable()
  .meta({
    description:
      'Indicates the associated currency for an amount of money. Values correspond to [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217).',
    examples: ['USD'],
  })
  .meta({ ref: 'Currency' })

export type Currency = z.infer<typeof CurrencySchema>

export const DeleteJobResponseSchema = z
  .object({
    data: UnifiedIdSchema,
    operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
    resource: z.string().meta({ description: 'Unified API resource name', examples: ['Jobs'] }),
    service: z
      .string()
      .meta({ description: 'Apideck ID of service provider', examples: ['sage-hr'] }),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'DeleteJobResponse' })

export type DeleteJobResponse = z.infer<typeof DeleteJobResponseSchema>

export const DepartmentSchema = z
  .strictObject({
    code: z
      .string()
      .nullable()
      .meta({ examples: ['2'] })
      .exactOptional(),
    created_at: CreatedAtSchema.exactOptional(),
    created_by: CreatedBySchema.exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ examples: ['R&D'] })
      .exactOptional(),
    id: IdSchema.exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'Department name', examples: ['R&D'] })
      .exactOptional(),
    parent_id: z
      .string()
      .meta({ description: 'Parent ID', examples: ['22345'], readOnly: true })
      .exactOptional(),
    updated_at: UpdatedAtSchema.exactOptional(),
    updated_by: UpdatedBySchema.exactOptional(),
  })
  .meta({ ref: 'Department' })

export type Department = z.infer<typeof DepartmentSchema>

export const DescriptionSchema = z
  .string()
  .nullable()
  .meta({ description: 'A description of the object.', examples: ['A description'] })
  .meta({ ref: 'Description' })

export type Description = z.infer<typeof DescriptionSchema>

export const GetApplicantResponseSchema = z
  .object({
    data: ApplicantSchema,
    operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
    resource: z
      .string()
      .meta({ description: 'Unified API resource name', examples: ['Applicants'] }),
    service: z
      .string()
      .meta({ description: 'Apideck ID of service provider', examples: ['lever'] }),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'GetApplicantResponse' })

export type GetApplicantResponse = z.infer<typeof GetApplicantResponseSchema>

export const LinksSchema = z
  .object({
    current: z
      .string()
      .meta({
        description: 'Link to navigate to the current page through the API',
        examples: ['https://unify.apideck.com/crm/companies'],
      })
      .exactOptional(),
    next: z
      .string()
      .nullable()
      .meta({
        description: 'Link to navigate to the previous page through the API',
        examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjM'],
      })
      .exactOptional(),
    previous: z
      .string()
      .nullable()
      .meta({
        description: 'Link to navigate to the previous page through the API',
        examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjE%3D'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Links to navigate to previous or next pages through the API' })
  .meta({ ref: 'Links' })

export type Links = z.infer<typeof LinksSchema>

export const MetaSchema = z
  .object({
    cursors: z
      .object({
        current: z
          .string()
          .nullable()
          .meta({
            description: 'Cursor to navigate to the current page of results through the API',
            examples: ['em9oby1jcm06OnBhZ2U6OjI='],
          })
          .exactOptional(),
        next: z
          .string()
          .nullable()
          .meta({
            description: 'Cursor to navigate to the next page of results through the API',
            examples: ['em9oby1jcm06OnBhZ2U6OjM='],
          })
          .exactOptional(),
        previous: z
          .string()
          .nullable()
          .meta({
            description: 'Cursor to navigate to the previous page of results through the API',
            examples: ['em9oby1jcm06OnBhZ2U6OjE='],
          })
          .exactOptional(),
      })
      .meta({ description: 'Cursors to navigate to previous or next pages through the API' })
      .exactOptional(),
    items_on_page: z
      .int()
      .meta({
        description: 'Number of items returned in the data property of the response',
        examples: [50],
      })
      .exactOptional(),
  })
  .meta({ description: 'Response metadata' })
  .meta({ ref: 'Meta' })

export type Meta = z.infer<typeof MetaSchema>

export const GetApplicantsResponseSchema = z
  .object({
    data: z.array(ApplicantSchema),
    links: LinksSchema.exactOptional(),
    meta: MetaSchema.exactOptional(),
    operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
    resource: z
      .string()
      .meta({ description: 'Unified API resource name', examples: ['Applicants'] }),
    service: z
      .string()
      .meta({ description: 'Apideck ID of service provider', examples: ['lever'] }),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'GetApplicantsResponse' })

export type GetApplicantsResponse = z.infer<typeof GetApplicantsResponseSchema>

export const LanguageSchema = z
  .string()
  .nullable()
  .meta({
    description: 'language code according to ISO 639-1. For the United States - EN',
    examples: ['EN'],
  })
  .meta({ ref: 'Language' })

export type Language = z.infer<typeof LanguageSchema>

export const PublishedAtSchema = z.iso
  .datetime({ offset: true })
  .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
  .meta({ ref: 'PublishedAt' })

export type PublishedAt = z.infer<typeof PublishedAtSchema>

export const JobStatusSchema = z
  .enum(['draft', 'internal', 'published', 'completed', 'on-hold', 'private'])
  .meta({ description: 'The status of the job.', examples: ['completed'] })
  .meta({ ref: 'JobStatus' })

export type JobStatus = z.infer<typeof JobStatusSchema>

export const JobSchema = z
  .strictObject({
    addresses: z.array(AddressSchema).exactOptional(),
    available_to_employees: z
      .boolean()
      .meta({
        description: 'Specifies whether an employee of the organization can apply for the job.',
        examples: [false],
      })
      .exactOptional(),
    blocks: z
      .array(z.object({ content: z.string().exactOptional(), title: z.string().exactOptional() }))
      .meta({ examples: [[{ content: 'string', title: 'string' }]] })
      .exactOptional(),
    branch: z
      .object({
        id: IdSchema.exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of the branch.', examples: ['HQ NY'] })
          .exactOptional(),
      })
      .meta({
        description: 'Details of the branch for which the job is created.',
        examples: [{ id: '123', name: 'HQ NY' }],
      })
      .exactOptional(),
    closing: z
      .string()
      .nullable()
      .meta({ examples: ['The closing section of the job description'] })
      .exactOptional(),
    closing_date: z.iso
      .date()
      .nullable()
      .meta({ examples: ['2020-10-30'] })
      .exactOptional(),
    closing_html: z
      .string()
      .nullable()
      .meta({ description: 'The closing section of the job description in HTML format' })
      .exactOptional(),
    code: CodeSchema.exactOptional(),
    confidential: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    created_at: CreatedAtSchema.exactOptional(),
    created_by: CreatedBySchema.exactOptional(),
    deleted: DeletedSchema.exactOptional(),
    department: DepartmentSchema.exactOptional(),
    description: DescriptionSchema.exactOptional(),
    description_html: z
      .string()
      .nullable()
      .meta({ description: 'The job description in HTML format' })
      .exactOptional(),
    employment_terms: z
      .enum([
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
      ])
      .nullable()
      .meta({ examples: ['full-time'] })
      .exactOptional(),
    experience: z
      .string()
      .meta({
        description: 'Level of experience required for the job role.',
        examples: ['Director/ Vice President'],
      })
      .exactOptional(),
    followers: z
      .array(z.string().meta({ examples: ['12345'], readOnly: true }))
      .nullable()
      .meta({
        examples: [
          ['a0d636c6-43b3-4bde-8c70-85b707d992f4', 'a98lfd96-43b3-4bde-8c70-85b707d992e6'],
        ],
      })
      .exactOptional(),
    hiring_managers: z
      .array(
        z.object({
          id: z
            .string()
            .meta({ examples: ['12345'], readOnly: true })
            .exactOptional(),
        }),
      )
      .meta({ examples: [['123456']] })
      .exactOptional(),
    id: IdSchema.exactOptional(),
    job_portal_url: z
      .string()
      .nullable()
      .meta({ description: 'URL of the job portal' })
      .exactOptional(),
    language: LanguageSchema.exactOptional(),
    owner_id: OwnerIdSchema.exactOptional(),
    published_at: PublishedAtSchema.exactOptional(),
    record_url: RecordUrlSchema.exactOptional(),
    recruiters: z
      .array(z.string().meta({ examples: ['12345'], readOnly: true }))
      .nullable()
      .meta({
        description:
          'The recruiter is generally someone who is tasked to help the hiring manager find and screen qualified applicant',
        examples: [['a0d636c6-43b3-4bde-8c70-85b707d992f4']],
      })
      .exactOptional(),
    remote: z
      .boolean()
      .nullable()
      .meta({ description: 'Specifies whether the posting is for a remote job.', examples: [true] })
      .exactOptional(),
    requisition_id: z
      .string()
      .meta({
        description:
          "A job's Requisition ID (Req ID) allows your organization to identify and track a job based on alphanumeric naming conventions unique to your company's internal processes.",
        examples: ['abc123'],
      })
      .exactOptional(),
    salary: z
      .object({
        currency: CurrencySchema.exactOptional(),
        max: z
          .int()
          .meta({ description: 'Maximum salary payable for the job role.', examples: [10000] })
          .exactOptional(),
        min: z
          .int()
          .meta({ description: 'Minimum salary payable for the job role.', examples: [8000] })
          .exactOptional(),
      })
      .exactOptional(),
    sequence: z
      .int()
      .meta({ description: 'Sequence in relation to other jobs.', examples: [3] })
      .exactOptional(),
    slug: z
      .string()
      .nullable()
      .meta({ examples: ['ceo'] })
      .exactOptional(),
    status: JobStatusSchema.exactOptional(),
    tags: TagsSchema.exactOptional(),
    title: TitleSchema.exactOptional(),
    updated_at: UpdatedAtSchema.exactOptional(),
    updated_by: UpdatedBySchema.exactOptional(),
    url: z.string().nullable().meta({ description: 'URL of the job description' }).exactOptional(),
    visibility: z
      .enum(['public', 'internal'])
      .meta({ description: 'The visibility of the job', examples: ['internal'] })
      .exactOptional(),
  })
  .meta({ ref: 'Job' })

export type Job = z.infer<typeof JobSchema>

export const GetJobResponseSchema = z
  .object({
    data: JobSchema,
    operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
    resource: z.string().meta({ description: 'Unified API resource name', examples: ['Jobs'] }),
    service: z
      .string()
      .meta({ description: 'Apideck ID of service provider', examples: ['lever'] }),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'GetJobResponse' })

export type GetJobResponse = z.infer<typeof GetJobResponseSchema>

export const GetJobsResponseSchema = z
  .object({
    data: z.array(JobSchema),
    links: LinksSchema.exactOptional(),
    meta: MetaSchema.exactOptional(),
    operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
    resource: z.string().meta({ description: 'Unified API resource name', examples: ['Jobs'] }),
    service: z
      .string()
      .meta({ description: 'Apideck ID of service provider', examples: ['lever'] }),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'GetJobsResponse' })

export type GetJobsResponse = z.infer<typeof GetJobsResponseSchema>

export const JobsFilterSchema = z
  .strictObject({
    job_id: z
      .string()
      .meta({ description: 'Id of the job to filter on', examples: ['1234'] })
      .exactOptional(),
  })
  .meta({ examples: [{ job_id: '1234' }] })
  .meta({ ref: 'JobsFilter' })

export type JobsFilter = z.infer<typeof JobsFilterSchema>

export const NotFoundResponseSchema = z
  .object({
    detail: z
      .union([
        z.string().meta({ examples: ["Could not find widget with id: '123'"] }),
        z.object({}).meta({ examples: [{ not_found: { entity: 'widget', id: '123' } }] }),
      ])
      .meta({
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
      })
      .exactOptional(),
    error: z
      .string()
      .meta({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Not Found'],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Unknown Widget'],
      })
      .exactOptional(),
    ref: z
      .string()
      .meta({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#entitynotfounderror'],
      })
      .exactOptional(),
    status_code: z
      .number()
      .meta({ description: 'HTTP status code', examples: [404] })
      .exactOptional(),
    type_name: z
      .string()
      .meta({ description: 'The type of error returned', examples: ['EntityNotFoundError'] })
      .exactOptional(),
  })
  .meta({ ref: 'NotFoundResponse' })

export type NotFoundResponse = z.infer<typeof NotFoundResponseSchema>

export const NotImplementedResponseSchema = z
  .object({
    detail: z
      .union([
        z
          .string()
          .meta({
            examples: [
              "Failed to retrieve Widget tokenUrl from 'components.securitySchemes.OAuth2.flows'",
            ],
          }),
        z.object({}),
      ])
      .meta({
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
      })
      .exactOptional(),
    error: z
      .string()
      .meta({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Not Implemented'],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Unmapped Attribute'],
      })
      .exactOptional(),
    ref: z
      .string()
      .meta({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#mappingerror'],
      })
      .exactOptional(),
    status_code: z
      .number()
      .meta({ description: 'HTTP status code', examples: [501] })
      .exactOptional(),
    type_name: z
      .string()
      .meta({ description: 'The type of error returned', examples: ['MappingError'] })
      .exactOptional(),
  })
  .meta({ ref: 'NotImplementedResponse' })

export type NotImplementedResponse = z.infer<typeof NotImplementedResponseSchema>

export const OfferSchema = z
  .strictObject({
    application_id: z
      .string()
      .meta({ examples: ['abc123'] })
      .exactOptional(),
    created_at: CreatedAtSchema.exactOptional(),
    created_by: CreatedBySchema.exactOptional(),
    id: IdSchema.exactOptional(),
    updated_at: UpdatedAtSchema.exactOptional(),
    updated_by: UpdatedBySchema.exactOptional(),
  })
  .meta({ ref: 'Offer' })

export type Offer = z.infer<typeof OfferSchema>

export const PaymentRequiredResponseSchema = z
  .object({
    detail: z
      .string()
      .meta({
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
        examples: ['You have reached your limit of 2000'],
      })
      .exactOptional(),
    error: z
      .string()
      .meta({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Payment Required'],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Request Limit Reached'],
      })
      .exactOptional(),
    ref: z
      .string()
      .meta({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#requestlimiterror'],
      })
      .exactOptional(),
    status_code: z
      .number()
      .meta({ description: 'HTTP status code', examples: [402] })
      .exactOptional(),
    type_name: z
      .string()
      .meta({ description: 'The type of error returned', examples: ['RequestLimitError'] })
      .exactOptional(),
  })
  .meta({ ref: 'PaymentRequiredResponse' })

export type PaymentRequiredResponse = z.infer<typeof PaymentRequiredResponseSchema>

export const TooManyRequestsResponseSchema = z
  .object({
    detail: z
      .object({ context: z.string().exactOptional(), error: z.any().exactOptional() })
      .exactOptional(),
    error: z
      .string()
      .meta({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 6585)',
        examples: ['Too Many Requests'],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Connector Rate Limit Error'],
      })
      .exactOptional(),
    ref: z
      .string()
      .meta({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#connectorratelimiterror'],
      })
      .exactOptional(),
    status_code: z
      .number()
      .meta({ description: 'HTTP status code', examples: [429] })
      .exactOptional(),
    type_name: z
      .string()
      .meta({ description: 'The type of error returned', examples: ['ConnectorRateLimitError'] })
      .exactOptional(),
  })
  .meta({ ref: 'TooManyRequestsResponse' })

export type TooManyRequestsResponse = z.infer<typeof TooManyRequestsResponseSchema>

export const UnauthorizedResponseSchema = z
  .object({
    detail: z
      .string()
      .meta({
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
        examples: ['Failed to generate valid JWT Session. Verify applicationId is correct'],
      })
      .exactOptional(),
    error: z
      .string()
      .meta({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Unauthorized'],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Unauthorized Request'],
      })
      .exactOptional(),
    ref: z
      .string()
      .meta({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#unauthorizederror'],
      })
      .exactOptional(),
    status_code: z
      .number()
      .meta({ description: 'HTTP status code', examples: [401] })
      .exactOptional(),
    type_name: z
      .string()
      .meta({ description: 'The type of error returned', examples: ['UnauthorizedError'] })
      .exactOptional(),
  })
  .meta({ ref: 'UnauthorizedResponse' })

export type UnauthorizedResponse = z.infer<typeof UnauthorizedResponseSchema>

export const UnexpectedErrorResponseSchema = z
  .object({
    detail: z
      .union([
        z.string().meta({ examples: ['Missing Header: x-apideck-consumer-id'] }),
        z.object({}).meta({ examples: [{ missing: [{ 'x-apideck-consumer-id': 'required' }] }] }),
      ])
      .meta({
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
      })
      .exactOptional(),
    error: z
      .string()
      .meta({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Bad Request'],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Invalid Params'],
      })
      .exactOptional(),
    ref: z
      .string()
      .meta({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#unauthorizederror'],
      })
      .exactOptional(),
    status_code: z
      .number()
      .meta({ description: 'HTTP status code', examples: [400] })
      .exactOptional(),
    type_name: z
      .string()
      .meta({
        description: 'The type of error returned',
        examples: ['RequestHeadersValidationError'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'UnexpectedErrorResponse' })

export type UnexpectedErrorResponse = z.infer<typeof UnexpectedErrorResponseSchema>

export const UnprocessableResponseSchema = z
  .object({
    detail: z
      .string()
      .meta({
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
        examples: ['Unprocessable request, please verify your request headers and body.'],
      })
      .exactOptional(),
    error: z
      .string()
      .meta({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Unprocessable Entity'],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Invalid State'],
      })
      .exactOptional(),
    ref: z
      .string()
      .meta({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#invalidstateerror'],
      })
      .exactOptional(),
    status_code: z
      .number()
      .meta({ description: 'HTTP status code', examples: [422] })
      .exactOptional(),
    type_name: z
      .string()
      .meta({ description: 'The type of error returned', examples: ['InvalidStateError'] })
      .exactOptional(),
  })
  .meta({ ref: 'UnprocessableResponse' })

export type UnprocessableResponse = z.infer<typeof UnprocessableResponseSchema>

export const UpdateJobResponseSchema = z
  .object({
    data: UnifiedIdSchema,
    operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
    resource: z.string().meta({ description: 'Unified API resource name', examples: ['Jobs'] }),
    service: z
      .string()
      .meta({ description: 'Apideck ID of service provider', examples: ['sage-hr'] }),
    status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
  })
  .meta({ ref: 'UpdateJobResponse' })

export type UpdateJobResponse = z.infer<typeof UpdateJobResponseSchema>

export const UrlSchema = z
  .url()
  .regex(/^(https?):\/\//)
  .meta({
    description: 'The url pointing to the job.',
    examples: ['https://downstreamconnector.com/job?id=123'],
  })
  .meta({ ref: 'Url' })

export type Url = z.infer<typeof UrlSchema>

export const ApplicantsFilterParamsSchema = resolver(ApplicantsFilterSchema)
export const ApplicationIdParamsSchema = resolver(z.string())
export const ConsumerIdParamsSchema = resolver(z.string())
export const CursorParamsSchema = resolver(z.string().nullable())
export const FieldsParamsSchema = resolver(z.string().nullable())
export const IdParamsSchema = resolver(z.string())
export const JobsFilterParamsSchema = resolver(JobsFilterSchema)
export const LimitParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(200),
    )
    .default(20),
)
export const RawParamsSchema = resolver(z.stringbool().default(false))
export const ServiceIdParamsSchema = resolver(z.string())

export const ApiKeySecurityScheme = {
  description:
    'To use API you have to sign up and get your own API key. Unify API accounts have sandbox mode and live mode API keys. \nTo change modes just use the appropriate key to get a live or test object. You can find your API keys on the unify settings of your Apideck app.\nYour Apideck application_id can also be found on the same page.\n\nAuthenticate your API requests by including your test or live secret API key in the request header. \n\n- Bearer authorization header: `Authorization: Bearer <your-apideck-api-key>`\n- Application id header: `x-apideck-app-id: <your-apideck-app-id>`\n\nYou should use the public keys on the SDKs and the secret keys to authenticate API requests.\n\n**Do not share or include your secret API keys on client side code.** Your API keys carry significant privileges. Please ensure to keep them 100% secure and be sure to not share your secret API keys in areas that are publicly accessible like GitHub.\n\nLearn how to set the Authorization header inside Postman https://learning.postman.com/docs/postman/sending-api-requests/authorization/#api-key\n\nGo to Unify to grab your API KEY https://app.apideck.com/unify/api-keys\n',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}

export const AtsActivityResponse = {
  content: { 'application/json': { schema: resolver(AtsActivitySchema) } },
  description: 'Activities',
}
export const BadRequestResponseResponse = {
  content: { 'application/json': { schema: resolver(BadRequestResponseSchema) } },
  description: 'Bad Request',
}
export const CreateApplicantResponseResponse = {
  content: { 'application/json': { schema: resolver(CreateApplicantResponseSchema) } },
  description: 'Applicants',
}
export const CreateJobResponseResponse = {
  content: { 'application/json': { schema: resolver(CreateJobResponseSchema) } },
  description: 'Jobs',
}
export const DeleteJobResponseResponse = {
  content: { 'application/json': { schema: resolver(DeleteJobResponseSchema) } },
  description: 'Jobs',
}
export const GetApplicantResponseResponse = {
  content: { 'application/json': { schema: resolver(GetApplicantResponseSchema) } },
  description: 'Applicants',
}
export const GetApplicantsResponseResponse = {
  content: { 'application/json': { schema: resolver(GetApplicantsResponseSchema) } },
  description: 'Applicants',
}
export const GetJobResponseResponse = {
  content: { 'application/json': { schema: resolver(GetJobResponseSchema) } },
  description: 'Jobs',
}
export const GetJobsResponseResponse = {
  content: { 'application/json': { schema: resolver(GetJobsResponseSchema) } },
  description: 'Jobs',
}
export const JobResponse = {
  content: { 'application/json': { schema: resolver(JobSchema) } },
  description: 'Jobs',
}
export const NotFoundResponseResponse = {
  content: { 'application/json': { schema: resolver(NotFoundResponseSchema) } },
  description: 'The specified resource was not found',
}
export const NotImplementedResponseResponse = {
  content: { 'application/json': { schema: resolver(NotImplementedResponseSchema) } },
  description: 'Not Implemented',
}
export const OfferResponse = {
  content: { 'application/json': { schema: resolver(OfferSchema) } },
  description: 'Offers',
}
export const PaymentRequiredResponseResponse = {
  content: { 'application/json': { schema: resolver(PaymentRequiredResponseSchema) } },
  description: 'Payment Required',
}
export const TooManyRequestsResponseResponse = {
  content: { 'application/json': { schema: resolver(TooManyRequestsResponseSchema) } },
  description: 'Too Many Requests',
}
export const UnauthorizedResponseResponse = {
  content: { 'application/json': { schema: resolver(UnauthorizedResponseSchema) } },
  description: 'Unauthorized',
}
export const UnexpectedErrorResponseResponse = {
  content: { 'application/json': { schema: resolver(UnexpectedErrorResponseSchema) } },
  description: 'Unexpected error',
}
export const UnprocessableResponseResponse = {
  content: { 'application/json': { schema: resolver(UnprocessableResponseSchema) } },
  description: 'Unprocessable',
}
export const UpdateJobResponseResponse = {
  content: { 'application/json': { schema: resolver(UpdateJobResponseSchema) } },
  description: 'Jobs',
}
