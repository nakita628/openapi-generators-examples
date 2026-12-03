import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const RowVersionSchema = v.pipe(
  v.pipe(
    v.nullable(v.string()),
    v.description(
      'A binary value used to detect updates to a object and prevent data conflicts. It is incremented each time an update is made to the object.',
    ),
    v.metadata({ examples: ['1-12345'] }),
  ),
  v.metadata({ ref: 'RowVersion' }),
)

export type RowVersion = v.InferOutput<typeof RowVersionSchema>

export const AddressSchema = v.pipe(
  v.partial(
    v.strictObject({
      city: v.pipe(
        v.nullable(v.string()),
        v.description('Name of city.'),
        v.metadata({ examples: ['San Francisco'] }),
      ),
      contact_name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Elon Musk'] })),
      country: v.pipe(
        v.nullable(v.string()),
        v.description('country code according to ISO 3166-1 alpha-2.'),
        v.metadata({ examples: ['US'] }),
      ),
      county: v.pipe(
        v.nullable(v.string()),
        v.description('Address field that holds a sublocality, such as a county'),
        v.metadata({ examples: ['Santa Clara'] }),
      ),
      email: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['elon@musk.com'] })),
      fax: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['122-111-1111'] })),
      id: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['123'] })),
      latitude: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['40.759211'] })),
      line1: v.pipe(
        v.nullable(v.string()),
        v.description('Line 1 of the address e.g. number, street, suite, apt #, etc.'),
        v.metadata({ examples: ['Main street'] }),
      ),
      line2: v.pipe(
        v.nullable(v.string()),
        v.description('Line 2 of the address'),
        v.metadata({ examples: ['apt #'] }),
      ),
      line3: v.pipe(
        v.nullable(v.string()),
        v.description('Line 3 of the address'),
        v.metadata({ examples: ['Suite #'] }),
      ),
      line4: v.pipe(
        v.nullable(v.string()),
        v.description('Line 4 of the address'),
        v.metadata({ examples: ['delivery instructions'] }),
      ),
      longitude: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['-73.984638'] })),
      name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['HQ US'] })),
      phone_number: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['111-111-1111'] })),
      postal_code: v.pipe(
        v.nullable(v.string()),
        v.description('Zip code or equivalent.'),
        v.metadata({ examples: ['94104'] }),
      ),
      row_version: RowVersionSchema,
      salutation: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Mr'] })),
      state: v.pipe(
        v.nullable(v.string()),
        v.description('Name of state'),
        v.metadata({ examples: ['CA'] }),
      ),
      street_number: v.pipe(
        v.nullable(v.string()),
        v.description('Street number'),
        v.metadata({ examples: ['25'] }),
      ),
      string: v.pipe(
        v.nullable(v.string()),
        v.metadata({ examples: ['25 Spring Street, Blackburn, VIC 3130'] }),
      ),
      type: v.pipe(
        v.picklist(['primary', 'secondary', 'home', 'office', 'shipping', 'billing', 'other']),
        v.metadata({ examples: ['primary'] }),
      ),
      website: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['https://elonmusk.com'] })),
    }),
  ),
  v.metadata({ ref: 'Address' }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const AnonymizedSchema = v.pipe(
  v.pipe(v.boolean(), v.metadata({ examples: [true] })),
  v.metadata({ ref: 'Anonymized' }),
)

export type Anonymized = v.InferOutput<typeof AnonymizedSchema>

export const ArchivedSchema = v.pipe(
  v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  v.metadata({ ref: 'Archived' }),
)

export type Archived = v.InferOutput<typeof ArchivedSchema>

export const CreatedAtSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date and time when the object was created.'),
    v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
  ),
  v.metadata({ ref: 'CreatedAt' }),
)

export type CreatedAt = v.InferOutput<typeof CreatedAtSchema>

export const CreatedBySchema = v.pipe(
  v.pipe(
    v.nullable(v.string()),
    v.description('The user who created the object.'),
    v.metadata({ examples: ['12345'], readOnly: true }),
  ),
  v.metadata({ ref: 'CreatedBy' }),
)

export type CreatedBy = v.InferOutput<typeof CreatedBySchema>

export const CustomFieldSchema = v.pipe(
  v.strictObject({
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('More information about the custom field'),
        v.metadata({ examples: ['Employee Level'] }),
      ),
    ),
    id: v.pipe(v.string(), v.metadata({ examples: ['2389328923893298'] })),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('Name of the custom field.'),
        v.metadata({ examples: ['employee_level'] }),
      ),
    ),
    value: v.optional(
      v.union([
        v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Uses Salesforce and Marketo'] })),
        v.pipe(v.nullable(v.number()), v.metadata({ examples: [10] })),
        v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] })),
        v.array(v.string()),
      ]),
    ),
  }),
  v.metadata({ ref: 'CustomField' }),
)

export type CustomField = v.InferOutput<typeof CustomFieldSchema>

export const DeletedSchema = v.pipe(
  v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] })),
  v.metadata({ ref: 'Deleted' }),
)

