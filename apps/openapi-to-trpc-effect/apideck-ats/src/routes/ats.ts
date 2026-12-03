import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          filter: Schema.optionalKey(JobsFilterSchema),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetApplicantsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAtsApplicants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          addresses: Schema.optionalKey(Schema.Array(AddressSchema)),
          anonymized: Schema.optionalKey(AnonymizedSchema),
          applications: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              jsonSchemaExamples: [
                ['a0d636c6-43b3-4bde-8c70-85b707d992f4', 'a98lfd96-43b3-4bde-8c70-85b707d992e6'],
              ],
            }),
          ),
          archived: Schema.optionalKey(ArchivedSchema),
          birthday: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ).annotate({
              description: 'The date of birth of the person.',
              jsonSchemaExamples: ['2000-08-12'],
            }),
          ),
          confidential: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          coordinator_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          cover_letter: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'I submit this application to express my sincere interest in the API developer position. In the previous role, I was responsible for leadership and ...',
              ],
            }),
          ),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          custom_fields: Schema.optionalKey(Schema.Array(CustomFieldSchema)),
          cv_url: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'https://recruitee-main.s3.eu-central-1.amazonaws.com/candidates/36615291/pdf_cv_38swhu4w42k1.pdf?response-content-disposition=inline&response-content-type=application%2Fpdf&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAQYHB7CA5RLR4Y3ON%2F20220514%2Feu-central-1%2Fs3%2Faws4_request&X-Amz-Date=20220514T235654Z&X-Amz-Expires=36000&X-Amz-SignedHeaders=host&X-Amz-Signature=72c0621f5976db75b54de487eb821a8e73480d7f2a6a4a9713ab997944b0561f',
              ],
              readOnly: true,
            }),
          ),
          deleted: Schema.optionalKey(DeletedSchema),
          deleted_at: Schema.optionalKey(DeletedAtSchema),
          deleted_by: Schema.optionalKey(DeletedBySchema),
          emails: Schema.optionalKey(Schema.Array(EmailSchema)),
          first_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The first name of the person.',
              jsonSchemaExamples: ['Elon'],
            }),
          ),
          followers: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              jsonSchemaExamples: [
                ['a0d636c6-43b3-4bde-8c70-85b707d992f4', 'a98lfd96-43b3-4bde-8c70-85b707d992e6'],
              ],
            }),
          ),
          headline: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Typically a list of previous companies where the contact has worked or schools that the contact has attended',
              jsonSchemaExamples: ['PepsiCo, Inc, Central Perk'],
            }),
          ),
          id: Schema.optionalKey(IdSchema),
          initials: Schema.optionalKey(InitialsSchema),
          job_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['https://democompany.recruitee.com/o/example-talent-pool'],
              readOnly: true,
            }),
          ),
          last_interaction_at: Schema.optionalKey(LastInteractionAtSchema),
          last_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The last name of the person.',
              jsonSchemaExamples: ['Musk'],
            }),
          ),
          middle_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Middle name of the person.',
              jsonSchemaExamples: ['D.'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of an applicant.',
              jsonSchemaExamples: ['Elon Musk'],
            }),
          ),
          owner_id: Schema.optionalKey(OwnerIdSchema),
          phone_numbers: Schema.optionalKey(Schema.Array(PhoneNumberSchema)),
          photo_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The URL of the photo of a person.',
              jsonSchemaExamples: ['https://unavatar.io/elon-musk'],
            }),
          ),
          position_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The PositionId the applicant applied for.',
              jsonSchemaExamples: ['123'],
            }),
          ),
          record_url: Schema.optionalKey(RecordUrlSchema),
          recruiter_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          rejected_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
          social_links: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
                  ),
                  type: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['twitter'] }),
                  ),
                  url: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ).annotate({ jsonSchemaExamples: ['https://www.twitter.com/apideck-io'] }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['id', 'type', 'url'].includes(key)),
                ),
              ),
            ),
          ),
          source_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12345'], readOnly: true }),
          ),
          sourced_by: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['12345'],
              readOnly: true,
            }),
          ),
          sources: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              jsonSchemaExamples: [['Job site']],
            }),
          ),
          stage_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['12345'] })),
          tags: Schema.optionalKey(TagsSchema),
          title: Schema.optionalKey(TitleSchema),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
          websites: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
                  ),
                  type: Schema.optionalKey(
                    Schema.Literals(['primary', 'secondary', 'work', 'personal', 'other']).annotate(
                      { jsonSchemaExamples: ['primary'] },
                    ),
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
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateApplicantResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAtsApplicantsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetApplicantResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAtsJobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetJobsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAtsJobsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetJobResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
