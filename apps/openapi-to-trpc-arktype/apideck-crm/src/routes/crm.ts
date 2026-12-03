import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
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
      type({
        'raw?': 'boolean',
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'filter?': ActivitiesFilterSchema,
        'fields?': 'string | null',
      }),
    )
    .output(GetActivitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmActivities: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'account_id?': 'string | null',
        'activity_date?': 'string | null',
        'activity_datetime?': 'string | null',
        'all_day_event?': 'boolean',
        'archived?': 'boolean',
        'asset_id?': 'string | null',
        'attendees?': type(ActivityAttendeeSchema).array(),
        'campaign_id?': 'string | null',
        'case_id?': 'string | null',
        'child?': 'boolean',
        'company_id?': 'string | null',
        'contact_id?': 'string | null',
        'contract_id?': 'string | null',
        'created_at?': 'string',
        'created_by?': 'string | null',
        'custom_fields?': type(CustomFieldSchema).array(),
        'custom_object_id?': 'string | null',
        'deleted?': 'boolean',
        'description?': 'string | null',
        'done?': type('boolean').describe('Whether the Activity is done or not'),
        'downstream_id?': type('string | null').describe(
          'The third-party API ID of original entity',
        ),
        'duration_minutes?': 'number.integer | null',
        'duration_seconds?': 'number.integer >= 0 | null',
        'end_date?': 'string | null',
        'end_datetime?': 'string | null',
        'event_sub_type?': 'string | null',
        'group_event?': 'boolean',
        'group_event_type?': 'string | null',
        'id?': 'string',
        'lead_id?': 'string | null',
        'location?': 'string | null',
        'location_address?': AddressSchema,
        'note?': 'string | null',
        'opportunity_id?': 'string | null',
        'owner_id?': 'string | null',
        'private?': 'boolean',
        'product_id?': 'string | null',
        'recurrent?': 'boolean',
        'reminder_datetime?': 'string | null',
        'reminder_set?': 'boolean | null',
        'show_as?': "'free' | 'busy'",
        'solution_id?': 'string | null',
        'start_datetime?': 'string | null',
        'title?': 'string | null',
        type: "'call' | 'meeting' | 'email' | 'note' | 'task' | 'deadline' | 'send-letter' | 'send-quote' | 'other'",
        'updated_at?': 'string',
        'updated_by?': 'string | null',
        'user_id?': 'string | null',
        'video_conference_id?': 'string',
        'video_conference_url?': 'string',
      }),
    )
    .output(CreateActivityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmActivitiesId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean', 'fields?': 'string | null' }))
    .output(GetActivityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmActivitiesId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean' }))
    .output(DeleteActivityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmActivitiesId: t.procedure
    .input(
      type({
        id: 'string',
        'raw?': 'boolean',
        'account_id?': 'string | null',
        'activity_date?': 'string | null',
        'activity_datetime?': 'string | null',
        'all_day_event?': 'boolean',
        'archived?': 'boolean',
        'asset_id?': 'string | null',
        'attendees?': type(ActivityAttendeeSchema).array(),
        'campaign_id?': 'string | null',
        'case_id?': 'string | null',
        'child?': 'boolean',
        'company_id?': 'string | null',
        'contact_id?': 'string | null',
        'contract_id?': 'string | null',
        'created_at?': 'string',
        'created_by?': 'string | null',
        'custom_fields?': type(CustomFieldSchema).array(),
        'custom_object_id?': 'string | null',
        'deleted?': 'boolean',
        'description?': 'string | null',
        'done?': type('boolean').describe('Whether the Activity is done or not'),
        'downstream_id?': type('string | null').describe(
          'The third-party API ID of original entity',
        ),
        'duration_minutes?': 'number.integer | null',
        'duration_seconds?': 'number.integer >= 0 | null',
        'end_date?': 'string | null',
        'end_datetime?': 'string | null',
        'event_sub_type?': 'string | null',
        'group_event?': 'boolean',
        'group_event_type?': 'string | null',
        'lead_id?': 'string | null',
        'location?': 'string | null',
        'location_address?': AddressSchema,
        'note?': 'string | null',
        'opportunity_id?': 'string | null',
        'owner_id?': 'string | null',
        'private?': 'boolean',
        'product_id?': 'string | null',
        'recurrent?': 'boolean',
        'reminder_datetime?': 'string | null',
        'reminder_set?': 'boolean | null',
        'show_as?': "'free' | 'busy'",
        'solution_id?': 'string | null',
        'start_datetime?': 'string | null',
        'title?': 'string | null',
        type: "'call' | 'meeting' | 'email' | 'note' | 'task' | 'deadline' | 'send-letter' | 'send-quote' | 'other'",
        'updated_at?': 'string',
        'updated_by?': 'string | null',
        'user_id?': 'string | null',
        'video_conference_id?': 'string',
        'video_conference_url?': 'string',
      }),
    )
    .output(UpdateActivityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmCompanies: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'filter?': CompaniesFilterSchema,
        'sort?': CompaniesSortSchema,
        'fields?': 'string | null',
      }),
    )
    .output(GetCompaniesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmCompanies: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'abn_branch?': type('string | null').describe(
          'An ABN Branch (also known as a GST Branch) is used if part of your business needs to account for GST separately from its parent entity.',
        ),
        'abn_or_tfn?': type('string | null').describe(
          'An ABN is necessary for operating a business, while a TFN (Tax File Number) is required for any person working in Australia.',
        ),
        'acn?': type('string | null').describe(
          'The Australian Company Number (ACN) is a nine digit number with the last digit being a check digit calculated using a modified modulus 10 calculation. ASIC has adopted a convention of always printing and displaying the ACN in the format XXX XXX XXX; three blocks of three characters, each block separated by a blank.',
        ),
        'addresses?': type(AddressSchema).array(),
        'annual_revenue?': type('string | null').describe('Annual revenue'),
        'bank_accounts?': type(BankAccountSchema).array(),
        'birthday?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        )
          .or('null')
          .describe('The date of birth of the person.'),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_by?': 'string | null',
        'currency?': CurrencySchema,
        'custom_fields?': type(CustomFieldSchema).array(),
        'deleted?': 'boolean',
        'description?': 'string | null',
        'emails?': type(EmailSchema).array(),
        'fax?': 'string | null',
        'first_name?': FirstNameSchema,
        'id?': 'string',
        'image?': 'string | null',
        'industry?': type('string | null').describe('Industry'),
        'interaction_count?': 'number.integer | null',
        'last_activity_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'last_name?': LastNameSchema,
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'number_of_employees?': type('string | null').describe('Number of employees'),
        'owner_id?': 'string',
        'ownership?': type('string | null').describe('Ownership'),
        'parent_id?': type('string').describe('Parent ID'),
        'payee_number?': 'string | null',
        'phone_numbers?': type(PhoneNumberSchema).array(),
        'read_only?': 'boolean | null',
        'row_type?': type({ 'id?': 'string', 'name?': 'string' }),
        'sales_tax_number?': 'string | null',
        'salutation?': type('string | null').describe(
          "A formal salutation for the person. For example, 'Mr', 'Mrs'",
        ),
        'social_links?': type(SocialLinkSchema).array(),
        'status?': 'string | null',
        'tags?': TagsSchema,
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updated_by?': 'string | null',
        'vat_number?': type('string | null').describe('VAT number'),
        'websites?': type(WebsiteSchema).array(),
      }),
    )
    .output(CreateCompanyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmCompaniesId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean', 'fields?': 'string | null' }))
    .output(GetCompanyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmCompaniesId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean' }))
    .output(DeleteCompanyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmCompaniesId: t.procedure
    .input(
      type({
        id: 'string',
        'raw?': 'boolean',
        'abn_branch?': type('string | null').describe(
          'An ABN Branch (also known as a GST Branch) is used if part of your business needs to account for GST separately from its parent entity.',
        ),
        'abn_or_tfn?': type('string | null').describe(
          'An ABN is necessary for operating a business, while a TFN (Tax File Number) is required for any person working in Australia.',
        ),
        'acn?': type('string | null').describe(
          'The Australian Company Number (ACN) is a nine digit number with the last digit being a check digit calculated using a modified modulus 10 calculation. ASIC has adopted a convention of always printing and displaying the ACN in the format XXX XXX XXX; three blocks of three characters, each block separated by a blank.',
        ),
        'addresses?': type(AddressSchema).array(),
        'annual_revenue?': type('string | null').describe('Annual revenue'),
        'bank_accounts?': type(BankAccountSchema).array(),
        'birthday?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        )
          .or('null')
          .describe('The date of birth of the person.'),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_by?': 'string | null',
        'currency?': CurrencySchema,
        'custom_fields?': type(CustomFieldSchema).array(),
        'deleted?': 'boolean',
        'description?': 'string | null',
        'emails?': type(EmailSchema).array(),
        'fax?': 'string | null',
        'first_name?': FirstNameSchema,
        'image?': 'string | null',
        'industry?': type('string | null').describe('Industry'),
        'interaction_count?': 'number.integer | null',
        'last_activity_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'last_name?': LastNameSchema,
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'number_of_employees?': type('string | null').describe('Number of employees'),
        'owner_id?': 'string',
        'ownership?': type('string | null').describe('Ownership'),
        'parent_id?': type('string').describe('Parent ID'),
        'payee_number?': 'string | null',
        'phone_numbers?': type(PhoneNumberSchema).array(),
        'read_only?': 'boolean | null',
        'row_type?': type({ 'id?': 'string', 'name?': 'string' }),
        'sales_tax_number?': 'string | null',
        'salutation?': type('string | null').describe(
          "A formal salutation for the person. For example, 'Mr', 'Mrs'",
        ),
        'social_links?': type(SocialLinkSchema).array(),
        'status?': 'string | null',
        'tags?': TagsSchema,
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updated_by?': 'string | null',
        'vat_number?': type('string | null').describe('VAT number'),
        'websites?': type(WebsiteSchema).array(),
      }),
    )
    .output(UpdateCompanyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmContacts: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'filter?': ContactsFilterSchema,
        'sort?': ContactsSortSchema,
        'fields?': 'string | null',
      }),
    )
    .output(GetContactsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmContacts: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'active?': 'boolean | null',
        'addresses?': type(AddressSchema).array(),
        'birthday?': 'string | null',
        'company_id?': 'string | null',
        'company_name?': 'string | null',
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'current_balance?': 'number | null',
        'custom_fields?': type(CustomFieldSchema).array(),
        'department?': 'string | null',
        'description?': 'string | null',
        'email_domain?': 'string | null',
        'emails?': type(EmailSchema).array(),
        'fax?': 'string | null',
        'first_call_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'first_email_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'first_name?': 'string | null',
        'gender?': "'male' | 'female' | 'unisex' | null",
        'id?': 'string',
        'image?': 'string | null',
        'language?': type('string | null').describe(
          'language code according to ISO 639-1. For the United States - EN',
        ),
        'last_activity_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'last_name?': 'string | null',
        'lead_id?': 'string | null',
        'lead_source?': 'string | null',
        'middle_name?': 'string | null',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'owner_id?': 'string | null',
        'phone_numbers?': type(PhoneNumberSchema).array(),
        'photo_url?': type('string | null').describe('The URL of the photo of a person.'),
        'prefix?': 'string | null',
        'social_links?': type(SocialLinkSchema).array(),
        'status?': 'string | null',
        'suffix?': 'string | null',
        'tags?': TagsSchema,
        'title?': 'string | null',
        'type?': "'customer' | 'supplier' | 'employee' | 'personal' | null",
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'websites?': type(WebsiteSchema).array(),
      }),
    )
    .output(CreateContactResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmContactsId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean', 'fields?': 'string | null' }))
    .output(GetContactResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmContactsId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean' }))
    .output(DeleteContactResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmContactsId: t.procedure
    .input(
      type({
        id: 'string',
        'raw?': 'boolean',
        'active?': 'boolean | null',
        'addresses?': type(AddressSchema).array(),
        'birthday?': 'string | null',
        'company_id?': 'string | null',
        'company_name?': 'string | null',
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'current_balance?': 'number | null',
        'custom_fields?': type(CustomFieldSchema).array(),
        'department?': 'string | null',
        'description?': 'string | null',
        'email_domain?': 'string | null',
        'emails?': type(EmailSchema).array(),
        'fax?': 'string | null',
        'first_call_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'first_email_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'first_name?': 'string | null',
        'gender?': "'male' | 'female' | 'unisex' | null",
        'image?': 'string | null',
        'language?': type('string | null').describe(
          'language code according to ISO 639-1. For the United States - EN',
        ),
        'last_activity_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'last_name?': 'string | null',
        'lead_id?': 'string | null',
        'lead_source?': 'string | null',
        'middle_name?': 'string | null',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'owner_id?': 'string | null',
        'phone_numbers?': type(PhoneNumberSchema).array(),
        'photo_url?': type('string | null').describe('The URL of the photo of a person.'),
        'prefix?': 'string | null',
        'social_links?': type(SocialLinkSchema).array(),
        'status?': 'string | null',
        'suffix?': 'string | null',
        'tags?': TagsSchema,
        'title?': 'string | null',
        'type?': "'customer' | 'supplier' | 'employee' | 'personal' | null",
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'websites?': type(WebsiteSchema).array(),
      }),
    )
    .output(UpdateContactResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLeads: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'filter?': LeadsFilterSchema,
        'sort?': LeadsSortSchema,
        'fields?': 'string | null',
      }),
    )
    .output(GetLeadsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmLeads: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'addresses?': type(AddressSchema).array(),
        'company_id?': 'string | null',
        company_name: 'string | null',
        'contact_id?': 'string | null',
        'created_at?': 'string',
        'currency?': CurrencySchema,
        'custom_fields?': type(CustomFieldSchema).array(),
        'description?': 'string | null',
        'emails?': type(EmailSchema).array(),
        'fax?': 'string | null',
        'first_name?': 'string | null',
        'id?': 'string',
        'language?': type('string | null').describe(
          'language code according to ISO 639-1. For the United States - EN',
        ),
        'last_name?': 'string | null',
        'lead_source?': 'string | null',
        'monetary_amount?': 'number | null',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'owner_id?': 'string',
        'phone_numbers?': type(PhoneNumberSchema).array(),
        'prefix?': 'string | null',
        'social_links?': type(SocialLinkSchema).array(),
        'status?': 'string | null',
        'tags?': TagsSchema,
        'title?': 'string | null',
        'updated_at?': 'string',
        'websites?': type(WebsiteSchema).array(),
      }),
    )
    .output(CreateLeadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLeadsId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean', 'fields?': 'string | null' }))
    .output(GetLeadResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmLeadsId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean' }))
    .output(DeleteLeadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmLeadsId: t.procedure
    .input(
      type({
        id: 'string',
        'raw?': 'boolean',
        'addresses?': type(AddressSchema).array(),
        'company_id?': 'string | null',
        company_name: 'string | null',
        'contact_id?': 'string | null',
        'created_at?': 'string',
        'currency?': CurrencySchema,
        'custom_fields?': type(CustomFieldSchema).array(),
        'description?': 'string | null',
        'emails?': type(EmailSchema).array(),
        'fax?': 'string | null',
        'first_name?': 'string | null',
        'language?': type('string | null').describe(
          'language code according to ISO 639-1. For the United States - EN',
        ),
        'last_name?': 'string | null',
        'lead_source?': 'string | null',
        'monetary_amount?': 'number | null',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'owner_id?': 'string',
        'phone_numbers?': type(PhoneNumberSchema).array(),
        'prefix?': 'string | null',
        'social_links?': type(SocialLinkSchema).array(),
        'status?': 'string | null',
        'tags?': TagsSchema,
        'title?': 'string | null',
        'updated_at?': 'string',
        'websites?': type(WebsiteSchema).array(),
      }),
    )
    .output(UpdateLeadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmNotes: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'fields?': 'string | null',
      }),
    )
    .output(GetNotesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmNotes: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'active?': 'boolean | null',
        'company_id?': 'string | null',
        'contact_id?': 'string | null',
        'content?': 'string',
        'created_at?': 'string',
        'created_by?': 'string | null',
        'id?': 'string',
        'lead_id?': 'string | null',
        'opportunity_id?': 'string | null',
        'owner_id?': 'string',
        'title?': 'string',
        'updated_at?': 'string',
        'updated_by?': 'string | null',
      }),
    )
    .output(CreateNoteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmNotesId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean', 'fields?': 'string | null' }))
    .output(GetNoteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmNotesId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean' }))
    .output(DeleteNoteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmNotesId: t.procedure
    .input(
      type({
        id: 'string',
        'raw?': 'boolean',
        'active?': 'boolean | null',
        'company_id?': 'string | null',
        'contact_id?': 'string | null',
        'content?': 'string',
        'created_at?': 'string',
        'created_by?': 'string | null',
        'lead_id?': 'string | null',
        'opportunity_id?': 'string | null',
        'owner_id?': 'string',
        'title?': 'string',
        'updated_at?': 'string',
        'updated_by?': 'string | null',
      }),
    )
    .output(UpdateNoteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmOpportunities: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'filter?': OpportunitiesFilterSchema,
        'sort?': OpportunitiesSortSchema,
        'fields?': 'string | null',
      }),
    )
    .output(GetOpportunitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmOpportunities: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'close_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        )
          .or('null')
          .describe(
            'The actual closing date for the opportunity. If close_date is null, the opportunity is not closed yet.',
          ),
        'company_id?': type('string | null').describe(
          'The unique identifier of the company associated with the opportunity.',
        ),
        'company_name?': type('string | null').describe(
          'The name of the company associated with the opportunity.',
        ),
        'contact_id?': type('string | null').describe(
          'The unique identifier of the contact associated with the opportunity.',
        ),
        'contact_ids?': type('string[]').describe(
          'An array of unique identifiers of all contacts associated with the opportunity.',
        ),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time when the opportunity was created.'),
        'created_by?': type('string | null').describe(
          'The unique identifier of the user who created the opportunity.',
        ),
        'currency?': CurrencySchema,
        'custom_fields?': type(CustomFieldSchema).array(),
        'date_last_contacted?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('The date and time when the opportunity was last contacted.'),
        'date_lead_created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('The date and time when the lead associated with the opportunity was created.'),
        'date_stage_changed?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('The date and time when the stage of the opportunity was last changed.'),
        'deleted?': type('boolean').describe('Indicates whether the opportunity has been deleted.'),
        'description?': type('string | null').describe('A description of the opportunity.'),
        'expected_revenue?': type('number | null').describe(
          'The expected revenue from the opportunity',
        ),
        'id?': type('string').describe('A unique identifier for the opportunity.'),
        'interaction_count?': type('number | null').describe(
          'The number of interactions with the opportunity.',
        ),
        'last_activity_at?': type('string | null').describe(
          'The date and time of the last activity associated with the opportunity.',
        ),
        'lead_id?': type('string | null').describe(
          'The unique identifier of the lead associated with the opportunity.',
        ),
        'lead_source?': type('string | null').describe(
          'The source of the lead associated with the opportunity.',
        ),
        'loss_reason?': type('string | null').describe('The reason why the opportunity was lost.'),
        'loss_reason_id?': type('string | null').describe(
          'The unique identifier of the reason why the opportunity was lost.',
        ),
        'monetary_amount?': type('number | null').describe(
          'The monetary value associated with the opportunity',
        ),
        'owner_id?': type('string | null').describe(
          'The unique identifier of the user who owns the opportunity.',
        ),
        'pipeline_id?': type('string | null').describe(
          'The unique identifier of the pipeline associated with the opportunity',
        ),
        'pipeline_stage_id?': type('string | null').describe(
          'The unique identifier of the stage in the pipeline associated with the opportunity.',
        ),
        primary_contact_id: type('string | null').describe(
          'The unique identifier of the primary contact associated with the opportunity.',
        ),
        'priority?': type('string | null').describe('The priority level of the opportunity.'),
        'source_id?': type('string | null').describe(
          'The unique identifier of the source of the opportunity.',
        ),
        'stage_last_changed_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('The date and time when the stage of the opportunity was last changed.'),
        'status?': type('string | null').describe('The current status of the opportunity.'),
        'status_id?': type('string | null').describe(
          'The unique identifier of the current status of the opportunity.',
        ),
        'tags?': TagsSchema,
        title: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The title or name of the opportunity.'),
        'type?': type('string | null').describe('The type of the opportunity'),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time when the opportunity was last updated.'),
        'updated_by?': type('string | null').describe(
          'The unique identifier of the user who last updated the opportunity.',
        ),
        'win_probability?': type('number | null').describe(
          'The probability of winning the opportunity, expressed as a percentage.',
        ),
        'won_reason?': type('string | null').describe('The reason why the opportunity was won.'),
        'won_reason_id?': type('string | null').describe(
          'The unique identifier of the reason why the opportunity was won.',
        ),
      }),
    )
    .output(CreateOpportunityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmOpportunitiesId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean', 'fields?': 'string | null' }))
    .output(GetOpportunityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmOpportunitiesId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean' }))
    .output(DeleteOpportunityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmOpportunitiesId: t.procedure
    .input(
      type({
        id: 'string',
        'raw?': 'boolean',
        'close_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        )
          .or('null')
          .describe(
            'The actual closing date for the opportunity. If close_date is null, the opportunity is not closed yet.',
          ),
        'company_id?': type('string | null').describe(
          'The unique identifier of the company associated with the opportunity.',
        ),
        'company_name?': type('string | null').describe(
          'The name of the company associated with the opportunity.',
        ),
        'contact_id?': type('string | null').describe(
          'The unique identifier of the contact associated with the opportunity.',
        ),
        'contact_ids?': type('string[]').describe(
          'An array of unique identifiers of all contacts associated with the opportunity.',
        ),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time when the opportunity was created.'),
        'created_by?': type('string | null').describe(
          'The unique identifier of the user who created the opportunity.',
        ),
        'currency?': CurrencySchema,
        'custom_fields?': type(CustomFieldSchema).array(),
        'date_last_contacted?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('The date and time when the opportunity was last contacted.'),
        'date_lead_created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('The date and time when the lead associated with the opportunity was created.'),
        'date_stage_changed?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('The date and time when the stage of the opportunity was last changed.'),
        'deleted?': type('boolean').describe('Indicates whether the opportunity has been deleted.'),
        'description?': type('string | null').describe('A description of the opportunity.'),
        'expected_revenue?': type('number | null').describe(
          'The expected revenue from the opportunity',
        ),
        'interaction_count?': type('number | null').describe(
          'The number of interactions with the opportunity.',
        ),
        'last_activity_at?': type('string | null').describe(
          'The date and time of the last activity associated with the opportunity.',
        ),
        'lead_id?': type('string | null').describe(
          'The unique identifier of the lead associated with the opportunity.',
        ),
        'lead_source?': type('string | null').describe(
          'The source of the lead associated with the opportunity.',
        ),
        'loss_reason?': type('string | null').describe('The reason why the opportunity was lost.'),
        'loss_reason_id?': type('string | null').describe(
          'The unique identifier of the reason why the opportunity was lost.',
        ),
        'monetary_amount?': type('number | null').describe(
          'The monetary value associated with the opportunity',
        ),
        'owner_id?': type('string | null').describe(
          'The unique identifier of the user who owns the opportunity.',
        ),
        'pipeline_id?': type('string | null').describe(
          'The unique identifier of the pipeline associated with the opportunity',
        ),
        'pipeline_stage_id?': type('string | null').describe(
          'The unique identifier of the stage in the pipeline associated with the opportunity.',
        ),
        primary_contact_id: type('string | null').describe(
          'The unique identifier of the primary contact associated with the opportunity.',
        ),
        'priority?': type('string | null').describe('The priority level of the opportunity.'),
        'source_id?': type('string | null').describe(
          'The unique identifier of the source of the opportunity.',
        ),
        'stage_last_changed_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('The date and time when the stage of the opportunity was last changed.'),
        'status?': type('string | null').describe('The current status of the opportunity.'),
        'status_id?': type('string | null').describe(
          'The unique identifier of the current status of the opportunity.',
        ),
        'tags?': TagsSchema,
        title: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The title or name of the opportunity.'),
        'type?': type('string | null').describe('The type of the opportunity'),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time when the opportunity was last updated.'),
        'updated_by?': type('string | null').describe(
          'The unique identifier of the user who last updated the opportunity.',
        ),
        'win_probability?': type('number | null').describe(
          'The probability of winning the opportunity, expressed as a percentage.',
        ),
        'won_reason?': type('string | null').describe('The reason why the opportunity was won.'),
        'won_reason_id?': type('string | null').describe(
          'The unique identifier of the reason why the opportunity was won.',
        ),
      }),
    )
    .output(UpdateOpportunityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmPipelines: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'fields?': 'string | null',
      }),
    )
    .output(GetPipelinesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmPipelines: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'active?': 'boolean',
        'archived?': 'boolean',
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time when the object was created.'),
        'currency?': CurrencySchema,
        'display_order?': 'number.integer',
        'id?': 'string',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'stages?': type(
          type({
            'display_order?': 'number.integer',
            'id?': 'string',
            'name?': 'string',
            'value?': 'string',
            'win_probability?': type('number.integer').describe(
              'The expected probability of winning an Opportunity in this Pipeline Stage. Valid values are [0-100].',
            ),
            '+': 'reject',
          }),
        ).array(),
        'updated_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('The date and time when the object was last updated.'),
        'win_probability_enabled?': 'boolean',
      }),
    )
    .output(CreatePipelineResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmPipelinesId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean', 'fields?': 'string | null' }))
    .output(GetPipelineResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmPipelinesId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean' }))
    .output(DeletePipelineResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmPipelinesId: t.procedure
    .input(
      type({
        id: 'string',
        'raw?': 'boolean',
        'active?': 'boolean',
        'archived?': 'boolean',
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time when the object was created.'),
        'currency?': CurrencySchema,
        'display_order?': 'number.integer',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'stages?': type(
          type({
            'display_order?': 'number.integer',
            'id?': 'string',
            'name?': 'string',
            'value?': 'string',
            'win_probability?': type('number.integer').describe(
              'The expected probability of winning an Opportunity in this Pipeline Stage. Valid values are [0-100].',
            ),
            '+': 'reject',
          }),
        ).array(),
        'updated_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('The date and time when the object was last updated.'),
        'win_probability_enabled?': 'boolean',
      }),
    )
    .output(UpdatePipelineResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmUsers: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'fields?': 'string | null',
      }),
    )
    .output(GetUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmUsers: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'addresses?': type(AddressSchema).array(),
        'company_name?': type('string | null').describe('The name of the company.'),
        'created_at?': 'string',
        'department?': type('string | null').describe(
          'The department the person is currently in. [Deprecated](https://developers.apideck.com/changelog) in favor of the dedicated department_id and department_name field.',
        ),
        'description?': type('string | null').describe('A description of the object.'),
        'division?': type('string | null').describe(
          'The division the person is currently in. Usually a collection of departments or teams or regions.',
        ),
        emails: type(EmailSchema).array(),
        'employee_number?': type('string | null').describe(
          'An Employee Number, Employee ID or Employee Code, is a unique number that has been assigned to each individual staff member within a company.',
        ),
        'first_name?': FirstNameSchema,
        'id?': 'string',
        'image?': 'string | null',
        'language?': type('string | null').describe(
          'language code according to ISO 639-1. For the United States - EN',
        ),
        'last_name?': LastNameSchema,
        'parent_id?': 'string | null',
        'password?': 'string',
        'phone_numbers?': type(PhoneNumberSchema).array(),
        'status?': 'string | null',
        'title?': type('string | null').describe('The job title of the person.'),
        'updated_at?': 'string',
        'username?': 'string | null',
      }),
    )
    .output(CreateUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmUsersId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean', 'fields?': 'string | null' }))
    .output(GetUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmUsersId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean' }))
    .output(DeleteUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmUsersId: t.procedure
    .input(
      type({
        id: 'string',
        'raw?': 'boolean',
        'addresses?': type(AddressSchema).array(),
        'company_name?': type('string | null').describe('The name of the company.'),
        'created_at?': 'string',
        'department?': type('string | null').describe(
          'The department the person is currently in. [Deprecated](https://developers.apideck.com/changelog) in favor of the dedicated department_id and department_name field.',
        ),
        'description?': type('string | null').describe('A description of the object.'),
        'division?': type('string | null').describe(
          'The division the person is currently in. Usually a collection of departments or teams or regions.',
        ),
        emails: type(EmailSchema).array(),
        'employee_number?': type('string | null').describe(
          'An Employee Number, Employee ID or Employee Code, is a unique number that has been assigned to each individual staff member within a company.',
        ),
        'first_name?': FirstNameSchema,
        'image?': 'string | null',
        'language?': type('string | null').describe(
          'language code according to ISO 639-1. For the United States - EN',
        ),
        'last_name?': LastNameSchema,
        'parent_id?': 'string | null',
        'password?': 'string',
        'phone_numbers?': type(PhoneNumberSchema).array(),
        'status?': 'string | null',
        'title?': type('string | null').describe('The job title of the person.'),
        'updated_at?': 'string',
        'username?': 'string | null',
      }),
    )
    .output(UpdateUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