export type Deleted = v.InferOutput<typeof DeletedSchema>

export const DeletedAtSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('The time at which the object was deleted.'),
    v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
  ),
  v.metadata({ ref: 'DeletedAt' }),
)

export type DeletedAt = v.InferOutput<typeof DeletedAtSchema>

export const DeletedBySchema = v.pipe(
  v.pipe(
    v.nullable(v.string()),
    v.description('The user who deleted the object.'),
    v.metadata({ examples: ['12345'], readOnly: true }),
  ),
  v.metadata({ ref: 'DeletedBy' }),
)

export type DeletedBy = v.InferOutput<typeof DeletedBySchema>

export const EmailSchema = v.pipe(
  v.strictObject({
    email: v.pipe(
      v.pipe(v.string(), v.email(), v.minCodePoints(1)),
      v.metadata({ examples: ['elon@musk.com'] }),
    ),
    id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['123'] }))),
    type: v.optional(
      v.pipe(
        v.picklist(['primary', 'secondary', 'work', 'personal', 'billing', 'other']),
        v.metadata({ examples: ['primary'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'Email' }),
)

export type Email = v.InferOutput<typeof EmailSchema>

export const IdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('A unique identifier for an object.'),
    v.metadata({ examples: ['12345'], readOnly: true }),
  ),
  v.metadata({ ref: 'Id' }),
)

export type Id = v.InferOutput<typeof IdSchema>

export const InitialsSchema = v.pipe(
  v.pipe(
    v.nullable(v.string()),
    v.description(
      'The initials of the person, usually derived from their first, middle, and last names.',
    ),
    v.metadata({ examples: ['EM'] }),
  ),
  v.metadata({ ref: 'Initials' }),
)

export type Initials = v.InferOutput<typeof InitialsSchema>

export const LastInteractionAtSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
  ),
  v.metadata({ ref: 'LastInteractionAt' }),
)

export type LastInteractionAt = v.InferOutput<typeof LastInteractionAtSchema>

export const OwnerIdSchema = v.pipe(
  v.pipe(v.string(), v.metadata({ examples: ['54321'] })),
  v.metadata({ ref: 'OwnerId' }),
)

export type OwnerId = v.InferOutput<typeof OwnerIdSchema>

export const PhoneNumberSchema = v.pipe(
  v.strictObject({
    area_code: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['323'] }))),
    country_code: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['1'] }))),
    extension: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['105'] }))),
    id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
    number: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.metadata({ examples: ['111-111-1111'] }),
    ),
    type: v.optional(
      v.pipe(
        v.picklist([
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
        ]),
        v.metadata({ examples: ['primary'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'PhoneNumber' }),
)

export type PhoneNumber = v.InferOutput<typeof PhoneNumberSchema>

export const RecordUrlSchema = v.pipe(
  v.pipe(
    v.nullable(v.string()),
    v.metadata({ examples: ['https://app.intercom.io/contacts/12345'] }),
  ),
  v.metadata({ ref: 'RecordUrl' }),
)

export type RecordUrl = v.InferOutput<typeof RecordUrlSchema>

export const TagsSchema = v.pipe(
  v.pipe(v.array(v.string()), v.metadata({ examples: [['New']] })),
  v.metadata({ ref: 'Tags' }),
)

export type Tags = v.InferOutput<typeof TagsSchema>

export const TitleSchema = v.pipe(
  v.pipe(
    v.nullable(v.string()),
    v.description('The job title of the person.'),
    v.metadata({ examples: ['CEO'] }),
  ),
  v.metadata({ ref: 'Title' }),
)

export type Title = v.InferOutput<typeof TitleSchema>

export const UpdatedAtSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('The date and time when the object was last updated.'),
    v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
  ),
  v.metadata({ ref: 'UpdatedAt' }),
)

export type UpdatedAt = v.InferOutput<typeof UpdatedAtSchema>

export const UpdatedBySchema = v.pipe(
  v.pipe(
    v.nullable(v.string()),
    v.description('The user who last updated the object.'),
    v.metadata({ examples: ['12345'], readOnly: true }),
  ),
  v.metadata({ ref: 'UpdatedBy' }),
)

export type UpdatedBy = v.InferOutput<typeof UpdatedBySchema>

