import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddressSchema,
  AnonymizedSchema,
  ArchivedSchema,
  CreateApplicantResponseSchema,
  CreatedAtSchema,
  CreatedBySchema,
  CustomFieldSchema,
  DeletedAtSchema,
  DeletedBySchema,
  DeletedSchema,
  EmailSchema,
  GetApplicantResponseSchema,
  GetApplicantsResponseSchema,
  GetJobResponseSchema,
  GetJobsResponseSchema,
  IdSchema,
  InitialsSchema,
  JobsFilterSchema,
  LastInteractionAtSchema,
  OwnerIdSchema,
  PhoneNumberSchema,
  RecordUrlSchema,
  TagsSchema,
  TitleSchema,
  UpdatedAtSchema,
  UpdatedBySchema,
} from '../components'

const t = initTRPC.create()

export const atsRouter = t.router({
  getAtsApplicants: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'filter?': JobsFilterSchema,
        'fields?': 'string | null',
      }),
    )
    .output(GetApplicantsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAtsApplicants: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'addresses?': type(AddressSchema).array(),
        'anonymized?': AnonymizedSchema,
        'applications?': 'string[] | null',
        'archived?': ArchivedSchema,
        'birthday?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        )
          .or('null')
          .describe('The date of birth of the person.'),
        'confidential?': 'boolean',
        'coordinator_id?': 'string',
        'cover_letter?': 'string',
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'custom_fields?': type(CustomFieldSchema).array(),
        'cv_url?': 'string',
        'deleted?': DeletedSchema,
        'deleted_at?': DeletedAtSchema,
        'deleted_by?': DeletedBySchema,
        'emails?': type(EmailSchema).array(),
        'first_name?': type('string | null').describe('The first name of the person.'),
        'followers?': 'string[] | null',
        'headline?': type('string').describe(
          'Typically a list of previous companies where the contact has worked or schools that the contact has attended',
        ),
        'id?': IdSchema,
        'initials?': InitialsSchema,
        'job_url?': 'string | null',
        'last_interaction_at?': LastInteractionAtSchema,
        'last_name?': type('string | null').describe('The last name of the person.'),
        'middle_name?': type('string | null').describe('Middle name of the person.'),
        'name?': type('string').describe('The name of an applicant.'),
        'owner_id?': OwnerIdSchema,
        'phone_numbers?': type(PhoneNumberSchema).array(),
        'photo_url?': type('string | null').describe('The URL of the photo of a person.'),
        'position_id?': type('string').describe('The PositionId the applicant applied for.'),
        'record_url?': RecordUrlSchema,
        'recruiter_id?': 'string',
        'rejected_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'social_links?': type(
          type({
            'id?': 'string | null',
            'type?': 'string | null',
            url: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            '+': 'reject',
          }),
        ).array(),
        'source_id?': 'string',
        'sourced_by?': 'string | null',
        'sources?': 'string[] | null',
        'stage_id?': 'string',
        'tags?': TagsSchema,
        'title?': TitleSchema,
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
        'websites?': type(
          type({
            'id?': 'string | null',
            'type?': "'primary' | 'secondary' | 'work' | 'personal' | 'other'",
            url: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            '+': 'reject',
          }),
        ).array(),
      }),
    )
    .output(CreateApplicantResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAtsApplicantsId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean', 'fields?': 'string | null' }))
    .output(GetApplicantResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAtsJobs: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'fields?': 'string | null',
      }),
    )
    .output(GetJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAtsJobsId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean', 'fields?': 'string | null' }))
    .output(GetJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
