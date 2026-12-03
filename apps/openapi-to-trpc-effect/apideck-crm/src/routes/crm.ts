import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ActivitiesFilterSchema,
  ActivityAttendeeSchema,
  AddressSchema,
  BankAccountSchema,
  CompaniesFilterSchema,
  CompaniesSortSchema,
  ContactsFilterSchema,
  ContactsSortSchema,
  CreateActivityResponseSchema,
  CreateCompanyResponseSchema,
  CreateContactResponseSchema,
  CreateLeadResponseSchema,
  CreateNoteResponseSchema,
  CreateOpportunityResponseSchema,
  CreatePipelineResponseSchema,
  CreateUserResponseSchema,
  CurrencySchema,
  CustomFieldSchema,
  DeleteActivityResponseSchema,
  DeleteCompanyResponseSchema,
  DeleteContactResponseSchema,
  DeleteLeadResponseSchema,
  DeleteNoteResponseSchema,
  DeleteOpportunityResponseSchema,
  DeletePipelineResponseSchema,
  DeleteUserResponseSchema,
  EmailSchema,
  FirstNameSchema,
  GetActivitiesResponseSchema,
  GetActivityResponseSchema,
  GetCompaniesResponseSchema,
  GetCompanyResponseSchema,
  GetContactResponseSchema,
  GetContactsResponseSchema,
  GetLeadResponseSchema,
  GetLeadsResponseSchema,
  GetNoteResponseSchema,
  GetNotesResponseSchema,
  GetOpportunitiesResponseSchema,
  GetOpportunityResponseSchema,
  GetPipelineResponseSchema,
  GetPipelinesResponseSchema,
  GetUserResponseSchema,
  GetUsersResponseSchema,
  LastNameSchema,
  LeadsFilterSchema,
  LeadsSortSchema,
  OpportunitiesFilterSchema,
  OpportunitiesSortSchema,
  PhoneNumberSchema,
  SocialLinkSchema,
  TagsSchema,
  UpdateActivityResponseSchema,
  UpdateCompanyResponseSchema,
  UpdateContactResponseSchema,
  UpdateLeadResponseSchema,
  UpdateNoteResponseSchema,
  UpdateOpportunityResponseSchema,
  UpdatePipelineResponseSchema,
  UpdateUserResponseSchema,
  WebsiteSchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmActivities: t.procedure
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
          filter: Schema.optionalKey(ActivitiesFilterSchema),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetActivitiesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmActivities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          account_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          activity_date: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['2021-05-01'] }),
          ),
          activity_datetime: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['2021-05-01T12:00:00.000Z'],
            }),
          ),
          all_day_event: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          archived: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          asset_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          attendees: Schema.optionalKey(Schema.Array(ActivityAttendeeSchema)),
          campaign_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          case_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          child: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          company_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          contact_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          contract_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          created_at: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
              readOnly: true,
            }),
          ),
          created_by: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['12345'],
              readOnly: true,
            }),
          ),
          custom_fields: Schema.optionalKey(Schema.Array(CustomFieldSchema)),
          custom_object_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          deleted: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['More info about the meeting'],
            }),
          ),
          done: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the Activity is done or not',
              jsonSchemaExamples: [false],
            }),
          ),
          downstream_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The third-party API ID of original entity',
              jsonSchemaExamples: ['12345'],
              readOnly: true,
            }),
          ),
          duration_minutes: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              jsonSchemaExamples: [30],
              readOnly: true,
            }),
          ),
          duration_seconds: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ).annotate({ jsonSchemaExamples: [1800] }),
          ),
          end_date: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['2021-05-01'] }),
          ),
          end_datetime: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['2021-05-01T12:30:00.000Z'],
            }),
          ),
          event_sub_type: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['debrief'] }),
          ),
          group_event: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          group_event_type: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Proposed'] }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12345'], readOnly: true }),
          ),
          lead_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          location: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Space'] }),
          ),
          location_address: Schema.optionalKey(AddressSchema),
          note: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['An internal note about the meeting'],
            }),
          ),
          opportunity_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          owner_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          private: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          product_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          recurrent: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          reminder_datetime: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['2021-05-01T17:00:00.000Z'],
            }),
          ),
          reminder_set: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [false] }),
          ),
          show_as: Schema.optionalKey(
            Schema.Literals(['free', 'busy']).annotate({ jsonSchemaExamples: ['busy'] }),
          ),
          solution_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          start_datetime: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['2021-05-01T12:00:00.000Z'],
            }),
          ),
          title: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Meeting'] }),
          ),
          type: Schema.Literals([
            'call',
            'meeting',
            'email',
            'note',
            'task',
            'deadline',
            'send-letter',
            'send-quote',
            'other',
          ]).annotate({ jsonSchemaExamples: ['meeting'] }),
          updated_at: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
              readOnly: true,
            }),
          ),
          updated_by: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['12345'],
              readOnly: true,
            }),
          ),
          user_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          video_conference_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['zoom:88120759396'] }),
          ),
          video_conference_url: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['https://us02web.zoom.us/j/88120759396'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateActivityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmActivitiesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetActivityResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmActivitiesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteActivityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmActivitiesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          account_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          activity_date: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['2021-05-01'] }),
          ),
          activity_datetime: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['2021-05-01T12:00:00.000Z'],
            }),
          ),
          all_day_event: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          archived: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          asset_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          attendees: Schema.optionalKey(Schema.Array(ActivityAttendeeSchema)),
          campaign_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          case_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          child: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          company_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          contact_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          contract_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          created_at: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
              readOnly: true,
            }),
          ),
          created_by: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['12345'],
              readOnly: true,
            }),
          ),
          custom_fields: Schema.optionalKey(Schema.Array(CustomFieldSchema)),
          custom_object_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          deleted: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['More info about the meeting'],
            }),
          ),
          done: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the Activity is done or not',
              jsonSchemaExamples: [false],
            }),
          ),
          downstream_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The third-party API ID of original entity',
              jsonSchemaExamples: ['12345'],
              readOnly: true,
            }),
          ),
          duration_minutes: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              jsonSchemaExamples: [30],
              readOnly: true,
            }),
          ),
          duration_seconds: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ).annotate({ jsonSchemaExamples: [1800] }),
          ),
          end_date: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['2021-05-01'] }),
          ),
          end_datetime: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['2021-05-01T12:30:00.000Z'],
            }),
          ),
          event_sub_type: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['debrief'] }),
          ),
          group_event: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          group_event_type: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Proposed'] }),
          ),
          lead_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          location: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Space'] }),
          ),
          location_address: Schema.optionalKey(AddressSchema),
          note: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['An internal note about the meeting'],
            }),
          ),
          opportunity_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          owner_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          private: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          product_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          recurrent: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          reminder_datetime: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['2021-05-01T17:00:00.000Z'],
            }),
          ),
          reminder_set: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [false] }),
          ),
          show_as: Schema.optionalKey(
            Schema.Literals(['free', 'busy']).annotate({ jsonSchemaExamples: ['busy'] }),
          ),
          solution_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          start_datetime: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['2021-05-01T12:00:00.000Z'],
            }),
          ),
          title: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Meeting'] }),
          ),
          type: Schema.Literals([
            'call',
            'meeting',
            'email',
            'note',
            'task',
            'deadline',
            'send-letter',
            'send-quote',
            'other',
          ]).annotate({ jsonSchemaExamples: ['meeting'] }),
          updated_at: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
              readOnly: true,
            }),
          ),
          updated_by: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['12345'],
              readOnly: true,
            }),
          ),
          user_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          video_conference_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['zoom:88120759396'] }),
          ),
          video_conference_url: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['https://us02web.zoom.us/j/88120759396'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateActivityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmCompanies: t.procedure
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
          filter: Schema.optionalKey(CompaniesFilterSchema),
          sort: Schema.optionalKey(CompaniesSortSchema),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCompaniesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmCompanies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          abn_branch: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'An ABN Branch (also known as a GST Branch) is used if part of your business needs to account for GST separately from its parent entity.',
              jsonSchemaExamples: ['123'],
            }),
          ),
          abn_or_tfn: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'An ABN is necessary for operating a business, while a TFN (Tax File Number) is required for any person working in Australia.',
              jsonSchemaExamples: ['46 115 614 695'],
            }),
          ),
          acn: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The Australian Company Number (ACN) is a nine digit number with the last digit being a check digit calculated using a modified modulus 10 calculation. ASIC has adopted a convention of always printing and displaying the ACN in the format XXX XXX XXX; three blocks of three characters, each block separated by a blank.',
              jsonSchemaExamples: ['XXX XXX XXX'],
            }),
          ),
          addresses: Schema.optionalKey(Schema.Array(AddressSchema)),
          annual_revenue: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Annual revenue',
              jsonSchemaExamples: ['+$35m'],
            }),
          ),
          bank_accounts: Schema.optionalKey(Schema.Array(BankAccountSchema)),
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
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
          created_by: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['12345'],
              readOnly: true,
            }),
          ),
          currency: Schema.optionalKey(CurrencySchema),
          custom_fields: Schema.optionalKey(Schema.Array(CustomFieldSchema)),
          deleted: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false], readOnly: true }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: [
                'Space Exploration Technologies Corp. is an American aerospace manufacturer, space transportation services and communications company headquartered in Hawthorne, California.',
              ],
            }),
          ),
          emails: Schema.optionalKey(Schema.Array(EmailSchema)),
          fax: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['+12129876543'] }),
          ),
          first_name: Schema.optionalKey(FirstNameSchema),
          id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12345'], readOnly: true }),
          ),
          image: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['https://www.spacex.com/static/images/share.jpg'],
            }),
          ),
          industry: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Industry',
              jsonSchemaExamples: ['Apparel'],
            }),
          ),
          interaction_count: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              jsonSchemaExamples: [1],
              readOnly: true,
            }),
          ),
          last_activity_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
          last_name: Schema.optionalKey(LastNameSchema),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: ['SpaceX'] }),
          number_of_employees: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Number of employees',
              jsonSchemaExamples: ['500-1000'],
            }),
          ),
          owner_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['12345'] })),
          ownership: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Ownership',
              jsonSchemaExamples: ['Public'],
            }),
          ),
          parent_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Parent ID',
              jsonSchemaExamples: ['22345'],
              readOnly: true,
            }),
          ),
          payee_number: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['78932EN'] }),
          ),
          phone_numbers: Schema.optionalKey(Schema.Array(PhoneNumberSchema)),
          read_only: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [false] }),
          ),
          row_type: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['12345'] })),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Customer Account'] }),
              ),
            }),
          ),
          sales_tax_number: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12456EN'] }),
          ),
          salutation: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: "A formal salutation for the person. For example, 'Mr', 'Mrs'",
              jsonSchemaExamples: ['Mr'],
            }),
          ),
          social_links: Schema.optionalKey(Schema.Array(SocialLinkSchema)),
          status: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Open'] }),
          ),
          tags: Schema.optionalKey(TagsSchema),
          updated_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
          updated_by: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['12345'],
              readOnly: true,
            }),
          ),
          vat_number: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'VAT number',
              jsonSchemaExamples: ['BE0689615164'],
            }),
          ),
          websites: Schema.optionalKey(Schema.Array(WebsiteSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateCompanyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmCompaniesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCompanyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmCompaniesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteCompanyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmCompaniesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          abn_branch: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'An ABN Branch (also known as a GST Branch) is used if part of your business needs to account for GST separately from its parent entity.',
              jsonSchemaExamples: ['123'],
            }),
          ),
          abn_or_tfn: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'An ABN is necessary for operating a business, while a TFN (Tax File Number) is required for any person working in Australia.',
              jsonSchemaExamples: ['46 115 614 695'],
            }),
          ),
          acn: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The Australian Company Number (ACN) is a nine digit number with the last digit being a check digit calculated using a modified modulus 10 calculation. ASIC has adopted a convention of always printing and displaying the ACN in the format XXX XXX XXX; three blocks of three characters, each block separated by a blank.',
              jsonSchemaExamples: ['XXX XXX XXX'],
            }),
          ),
          addresses: Schema.optionalKey(Schema.Array(AddressSchema)),
          annual_revenue: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Annual revenue',
              jsonSchemaExamples: ['+$35m'],
            }),
          ),
          bank_accounts: Schema.optionalKey(Schema.Array(BankAccountSchema)),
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
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
          created_by: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['12345'],
              readOnly: true,
            }),
          ),
          currency: Schema.optionalKey(CurrencySchema),
          custom_fields: Schema.optionalKey(Schema.Array(CustomFieldSchema)),
          deleted: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false], readOnly: true }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: [
                'Space Exploration Technologies Corp. is an American aerospace manufacturer, space transportation services and communications company headquartered in Hawthorne, California.',
              ],
            }),
          ),
          emails: Schema.optionalKey(Schema.Array(EmailSchema)),
          fax: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['+12129876543'] }),
          ),
          first_name: Schema.optionalKey(FirstNameSchema),
          image: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['https://www.spacex.com/static/images/share.jpg'],
            }),
          ),
          industry: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Industry',
              jsonSchemaExamples: ['Apparel'],
            }),
          ),
          interaction_count: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              jsonSchemaExamples: [1],
              readOnly: true,
            }),
          ),
          last_activity_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
          last_name: Schema.optionalKey(LastNameSchema),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: ['SpaceX'] }),
          number_of_employees: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Number of employees',
              jsonSchemaExamples: ['500-1000'],
            }),
          ),
          owner_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['12345'] })),
          ownership: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Ownership',
              jsonSchemaExamples: ['Public'],
            }),
          ),
          parent_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Parent ID',
              jsonSchemaExamples: ['22345'],
              readOnly: true,
            }),
          ),
          payee_number: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['78932EN'] }),
          ),
          phone_numbers: Schema.optionalKey(Schema.Array(PhoneNumberSchema)),
          read_only: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [false] }),
          ),
          row_type: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['12345'] })),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Customer Account'] }),
              ),
            }),
          ),
          sales_tax_number: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12456EN'] }),
          ),
          salutation: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: "A formal salutation for the person. For example, 'Mr', 'Mrs'",
              jsonSchemaExamples: ['Mr'],
            }),
          ),
          social_links: Schema.optionalKey(Schema.Array(SocialLinkSchema)),
          status: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Open'] }),
          ),
          tags: Schema.optionalKey(TagsSchema),
          updated_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
          updated_by: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['12345'],
              readOnly: true,
            }),
          ),
          vat_number: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'VAT number',
              jsonSchemaExamples: ['BE0689615164'],
            }),
          ),
          websites: Schema.optionalKey(Schema.Array(WebsiteSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateCompanyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmContacts: t.procedure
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
          filter: Schema.optionalKey(ContactsFilterSchema),
          sort: Schema.optionalKey(ContactsSortSchema),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetContactsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmContacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          active: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [true] }),
          ),
          addresses: Schema.optionalKey(Schema.Array(AddressSchema)),
          birthday: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['2000-08-12'] }),
          ),
          company_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['23456'] }),
          ),
          company_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['23456'] }),
          ),
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2017-08-12T20:43:21.291Z'], readOnly: true }),
          ),
          current_balance: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [10.5] }),
          ),
          custom_fields: Schema.optionalKey(Schema.Array(CustomFieldSchema)),
          department: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Engineering'] }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Internal champion'] }),
          ),
          email_domain: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['gmail.com'] }),
          ),
          emails: Schema.optionalKey(Schema.Array(EmailSchema)),
          fax: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['+12129876543'] }),
          ),
          first_call_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
          first_email_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
          first_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Elon'] }),
          ),
          gender: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['male', 'female', 'unisex'])).annotate({
              jsonSchemaExamples: ['female'],
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12345'], readOnly: true }),
          ),
          image: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['https://unavatar.io/elon-musk'],
              jsonSchemaDeprecated: true,
            }),
          ),
          language: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'language code according to ISO 639-1. For the United States - EN',
              jsonSchemaExamples: ['EN'],
            }),
          ),
          last_activity_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
          last_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Musk'] }),
          ),
          lead_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['34567'] }),
          ),
          lead_source: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Cold Call'] }),
          ),
          middle_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['D.'] }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: ['Elon Musk'] }),
          owner_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['54321'] }),
          ),
          phone_numbers: Schema.optionalKey(Schema.Array(PhoneNumberSchema)),
          photo_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The URL of the photo of a person.',
              jsonSchemaExamples: ['https://unavatar.io/elon-musk'],
            }),
          ),
          prefix: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Mr.'] }),
          ),
          social_links: Schema.optionalKey(Schema.Array(SocialLinkSchema)),
          status: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['open'] }),
          ),
          suffix: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['PhD'] }),
          ),
          tags: Schema.optionalKey(TagsSchema),
          title: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['CEO'] }),
          ),
          type: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals(['customer', 'supplier', 'employee', 'personal']),
            ).annotate({ jsonSchemaExamples: ['personal'] }),
          ),
          updated_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2017-08-12T20:43:21.291Z'], readOnly: true }),
          ),
          websites: Schema.optionalKey(Schema.Array(WebsiteSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateContactResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmContactsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetContactResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmContactsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteContactResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmContactsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          active: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [true] }),
          ),
          addresses: Schema.optionalKey(Schema.Array(AddressSchema)),
          birthday: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['2000-08-12'] }),
          ),
          company_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['23456'] }),
          ),
          company_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['23456'] }),
          ),
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2017-08-12T20:43:21.291Z'], readOnly: true }),
          ),
          current_balance: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [10.5] }),
          ),
          custom_fields: Schema.optionalKey(Schema.Array(CustomFieldSchema)),
          department: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Engineering'] }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Internal champion'] }),
          ),
          email_domain: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['gmail.com'] }),
          ),
          emails: Schema.optionalKey(Schema.Array(EmailSchema)),
          fax: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['+12129876543'] }),
          ),
          first_call_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
          first_email_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
          first_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Elon'] }),
          ),
          gender: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['male', 'female', 'unisex'])).annotate({
              jsonSchemaExamples: ['female'],
            }),
          ),
          image: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['https://unavatar.io/elon-musk'],
              jsonSchemaDeprecated: true,
            }),
          ),
          language: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'language code according to ISO 639-1. For the United States - EN',
              jsonSchemaExamples: ['EN'],
            }),
          ),
          last_activity_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
          last_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Musk'] }),
          ),
          lead_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['34567'] }),
          ),
          lead_source: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Cold Call'] }),
          ),
          middle_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['D.'] }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: ['Elon Musk'] }),
          owner_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['54321'] }),
          ),
          phone_numbers: Schema.optionalKey(Schema.Array(PhoneNumberSchema)),
          photo_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The URL of the photo of a person.',
              jsonSchemaExamples: ['https://unavatar.io/elon-musk'],
            }),
          ),
          prefix: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Mr.'] }),
          ),
          social_links: Schema.optionalKey(Schema.Array(SocialLinkSchema)),
          status: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['open'] }),
          ),
          suffix: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['PhD'] }),
          ),
          tags: Schema.optionalKey(TagsSchema),
          title: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['CEO'] }),
          ),
          type: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals(['customer', 'supplier', 'employee', 'personal']),
            ).annotate({ jsonSchemaExamples: ['personal'] }),
          ),
          updated_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2017-08-12T20:43:21.291Z'], readOnly: true }),
          ),
          websites: Schema.optionalKey(Schema.Array(WebsiteSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateContactResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLeads: t.procedure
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
          filter: Schema.optionalKey(LeadsFilterSchema),
          sort: Schema.optionalKey(LeadsSortSchema),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetLeadsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmLeads: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          addresses: Schema.optionalKey(Schema.Array(AddressSchema)),
          company_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['2'] }),
          ),
          company_name: Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Spacex'] }),
          contact_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['2'] }),
          ),
          created_at: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
              readOnly: true,
            }),
          ),
          currency: Schema.optionalKey(CurrencySchema),
          custom_fields: Schema.optionalKey(Schema.Array(CustomFieldSchema)),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['A thinker'] }),
          ),
          emails: Schema.optionalKey(Schema.Array(EmailSchema)),
          fax: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['+12129876543'] }),
          ),
          first_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Elon'] }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12345'], readOnly: true }),
          ),
          language: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'language code according to ISO 639-1. For the United States - EN',
              jsonSchemaExamples: ['EN'],
            }),
          ),
          last_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Musk'] }),
          ),
          lead_source: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Cold Call'] }),
          ),
          monetary_amount: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [75000] }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: ['Elon Musk'] }),
          owner_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['54321'] })),
          phone_numbers: Schema.optionalKey(Schema.Array(PhoneNumberSchema)),
          prefix: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Sir'] }),
          ),
          social_links: Schema.optionalKey(Schema.Array(SocialLinkSchema)),
          status: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['New'] }),
          ),
          tags: Schema.optionalKey(TagsSchema),
          title: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['CEO'] }),
          ),
          updated_at: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
              readOnly: true,
            }),
          ),
          websites: Schema.optionalKey(Schema.Array(WebsiteSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateLeadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLeadsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetLeadResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmLeadsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteLeadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmLeadsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          addresses: Schema.optionalKey(Schema.Array(AddressSchema)),
          company_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['2'] }),
          ),
          company_name: Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Spacex'] }),
          contact_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['2'] }),
          ),
          created_at: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
              readOnly: true,
            }),
          ),
          currency: Schema.optionalKey(CurrencySchema),
          custom_fields: Schema.optionalKey(Schema.Array(CustomFieldSchema)),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['A thinker'] }),
          ),
          emails: Schema.optionalKey(Schema.Array(EmailSchema)),
          fax: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['+12129876543'] }),
          ),
          first_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Elon'] }),
          ),
          language: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'language code according to ISO 639-1. For the United States - EN',
              jsonSchemaExamples: ['EN'],
            }),
          ),
          last_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Musk'] }),
          ),
          lead_source: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Cold Call'] }),
          ),
          monetary_amount: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [75000] }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: ['Elon Musk'] }),
          owner_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['54321'] })),
          phone_numbers: Schema.optionalKey(Schema.Array(PhoneNumberSchema)),
          prefix: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Sir'] }),
          ),
          social_links: Schema.optionalKey(Schema.Array(SocialLinkSchema)),
          status: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['New'] }),
          ),
          tags: Schema.optionalKey(TagsSchema),
          title: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['CEO'] }),
          ),
          updated_at: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
              readOnly: true,
            }),
          ),
          websites: Schema.optionalKey(Schema.Array(WebsiteSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateLeadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmNotes: t.procedure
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
    .output(Schema.toStandardSchemaV1(GetNotesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmNotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          active: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [true] }),
          ),
          company_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          contact_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          content: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Office hours are 9AM-6PM'] }),
          ),
          created_at: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
              readOnly: true,
            }),
          ),
          created_by: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['12345'],
              readOnly: true,
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12345'], readOnly: true }),
          ),
          lead_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          opportunity_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          owner_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['12345'] })),
          title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Meeting Notes'] }),
          ),
          updated_at: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
              readOnly: true,
            }),
          ),
          updated_by: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['12345'],
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateNoteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmNotesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetNoteResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmNotesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteNoteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmNotesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          active: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [true] }),
          ),
          company_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          contact_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          content: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Office hours are 9AM-6PM'] }),
          ),
          created_at: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
              readOnly: true,
            }),
          ),
          created_by: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['12345'],
              readOnly: true,
            }),
          ),
          lead_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          opportunity_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
          ),
          owner_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['12345'] })),
          title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Meeting Notes'] }),
          ),
          updated_at: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
              readOnly: true,
            }),
          ),
          updated_by: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['12345'],
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateNoteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmOpportunities: t.procedure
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
          filter: Schema.optionalKey(OpportunitiesFilterSchema),
          sort: Schema.optionalKey(OpportunitiesSortSchema),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetOpportunitiesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmOpportunities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          close_date: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ).annotate({
              description:
                'The actual closing date for the opportunity. If close_date is null, the opportunity is not closed yet.',
              jsonSchemaExamples: ['2020-10-30'],
            }),
          ),
          company_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The unique identifier of the company associated with the opportunity.',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          company_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The name of the company associated with the opportunity.',
              jsonSchemaExamples: ['Copper'],
            }),
          ),
          contact_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The unique identifier of the contact associated with the opportunity.',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          contact_ids: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['12345'] })).annotate({
              description:
                'An array of unique identifiers of all contacts associated with the opportunity.',
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The date and time when the opportunity was created.',
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
              readOnly: true,
            }),
          ),
          created_by: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The unique identifier of the user who created the opportunity.',
              jsonSchemaExamples: ['12345'],
              readOnly: true,
            }),
          ),
          currency: Schema.optionalKey(CurrencySchema),
          custom_fields: Schema.optionalKey(Schema.Array(CustomFieldSchema)),
          date_last_contacted: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description: 'The date and time when the opportunity was last contacted.',
              jsonSchemaExamples: ['2020-09-30T00:00:00.000Z'],
              readOnly: true,
            }),
          ),
          date_lead_created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'The date and time when the lead associated with the opportunity was created.',
              jsonSchemaExamples: ['2020-09-30T00:00:00.000Z'],
              readOnly: true,
            }),
          ),
          date_stage_changed: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description: 'The date and time when the stage of the opportunity was last changed.',
              jsonSchemaExamples: ['2020-09-30T00:00:00.000Z'],
              readOnly: true,
            }),
          ),
          deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether the opportunity has been deleted.',
              jsonSchemaExamples: [false],
              readOnly: true,
            }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'A description of the opportunity.',
              jsonSchemaExamples: [
                'Opportunities are created for People and Companies that are interested in buying your products or services. Create Opportunities for People and Companies to move them through one of your Pipelines.',
              ],
            }),
          ),
          expected_revenue: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'The expected revenue from the opportunity',
              jsonSchemaExamples: [75000],
              readOnly: true,
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A unique identifier for the opportunity.',
              jsonSchemaExamples: ['12345'],
              readOnly: true,
            }),
          ),
          interaction_count: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'The number of interactions with the opportunity.',
              jsonSchemaExamples: [0],
              readOnly: true,
            }),
          ),
          last_activity_at: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The date and time of the last activity associated with the opportunity.',
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
              readOnly: true,
            }),
          ),
          lead_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The unique identifier of the lead associated with the opportunity.',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          lead_source: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The source of the lead associated with the opportunity.',
              jsonSchemaExamples: ['Website'],
            }),
          ),
          loss_reason: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The reason why the opportunity was lost.',
              jsonSchemaExamples: ['No budget'],
            }),
          ),
          loss_reason_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The unique identifier of the reason why the opportunity was lost.',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          monetary_amount: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'The monetary value associated with the opportunity',
              jsonSchemaExamples: [75000],
            }),
          ),
          owner_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The unique identifier of the user who owns the opportunity.',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          pipeline_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The unique identifier of the pipeline associated with the opportunity',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          pipeline_stage_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The unique identifier of the stage in the pipeline associated with the opportunity.',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          primary_contact_id: Schema.NullOr(Schema.String).annotate({
            description:
              'The unique identifier of the primary contact associated with the opportunity.',
            jsonSchemaExamples: ['12345'],
          }),
          priority: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The priority level of the opportunity.',
              jsonSchemaExamples: ['None'],
            }),
          ),
          source_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The unique identifier of the source of the opportunity.',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          stage_last_changed_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description: 'The date and time when the stage of the opportunity was last changed.',
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
            }),
          ),
          status: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The current status of the opportunity.',
              jsonSchemaExamples: ['Open'],
            }),
          ),
          status_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The unique identifier of the current status of the opportunity.',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          tags: Schema.optionalKey(TagsSchema),
          title: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({
            description: 'The title or name of the opportunity.',
            jsonSchemaExamples: ['New Rocket'],
          }),
          type: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The type of the opportunity',
              jsonSchemaExamples: ['Existing Customer - Upgrade'],
            }),
          ),
          updated_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The date and time when the opportunity was last updated.',
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
              readOnly: true,
            }),
          ),
          updated_by: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The unique identifier of the user who last updated the opportunity.',
              jsonSchemaExamples: ['12345'],
              readOnly: true,
            }),
          ),
          win_probability: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'The probability of winning the opportunity, expressed as a percentage.',
              jsonSchemaExamples: [40],
            }),
          ),
          won_reason: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The reason why the opportunity was won.',
              jsonSchemaExamples: ['Best pitch'],
            }),
          ),
          won_reason_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The unique identifier of the reason why the opportunity was won.',
              jsonSchemaExamples: ['12345'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateOpportunityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmOpportunitiesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetOpportunityResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmOpportunitiesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteOpportunityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmOpportunitiesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          close_date: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ).annotate({
              description:
                'The actual closing date for the opportunity. If close_date is null, the opportunity is not closed yet.',
              jsonSchemaExamples: ['2020-10-30'],
            }),
          ),
          company_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The unique identifier of the company associated with the opportunity.',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          company_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The name of the company associated with the opportunity.',
              jsonSchemaExamples: ['Copper'],
            }),
          ),
          contact_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The unique identifier of the contact associated with the opportunity.',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          contact_ids: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['12345'] })).annotate({
              description:
                'An array of unique identifiers of all contacts associated with the opportunity.',
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The date and time when the opportunity was created.',
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
              readOnly: true,
            }),
          ),
          created_by: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The unique identifier of the user who created the opportunity.',
              jsonSchemaExamples: ['12345'],
              readOnly: true,
            }),
          ),
          currency: Schema.optionalKey(CurrencySchema),
          custom_fields: Schema.optionalKey(Schema.Array(CustomFieldSchema)),
          date_last_contacted: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description: 'The date and time when the opportunity was last contacted.',
              jsonSchemaExamples: ['2020-09-30T00:00:00.000Z'],
              readOnly: true,
            }),
          ),
          date_lead_created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'The date and time when the lead associated with the opportunity was created.',
              jsonSchemaExamples: ['2020-09-30T00:00:00.000Z'],
              readOnly: true,
            }),
          ),
          date_stage_changed: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description: 'The date and time when the stage of the opportunity was last changed.',
              jsonSchemaExamples: ['2020-09-30T00:00:00.000Z'],
              readOnly: true,
            }),
          ),
          deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether the opportunity has been deleted.',
              jsonSchemaExamples: [false],
              readOnly: true,
            }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'A description of the opportunity.',
              jsonSchemaExamples: [
                'Opportunities are created for People and Companies that are interested in buying your products or services. Create Opportunities for People and Companies to move them through one of your Pipelines.',
              ],
            }),
          ),
          expected_revenue: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'The expected revenue from the opportunity',
              jsonSchemaExamples: [75000],
              readOnly: true,
            }),
          ),
          interaction_count: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'The number of interactions with the opportunity.',
              jsonSchemaExamples: [0],
              readOnly: true,
            }),
          ),
          last_activity_at: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The date and time of the last activity associated with the opportunity.',
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
              readOnly: true,
            }),
          ),
          lead_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The unique identifier of the lead associated with the opportunity.',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          lead_source: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The source of the lead associated with the opportunity.',
              jsonSchemaExamples: ['Website'],
            }),
          ),
          loss_reason: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The reason why the opportunity was lost.',
              jsonSchemaExamples: ['No budget'],
            }),
          ),
          loss_reason_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The unique identifier of the reason why the opportunity was lost.',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          monetary_amount: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'The monetary value associated with the opportunity',
              jsonSchemaExamples: [75000],
            }),
          ),
          owner_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The unique identifier of the user who owns the opportunity.',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          pipeline_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The unique identifier of the pipeline associated with the opportunity',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          pipeline_stage_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The unique identifier of the stage in the pipeline associated with the opportunity.',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          primary_contact_id: Schema.NullOr(Schema.String).annotate({
            description:
              'The unique identifier of the primary contact associated with the opportunity.',
            jsonSchemaExamples: ['12345'],
          }),
          priority: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The priority level of the opportunity.',
              jsonSchemaExamples: ['None'],
            }),
          ),
          source_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The unique identifier of the source of the opportunity.',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          stage_last_changed_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description: 'The date and time when the stage of the opportunity was last changed.',
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
            }),
          ),
          status: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The current status of the opportunity.',
              jsonSchemaExamples: ['Open'],
            }),
          ),
          status_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The unique identifier of the current status of the opportunity.',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          tags: Schema.optionalKey(TagsSchema),
          title: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({
            description: 'The title or name of the opportunity.',
            jsonSchemaExamples: ['New Rocket'],
          }),
          type: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The type of the opportunity',
              jsonSchemaExamples: ['Existing Customer - Upgrade'],
            }),
          ),
          updated_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The date and time when the opportunity was last updated.',
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
              readOnly: true,
            }),
          ),
          updated_by: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The unique identifier of the user who last updated the opportunity.',
              jsonSchemaExamples: ['12345'],
              readOnly: true,
            }),
          ),
          win_probability: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'The probability of winning the opportunity, expressed as a percentage.',
              jsonSchemaExamples: [40],
            }),
          ),
          won_reason: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The reason why the opportunity was won.',
              jsonSchemaExamples: ['Best pitch'],
            }),
          ),
          won_reason_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The unique identifier of the reason why the opportunity was won.',
              jsonSchemaExamples: ['12345'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateOpportunityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmPipelines: t.procedure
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
    .output(Schema.toStandardSchemaV1(GetPipelinesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmPipelines: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          active: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          archived: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The date and time when the object was created.',
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
              readOnly: true,
            }),
          ),
          currency: Schema.optionalKey(CurrencySchema),
          display_order: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['default'] })),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: ['Sales Pipeline'] }),
          stages: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  display_order: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
                  ),
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['contractsent'],
                      readOnly: true,
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Contract Sent'] }),
                  ),
                  value: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['CONTRACT_SENT'] }),
                  ),
                  win_probability: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The expected probability of winning an Opportunity in this Pipeline Stage. Valid values are [0-100].',
                      jsonSchemaExamples: [50],
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['display_order', 'id', 'name', 'value', 'win_probability'].includes(key),
                  ),
                ),
              ),
            ),
          ),
          updated_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description: 'The date and time when the object was last updated.',
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
              readOnly: true,
            }),
          ),
          win_probability_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreatePipelineResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmPipelinesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPipelineResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmPipelinesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeletePipelineResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmPipelinesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          active: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          archived: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The date and time when the object was created.',
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
              readOnly: true,
            }),
          ),
          currency: Schema.optionalKey(CurrencySchema),
          display_order: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: ['Sales Pipeline'] }),
          stages: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  display_order: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
                  ),
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['contractsent'],
                      readOnly: true,
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Contract Sent'] }),
                  ),
                  value: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['CONTRACT_SENT'] }),
                  ),
                  win_probability: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The expected probability of winning an Opportunity in this Pipeline Stage. Valid values are [0-100].',
                      jsonSchemaExamples: [50],
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['display_order', 'id', 'name', 'value', 'win_probability'].includes(key),
                  ),
                ),
              ),
            ),
          ),
          updated_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description: 'The date and time when the object was last updated.',
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
              readOnly: true,
            }),
          ),
          win_probability_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdatePipelineResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmUsers: t.procedure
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
    .output(Schema.toStandardSchemaV1(GetUsersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          addresses: Schema.optionalKey(Schema.Array(AddressSchema)),
          company_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The name of the company.',
              jsonSchemaExamples: ['SpaceX'],
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['2017-08-12T20:43:21.291Z'],
              readOnly: true,
            }),
          ),
          department: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The department the person is currently in. [Deprecated](https://developers.apideck.com/changelog) in favor of the dedicated department_id and department_name field.',
              jsonSchemaExamples: ['R&D'],
              jsonSchemaDeprecated: true,
            }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'A description of the object.',
              jsonSchemaExamples: ['A description'],
            }),
          ),
          division: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The division the person is currently in. Usually a collection of departments or teams or regions.',
              jsonSchemaExamples: ['Europe'],
            }),
          ),
          emails: Schema.Array(EmailSchema),
          employee_number: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'An Employee Number, Employee ID or Employee Code, is a unique number that has been assigned to each individual staff member within a company.',
              jsonSchemaExamples: ['123456-AB'],
            }),
          ),
          first_name: Schema.optionalKey(FirstNameSchema),
          id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12345'], readOnly: true }),
          ),
          image: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['https://logo.clearbit.com/spacex.com?s=128'],
            }),
          ),
          language: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'language code according to ISO 639-1. For the United States - EN',
              jsonSchemaExamples: ['EN'],
            }),
          ),
          last_name: Schema.optionalKey(LastNameSchema),
          parent_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['54321'] }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['supersecretpassword'],
              writeOnly: true,
            }),
          ),
          phone_numbers: Schema.optionalKey(Schema.Array(PhoneNumberSchema)),
          status: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['active'] }),
          ),
          title: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The job title of the person.',
              jsonSchemaExamples: ['CEO'],
            }),
          ),
          updated_at: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['2017-08-12T20:43:21.291Z'],
              readOnly: true,
            }),
          ),
          username: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['masterofcoin'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmUsersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUserResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmUsersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmUsersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          addresses: Schema.optionalKey(Schema.Array(AddressSchema)),
          company_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The name of the company.',
              jsonSchemaExamples: ['SpaceX'],
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['2017-08-12T20:43:21.291Z'],
              readOnly: true,
            }),
          ),
          department: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The department the person is currently in. [Deprecated](https://developers.apideck.com/changelog) in favor of the dedicated department_id and department_name field.',
              jsonSchemaExamples: ['R&D'],
              jsonSchemaDeprecated: true,
            }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'A description of the object.',
              jsonSchemaExamples: ['A description'],
            }),
          ),
          division: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The division the person is currently in. Usually a collection of departments or teams or regions.',
              jsonSchemaExamples: ['Europe'],
            }),
          ),
          emails: Schema.Array(EmailSchema),
          employee_number: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'An Employee Number, Employee ID or Employee Code, is a unique number that has been assigned to each individual staff member within a company.',
              jsonSchemaExamples: ['123456-AB'],
            }),
          ),
          first_name: Schema.optionalKey(FirstNameSchema),
          image: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['https://logo.clearbit.com/spacex.com?s=128'],
            }),
          ),
          language: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'language code according to ISO 639-1. For the United States - EN',
              jsonSchemaExamples: ['EN'],
            }),
          ),
          last_name: Schema.optionalKey(LastNameSchema),
          parent_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['54321'] }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['supersecretpassword'],
              writeOnly: true,
            }),
          ),
          phone_numbers: Schema.optionalKey(Schema.Array(PhoneNumberSchema)),
          status: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['active'] }),
          ),
          title: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The job title of the person.',
              jsonSchemaExamples: ['CEO'],
            }),
          ),
          updated_at: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['2017-08-12T20:43:21.291Z'],
              readOnly: true,
            }),
          ),
          username: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['masterofcoin'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