export const ApplicantSchema = v.pipe(
  v.partial(
    v.strictObject({
      addresses: v.array(AddressSchema),
      anonymized: AnonymizedSchema,
      applications: v.pipe(
        v.nullable(v.array(v.string())),
        v.metadata({
          examples: [
            ['a0d636c6-43b3-4bde-8c70-85b707d992f4', 'a98lfd96-43b3-4bde-8c70-85b707d992e6'],
          ],
        }),
      ),
      archived: ArchivedSchema,
      birthday: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description('The date of birth of the person.'),
        v.metadata({ examples: ['2000-08-12'] }),
      ),
      confidential: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      coordinator_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
      cover_letter: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'I submit this application to express my sincere interest in the API developer position. In the previous role, I was responsible for leadership and ...',
          ],
        }),
      ),
      created_at: CreatedAtSchema,
      created_by: CreatedBySchema,
      custom_fields: v.array(CustomFieldSchema),
      cv_url: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'https://recruitee-main.s3.eu-central-1.amazonaws.com/candidates/36615291/pdf_cv_38swhu4w42k1.pdf?response-content-disposition=inline&response-content-type=application%2Fpdf&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAQYHB7CA5RLR4Y3ON%2F20220514%2Feu-central-1%2Fs3%2Faws4_request&X-Amz-Date=20220514T235654Z&X-Amz-Expires=36000&X-Amz-SignedHeaders=host&X-Amz-Signature=72c0621f5976db75b54de487eb821a8e73480d7f2a6a4a9713ab997944b0561f',
          ],
          readOnly: true,
        }),
      ),
      deleted: DeletedSchema,
      deleted_at: DeletedAtSchema,
      deleted_by: DeletedBySchema,
      emails: v.array(EmailSchema),
      first_name: v.pipe(
        v.nullable(v.string()),
        v.description('The first name of the person.'),
        v.metadata({ examples: ['Elon'] }),
      ),
      followers: v.pipe(
        v.nullable(v.array(v.string())),
        v.metadata({
          examples: [
            ['a0d636c6-43b3-4bde-8c70-85b707d992f4', 'a98lfd96-43b3-4bde-8c70-85b707d992e6'],
          ],
        }),
      ),
      headline: v.pipe(
        v.string(),
        v.description(
          'Typically a list of previous companies where the contact has worked or schools that the contact has attended',
        ),
        v.metadata({ examples: ['PepsiCo, Inc, Central Perk'] }),
      ),
      id: IdSchema,
      initials: InitialsSchema,
      job_url: v.pipe(
        v.nullable(v.string()),
        v.metadata({
          examples: ['https://democompany.recruitee.com/o/example-talent-pool'],
          readOnly: true,
        }),
      ),
      last_interaction_at: LastInteractionAtSchema,
      last_name: v.pipe(
        v.nullable(v.string()),
        v.description('The last name of the person.'),
        v.metadata({ examples: ['Musk'] }),
      ),
      middle_name: v.pipe(
        v.nullable(v.string()),
        v.description('Middle name of the person.'),
        v.metadata({ examples: ['D.'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of an applicant.'),
        v.metadata({ examples: ['Elon Musk'] }),
      ),
      owner_id: OwnerIdSchema,
      phone_numbers: v.array(PhoneNumberSchema),
      photo_url: v.pipe(
        v.nullable(v.string()),
        v.description('The URL of the photo of a person.'),
        v.metadata({ examples: ['https://unavatar.io/elon-musk'] }),
      ),
      position_id: v.pipe(
        v.string(),
        v.description('The PositionId the applicant applied for.'),
        v.metadata({ examples: ['123'] }),
      ),
      record_url: RecordUrlSchema,
      recruiter_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
      rejected_at: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
      ),
      social_links: v.array(
        v.strictObject({
          id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
          type: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['twitter'] }))),
          url: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.metadata({ examples: ['https://www.twitter.com/apideck-io'] }),
          ),
        }),
      ),
      source_id: v.pipe(v.string(), v.metadata({ examples: ['12345'], readOnly: true })),
      sourced_by: v.pipe(
        v.nullable(v.string()),
        v.metadata({ examples: ['12345'], readOnly: true }),
      ),
      sources: v.pipe(v.nullable(v.array(v.string())), v.metadata({ examples: [['Job site']] })),
      stage_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
      tags: TagsSchema,
      title: TitleSchema,
      updated_at: UpdatedAtSchema,
      updated_by: UpdatedBySchema,
      websites: v.array(
        v.strictObject({
          id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
          type: v.optional(
            v.pipe(
              v.picklist(['primary', 'secondary', 'work', 'personal', 'other']),
              v.metadata({ examples: ['primary'] }),
            ),
          ),
          url: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.metadata({ examples: ['http://example.com'] }),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'Applicant' }),
)

export type Applicant = v.InferOutput<typeof ApplicantSchema>

export const ApplicantsFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        job_id: v.pipe(
          v.string(),
          v.description('Id of the job to filter on'),
          v.metadata({ examples: ['1234'] }),
        ),
      }),
    ),
    v.metadata({ examples: [{ job_id: '1234' }] }),
  ),
  v.metadata({ ref: 'ApplicantsFilter' }),
)

export type ApplicantsFilter = v.InferOutput<typeof ApplicantsFilterSchema>

export const AtsActivitySchema = v.pipe(
  v.partial(
    v.strictObject({
      created_at: CreatedAtSchema,
      created_by: CreatedBySchema,
      id: IdSchema,
      updated_at: UpdatedAtSchema,
      updated_by: UpdatedBySchema,
    }),
  ),
  v.metadata({ ref: 'AtsActivity' }),
)

export type AtsActivity = v.InferOutput<typeof AtsActivitySchema>

export const AtsEventTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
      'ats.job.created',
      'ats.job.updated',
      'ats.job.deleted',
      'ats.applicant.created',
      'ats.applicant.updated',
      'ats.applicant.deleted',
    ]),
    v.metadata({ examples: ['ats.job.created'] }),
  ),
  v.metadata({ ref: 'AtsEventType' }),
)

export type AtsEventType = v.InferOutput<typeof AtsEventTypeSchema>

export const AtsWebhookEventSchema = v.pipe(
  v.intersect([
    v.partial(
      v.object({
        entity_id: v.pipe(
          v.string(),
          v.description("The service provider's ID of the entity that triggered this event"),
          v.metadata({ examples: ['123456ASDF'] }),
        ),
        entity_type: v.pipe(
          v.string(),
          v.description('The type entity that triggered this event'),
          v.metadata({ examples: ['Company'] }),
        ),
        entity_url: v.pipe(
          v.string(),
          v.description('The url to retrieve entity detail.'),
          v.metadata({ examples: ['https://unify.apideck.com/crm/contacts/123456'] }),
        ),
        event_id: v.pipe(
          v.string(),
          v.description('Unique reference to this request event'),
          v.metadata({ examples: ['9755c355-56c3-4a2f-a2da-86ff4411fccb'] }),
        ),
        execution_attempt: v.pipe(
          v.number(),
          v.description('The current count this request event has been attempted'),
          v.metadata({ examples: [2] }),
        ),
        occurred_at: v.pipe(
          v.string(),
          v.description('ISO Datetime for when the original event occurred'),
          v.metadata({ examples: ['2021-10-01T03:14:55.419Z'] }),
        ),
        service_id: v.pipe(
          v.string(),
          v.description('Service provider identifier'),
          v.metadata({ examples: ['close'] }),
        ),
      }),
    ),
    v.partial(v.object({ event_type: AtsEventTypeSchema })),
  ]),
  v.metadata({ ref: 'AtsWebhookEvent' }),
)

export type AtsWebhookEvent = v.InferOutput<typeof AtsWebhookEventSchema>

export const BadRequestResponseSchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(
        v.union([
          v.pipe(v.string(), v.metadata({ examples: ['Missing property foobar'] })),
          v.pipe(v.object({}), v.metadata({ examples: [{ missing: [{ foobar: 'required' }] }] })),
        ]),
        v.description(
          'Contains parameter or domain specific information related to the error and why it occurred.',
        ),
      ),
      error: v.pipe(
        v.string(),
        v.description(
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        ),
        v.metadata({ examples: ['Bad Request'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A human-readable message providing more details about the error.'),
        v.metadata({ examples: ['Invalid Params'] }),
      ),
      ref: v.pipe(
        v.string(),
        v.description('Link to documentation of error type'),
        v.metadata({ examples: ['https://developers.apideck.com/errors#requestvalidationerror'] }),
      ),
      status_code: v.pipe(
        v.number(),
        v.description('HTTP status code'),
        v.metadata({ examples: [400] }),
      ),
      type_name: v.pipe(
        v.string(),
        v.description('The type of error returned'),
        v.metadata({ examples: ['RequestValidationError'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'BadRequestResponse' }),
)

export type BadRequestResponse = v.InferOutput<typeof BadRequestResponseSchema>

export const CodeSchema = v.pipe(
  v.pipe(v.string(), v.description('The code of the job.'), v.metadata({ examples: ['123-OC'] })),
  v.metadata({ ref: 'Code' }),
)

export type Code = v.InferOutput<typeof CodeSchema>

export const UnifiedIdSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier of the resource'),
      v.metadata({ examples: ['12345'], readOnly: true }),
    ),
  }),
  v.metadata({ ref: 'UnifiedId' }),
)

export type UnifiedId = v.InferOutput<typeof UnifiedIdSchema>

export const CreateApplicantResponseSchema = v.pipe(
  v.object({
    data: UnifiedIdSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['add'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['Applicants'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['lever'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'CreateApplicantResponse' }),
)

export type CreateApplicantResponse = v.InferOutput<typeof CreateApplicantResponseSchema>

export const CreateJobResponseSchema = v.pipe(
  v.object({
    data: UnifiedIdSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['add'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['Jobs'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['sage-hr'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'CreateJobResponse' }),
)

export type CreateJobResponse = v.InferOutput<typeof CreateJobResponseSchema>

export const CurrencySchema = v.pipe(
  v.pipe(
    v.nullable(
      v.picklist([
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
    ),
    v.description(
      'Indicates the associated currency for an amount of money. Values correspond to [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217).',
    ),
    v.metadata({ examples: ['USD'] }),
  ),
  v.metadata({ ref: 'Currency' }),
)

export type Currency = v.InferOutput<typeof CurrencySchema>

export const DeleteJobResponseSchema = v.pipe(
  v.object({
    data: UnifiedIdSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['delete'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['Jobs'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['sage-hr'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'DeleteJobResponse' }),
)

export type DeleteJobResponse = v.InferOutput<typeof DeleteJobResponseSchema>

export const DepartmentSchema = v.pipe(
  v.partial(
    v.strictObject({
      code: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2'] })),
      created_at: CreatedAtSchema,
      created_by: CreatedBySchema,
      description: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['R&D'] })),
      id: IdSchema,
      name: v.pipe(
        v.nullable(v.string()),
        v.description('Department name'),
        v.metadata({ examples: ['R&D'] }),
      ),
      parent_id: v.pipe(
        v.string(),
        v.description('Parent ID'),
        v.metadata({ examples: ['22345'], readOnly: true }),
      ),
      updated_at: UpdatedAtSchema,
      updated_by: UpdatedBySchema,
    }),
  ),
  v.metadata({ ref: 'Department' }),
)

export type Department = v.InferOutput<typeof DepartmentSchema>

export const DescriptionSchema = v.pipe(
  v.pipe(
    v.nullable(v.string()),
    v.description('A description of the object.'),
    v.metadata({ examples: ['A description'] }),
  ),
  v.metadata({ ref: 'Description' }),
)

export type Description = v.InferOutput<typeof DescriptionSchema>

export const GetApplicantResponseSchema = v.pipe(
  v.object({
    data: ApplicantSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['one'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['Applicants'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['lever'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'GetApplicantResponse' }),
)

export type GetApplicantResponse = v.InferOutput<typeof GetApplicantResponseSchema>

export const LinksSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        current: v.pipe(
          v.string(),
          v.description('Link to navigate to the current page through the API'),
          v.metadata({ examples: ['https://unify.apideck.com/crm/companies'] }),
        ),
        next: v.pipe(
          v.nullable(v.string()),
          v.description('Link to navigate to the previous page through the API'),
          v.metadata({
            examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjM'],
          }),
        ),
        previous: v.pipe(
          v.nullable(v.string()),
          v.description('Link to navigate to the previous page through the API'),
          v.metadata({
            examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjE%3D'],
          }),
        ),
      }),
    ),
    v.description('Links to navigate to previous or next pages through the API'),
  ),
  v.metadata({ ref: 'Links' }),
)

export type Links = v.InferOutput<typeof LinksSchema>

export const MetaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cursors: v.pipe(
          v.partial(
            v.object({
              current: v.pipe(
                v.nullable(v.string()),
                v.description('Cursor to navigate to the current page of results through the API'),
                v.metadata({ examples: ['em9oby1jcm06OnBhZ2U6OjI='] }),
              ),
              next: v.pipe(
                v.nullable(v.string()),
                v.description('Cursor to navigate to the next page of results through the API'),
                v.metadata({ examples: ['em9oby1jcm06OnBhZ2U6OjM='] }),
              ),
              previous: v.pipe(
                v.nullable(v.string()),
                v.description('Cursor to navigate to the previous page of results through the API'),
                v.metadata({ examples: ['em9oby1jcm06OnBhZ2U6OjE='] }),
              ),
            }),
          ),
          v.description('Cursors to navigate to previous or next pages through the API'),
        ),
        items_on_page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of items returned in the data property of the response'),
          v.metadata({ examples: [50] }),
        ),
      }),
    ),
    v.description('Response metadata'),
  ),
  v.metadata({ ref: 'Meta' }),
)

export type Meta = v.InferOutput<typeof MetaSchema>

export const GetApplicantsResponseSchema = v.pipe(
  v.object({
    data: v.array(ApplicantSchema),
    links: v.optional(LinksSchema),
    meta: v.optional(MetaSchema),
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['all'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['Applicants'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['lever'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'GetApplicantsResponse' }),
)

export type GetApplicantsResponse = v.InferOutput<typeof GetApplicantsResponseSchema>

export const LanguageSchema = v.pipe(
  v.pipe(
    v.nullable(v.string()),
    v.description('language code according to ISO 639-1. For the United States - EN'),
    v.metadata({ examples: ['EN'] }),
  ),
  v.metadata({ ref: 'Language' }),
)

export type Language = v.InferOutput<typeof LanguageSchema>

export const PublishedAtSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
  ),
  v.metadata({ ref: 'PublishedAt' }),
)

export type PublishedAt = v.InferOutput<typeof PublishedAtSchema>

export const JobStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['draft', 'internal', 'published', 'completed', 'on-hold', 'private']),
    v.description('The status of the job.'),
    v.metadata({ examples: ['completed'] }),
  ),
  v.metadata({ ref: 'JobStatus' }),
)

export type JobStatus = v.InferOutput<typeof JobStatusSchema>

export const JobSchema = v.pipe(
  v.partial(
    v.strictObject({
      addresses: v.array(AddressSchema),
      available_to_employees: v.pipe(
        v.boolean(),
        v.description('Specifies whether an employee of the organization can apply for the job.'),
        v.metadata({ examples: [false] }),
      ),
      blocks: v.pipe(
        v.array(v.partial(v.object({ content: v.string(), title: v.string() }))),
        v.metadata({ examples: [[{ content: 'string', title: 'string' }]] }),
      ),
      branch: v.pipe(
        v.partial(
          v.object({
            id: IdSchema,
            name: v.pipe(
              v.string(),
              v.description('Name of the branch.'),
              v.metadata({ examples: ['HQ NY'] }),
            ),
          }),
        ),
        v.description('Details of the branch for which the job is created.'),
        v.metadata({ examples: [{ id: '123', name: 'HQ NY' }] }),
      ),
      closing: v.pipe(
        v.nullable(v.string()),
        v.metadata({ examples: ['The closing section of the job description'] }),
      ),
      closing_date: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.metadata({ examples: ['2020-10-30'] }),
      ),
      closing_html: v.pipe(
        v.nullable(v.string()),
        v.description('The closing section of the job description in HTML format'),
      ),
      code: CodeSchema,
      confidential: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      created_at: CreatedAtSchema,
      created_by: CreatedBySchema,
      deleted: DeletedSchema,
      department: DepartmentSchema,
      description: DescriptionSchema,
      description_html: v.pipe(
        v.nullable(v.string()),
        v.description('The job description in HTML format'),
      ),
      employment_terms: v.pipe(
        v.nullable(
          v.picklist([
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
          ]),
        ),
        v.metadata({ examples: ['full-time'] }),
      ),
      experience: v.pipe(
        v.string(),
        v.description('Level of experience required for the job role.'),
        v.metadata({ examples: ['Director/ Vice President'] }),
      ),
      followers: v.pipe(
        v.nullable(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['12345'], readOnly: true }))),
        ),
        v.metadata({
          examples: [
            ['a0d636c6-43b3-4bde-8c70-85b707d992f4', 'a98lfd96-43b3-4bde-8c70-85b707d992e6'],
          ],
        }),
      ),
      hiring_managers: v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.pipe(v.string(), v.metadata({ examples: ['12345'], readOnly: true })),
            }),
          ),
        ),
        v.metadata({ examples: [['123456']] }),
      ),
      id: IdSchema,
      job_portal_url: v.pipe(v.nullable(v.string()), v.description('URL of the job portal')),
      language: LanguageSchema,
      owner_id: OwnerIdSchema,
      published_at: PublishedAtSchema,
      record_url: RecordUrlSchema,
      recruiters: v.pipe(
        v.nullable(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['12345'], readOnly: true }))),
        ),
        v.description(
          'The recruiter is generally someone who is tasked to help the hiring manager find and screen qualified applicant',
        ),
        v.metadata({ examples: [['a0d636c6-43b3-4bde-8c70-85b707d992f4']] }),
      ),
      remote: v.pipe(
        v.nullable(v.boolean()),
        v.description('Specifies whether the posting is for a remote job.'),
        v.metadata({ examples: [true] }),
      ),
      requisition_id: v.pipe(
        v.string(),
        v.description(
          "A job's Requisition ID (Req ID) allows your organization to identify and track a job based on alphanumeric naming conventions unique to your company's internal processes.",
        ),
        v.metadata({ examples: ['abc123'] }),
      ),
      salary: v.partial(
        v.object({
          currency: CurrencySchema,
          max: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum salary payable for the job role.'),
            v.metadata({ examples: [10000] }),
          ),
          min: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Minimum salary payable for the job role.'),
            v.metadata({ examples: [8000] }),
          ),
        }),
      ),
      sequence: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Sequence in relation to other jobs.'),
        v.metadata({ examples: [3] }),
      ),
      slug: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['ceo'] })),
      status: JobStatusSchema,
      tags: TagsSchema,
      title: TitleSchema,
      updated_at: UpdatedAtSchema,
      updated_by: UpdatedBySchema,
      url: v.pipe(v.nullable(v.string()), v.description('URL of the job description')),
      visibility: v.pipe(
        v.picklist(['public', 'internal']),
        v.description('The visibility of the job'),
        v.metadata({ examples: ['internal'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'Job' }),
)

export type Job = v.InferOutput<typeof JobSchema>

export const GetJobResponseSchema = v.pipe(
  v.object({
    data: JobSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['one'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['Jobs'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['lever'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'GetJobResponse' }),
)

export type GetJobResponse = v.InferOutput<typeof GetJobResponseSchema>

export const GetJobsResponseSchema = v.pipe(
  v.object({
    data: v.array(JobSchema),
    links: v.optional(LinksSchema),
    meta: v.optional(MetaSchema),
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['all'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['Jobs'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['lever'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'GetJobsResponse' }),
)

export type GetJobsResponse = v.InferOutput<typeof GetJobsResponseSchema>

export const JobsFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        job_id: v.pipe(
          v.string(),
          v.description('Id of the job to filter on'),
          v.metadata({ examples: ['1234'] }),
        ),
      }),
    ),
    v.metadata({ examples: [{ job_id: '1234' }] }),
  ),
  v.metadata({ ref: 'JobsFilter' }),
)

export type JobsFilter = v.InferOutput<typeof JobsFilterSchema>

export const NotFoundResponseSchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(
        v.union([
          v.pipe(v.string(), v.metadata({ examples: ["Could not find widget with id: '123'"] })),
          v.pipe(
            v.object({}),
            v.metadata({ examples: [{ not_found: { entity: 'widget', id: '123' } }] }),
          ),
        ]),
        v.description(
          'Contains parameter or domain specific information related to the error and why it occurred.',
        ),
      ),
      error: v.pipe(
        v.string(),
        v.description(
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        ),
        v.metadata({ examples: ['Not Found'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A human-readable message providing more details about the error.'),
        v.metadata({ examples: ['Unknown Widget'] }),
      ),
      ref: v.pipe(
        v.string(),
        v.description('Link to documentation of error type'),
        v.metadata({ examples: ['https://developers.apideck.com/errors#entitynotfounderror'] }),
      ),
      status_code: v.pipe(
        v.number(),
        v.description('HTTP status code'),
        v.metadata({ examples: [404] }),
      ),
      type_name: v.pipe(
        v.string(),
        v.description('The type of error returned'),
        v.metadata({ examples: ['EntityNotFoundError'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'NotFoundResponse' }),
)

export type NotFoundResponse = v.InferOutput<typeof NotFoundResponseSchema>

export const NotImplementedResponseSchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                "Failed to retrieve Widget tokenUrl from 'components.securitySchemes.OAuth2.flows'",
              ],
            }),
          ),
          v.object({}),
        ]),
        v.description(
          'Contains parameter or domain specific information related to the error and why it occurred.',
        ),
      ),
      error: v.pipe(
        v.string(),
        v.description(
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        ),
        v.metadata({ examples: ['Not Implemented'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A human-readable message providing more details about the error.'),
        v.metadata({ examples: ['Unmapped Attribute'] }),
      ),
      ref: v.pipe(
        v.string(),
        v.description('Link to documentation of error type'),
        v.metadata({ examples: ['https://developers.apideck.com/errors#mappingerror'] }),
      ),
      status_code: v.pipe(
        v.number(),
        v.description('HTTP status code'),
        v.metadata({ examples: [501] }),
      ),
      type_name: v.pipe(
        v.string(),
        v.description('The type of error returned'),
        v.metadata({ examples: ['MappingError'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'NotImplementedResponse' }),
)

export type NotImplementedResponse = v.InferOutput<typeof NotImplementedResponseSchema>

export const OfferSchema = v.pipe(
  v.partial(
    v.strictObject({
      application_id: v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
      created_at: CreatedAtSchema,
      created_by: CreatedBySchema,
      id: IdSchema,
      updated_at: UpdatedAtSchema,
      updated_by: UpdatedBySchema,
    }),
  ),
  v.metadata({ ref: 'Offer' }),
)

export type Offer = v.InferOutput<typeof OfferSchema>

export const PaymentRequiredResponseSchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(
        v.string(),
        v.description(
          'Contains parameter or domain specific information related to the error and why it occurred.',
        ),
        v.metadata({ examples: ['You have reached your limit of 2000'] }),
      ),
      error: v.pipe(
        v.string(),
        v.description(
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        ),
        v.metadata({ examples: ['Payment Required'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A human-readable message providing more details about the error.'),
        v.metadata({ examples: ['Request Limit Reached'] }),
      ),
      ref: v.pipe(
        v.string(),
        v.description('Link to documentation of error type'),
        v.metadata({ examples: ['https://developers.apideck.com/errors#requestlimiterror'] }),
      ),
      status_code: v.pipe(
        v.number(),
        v.description('HTTP status code'),
        v.metadata({ examples: [402] }),
      ),
      type_name: v.pipe(
        v.string(),
        v.description('The type of error returned'),
        v.metadata({ examples: ['RequestLimitError'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'PaymentRequiredResponse' }),
)

export type PaymentRequiredResponse = v.InferOutput<typeof PaymentRequiredResponseSchema>

export const TooManyRequestsResponseSchema = v.pipe(
  v.partial(
    v.object({
      detail: v.partial(v.object({ context: v.string(), error: v.any() })),
      error: v.pipe(
        v.string(),
        v.description(
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 6585)',
        ),
        v.metadata({ examples: ['Too Many Requests'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A human-readable message providing more details about the error.'),
        v.metadata({ examples: ['Connector Rate Limit Error'] }),
      ),
      ref: v.pipe(
        v.string(),
        v.description('Link to documentation of error type'),
        v.metadata({ examples: ['https://developers.apideck.com/errors#connectorratelimiterror'] }),
      ),
      status_code: v.pipe(
        v.number(),
        v.description('HTTP status code'),
        v.metadata({ examples: [429] }),
      ),
      type_name: v.pipe(
        v.string(),
        v.description('The type of error returned'),
        v.metadata({ examples: ['ConnectorRateLimitError'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'TooManyRequestsResponse' }),
)

export type TooManyRequestsResponse = v.InferOutput<typeof TooManyRequestsResponseSchema>

export const UnauthorizedResponseSchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(
        v.string(),
        v.description(
          'Contains parameter or domain specific information related to the error and why it occurred.',
        ),
        v.metadata({
          examples: ['Failed to generate valid JWT Session. Verify applicationId is correct'],
        }),
      ),
      error: v.pipe(
        v.string(),
        v.description(
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        ),
        v.metadata({ examples: ['Unauthorized'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A human-readable message providing more details about the error.'),
        v.metadata({ examples: ['Unauthorized Request'] }),
      ),
      ref: v.pipe(
        v.string(),
        v.description('Link to documentation of error type'),
        v.metadata({ examples: ['https://developers.apideck.com/errors#unauthorizederror'] }),
      ),
      status_code: v.pipe(
        v.number(),
        v.description('HTTP status code'),
        v.metadata({ examples: [401] }),
      ),
      type_name: v.pipe(
        v.string(),
        v.description('The type of error returned'),
        v.metadata({ examples: ['UnauthorizedError'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'UnauthorizedResponse' }),
)

export type UnauthorizedResponse = v.InferOutput<typeof UnauthorizedResponseSchema>

export const UnexpectedErrorResponseSchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(
        v.union([
          v.pipe(v.string(), v.metadata({ examples: ['Missing Header: x-apideck-consumer-id'] })),
          v.pipe(
            v.object({}),
            v.metadata({ examples: [{ missing: [{ 'x-apideck-consumer-id': 'required' }] }] }),
          ),
        ]),
        v.description(
          'Contains parameter or domain specific information related to the error and why it occurred.',
        ),
      ),
      error: v.pipe(
        v.string(),
        v.description(
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        ),
        v.metadata({ examples: ['Bad Request'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A human-readable message providing more details about the error.'),
        v.metadata({ examples: ['Invalid Params'] }),
      ),
      ref: v.pipe(
        v.string(),
        v.description('Link to documentation of error type'),
        v.metadata({ examples: ['https://developers.apideck.com/errors#unauthorizederror'] }),
      ),
      status_code: v.pipe(
        v.number(),
        v.description('HTTP status code'),
        v.metadata({ examples: [400] }),
      ),
      type_name: v.pipe(
        v.string(),
        v.description('The type of error returned'),
        v.metadata({ examples: ['RequestHeadersValidationError'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'UnexpectedErrorResponse' }),
)

export type UnexpectedErrorResponse = v.InferOutput<typeof UnexpectedErrorResponseSchema>

export const UnprocessableResponseSchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(
        v.string(),
        v.description(
          'Contains parameter or domain specific information related to the error and why it occurred.',
        ),
        v.metadata({
          examples: ['Unprocessable request, please verify your request headers and body.'],
        }),
      ),
      error: v.pipe(
        v.string(),
        v.description(
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        ),
        v.metadata({ examples: ['Unprocessable Entity'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A human-readable message providing more details about the error.'),
        v.metadata({ examples: ['Invalid State'] }),
      ),
      ref: v.pipe(
        v.string(),
        v.description('Link to documentation of error type'),
        v.metadata({ examples: ['https://developers.apideck.com/errors#invalidstateerror'] }),
      ),
      status_code: v.pipe(
        v.number(),
        v.description('HTTP status code'),
        v.metadata({ examples: [422] }),
      ),
      type_name: v.pipe(
        v.string(),
        v.description('The type of error returned'),
        v.metadata({ examples: ['InvalidStateError'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'UnprocessableResponse' }),
)

export type UnprocessableResponse = v.InferOutput<typeof UnprocessableResponseSchema>

export const UpdateJobResponseSchema = v.pipe(
  v.object({
    data: UnifiedIdSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['update'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['Jobs'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['sage-hr'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'UpdateJobResponse' }),
)

export type UpdateJobResponse = v.InferOutput<typeof UpdateJobResponseSchema>

export const UrlSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.url(), v.regex(/^(https?):\/\//)),
    v.description('The url pointing to the job.'),
    v.metadata({ examples: ['https://downstreamconnector.com/job?id=123'] }),
  ),
  v.metadata({ ref: 'Url' }),
)

export type Url = v.InferOutput<typeof UrlSchema>

export const ApplicantsFilterParamsSchema = resolver(ApplicantsFilterSchema)
export const ApplicationIdParamsSchema = resolver(v.string())
export const ConsumerIdParamsSchema = resolver(v.string())
export const CursorParamsSchema = resolver(v.nullable(v.string()))
export const FieldsParamsSchema = resolver(v.nullable(v.string()))
export const IdParamsSchema = resolver(v.string())
export const JobsFilterParamsSchema = resolver(JobsFilterSchema)
export const LimitParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(200),
      ),
      '20',
    ),
    v.metadata({ default: 20 }),
  ),
)
export const RawParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'false',
  ),
)
export const ServiceIdParamsSchema = resolver(v.string())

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
