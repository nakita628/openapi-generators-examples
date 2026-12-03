import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CompanyAttachedContactsSchema,
  CompanyAttachedSegmentsSchema,
  CompanyListSchema,
  CompanySchema,
  CompanyScrollSchema,
  CompanySearchRequestSchema,
  CompanySearchResponseSchema,
  CompanyUserListSchema,
  CreateOrUpdateCompanyRequestSchema,
  DeletedCompanyObjectSchema,
  NoteListSchema,
  NoteSchema,
} from '../components'

const t = initTRPC.create()

export const companiesRouter = t.router({
  getCompanies: t.procedure
    .input(
      type({
        'name?': 'string',
        'company_id?': 'string',
        'tag_id?': 'string',
        'segment_id?': 'string',
        'type?': "'user' | 'users'",
        'page?': 'number.integer',
        'per_page?': 'number.integer <= 60',
      }),
    )
    .output(type(type(CompanySchema).or(CompanyListSchema)).or(CompanyUserListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompanies: t.procedure
    .input(CreateOrUpdateCompanyRequestSchema)
    .output(CompanySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyId: t.procedure
    .input(
      type({
        company_id: 'string',
        'type?': "'user' | 'users'",
        'page?': 'number.integer',
        'per_page?': 'number.integer <= 60',
      }),
    )
    .output(type(CompanySchema).or(CompanyUserListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCompaniesCompanyId: t.procedure
    .input(
      type({
        company_id: 'string',
        'name?': type('string').describe(
          'The name of the Company. Leading and trailing whitespace is removed.',
        ),
        'update_last_request_at?': type('boolean').describe(
          "Set to true to update the company's last seen time to now.",
        ),
        'plan?': type('string').describe(
          'The name of the plan you have associated with the company.',
        ),
        'size?': type('number.integer').describe('The number of employees in this company.'),
        'website?': type('string').describe(
          "The URL for this company's website. Please note that the value specified here is not validated. Accepts any string.",
        ),
        'industry?': type('string').describe('The industry that this company operates in.'),
        'custom_attributes?': type({
          '[string]': 'string | null | number.integer | number | boolean',
        }).describe(
          "Values for custom attributes that already exist in your workspace. Each value can be a string, integer, number, boolean or null. Arrays and objects aren't accepted.",
        ),
        'remote_created_at?': type('number.integer').describe(
          'The time the company was created by you.',
        ),
        'monthly_spend?': type('number.integer').describe(
          'How much revenue the company generates for your business. Floats are truncated to whole integers, so 155.98 is stored as 155. A value above 2147483647 (2**31-1) is stored as 0. 2147483647 itself, or a value of -2147483648 or below, returns a `422` error.',
        ),
      }),
    )
    .output(CompanySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCompaniesCompanyId: t.procedure
    .input(type({ company_id: 'string' }))
    .output(DeletedCompanyObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdContacts: t.procedure
    .input(
      type({
        company_id: 'string',
        'per_page?': 'number.integer',
        'starting_after?': 'string',
        'include_merge_history?': 'string',
      }),
    )
    .output(CompanyAttachedContactsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdSegments: t.procedure
    .input(type({ company_id: 'string' }))
    .output(CompanyAttachedSegmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdNotes: t.procedure
    .input(
      type({
        company_id: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(NoteListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdNotes: t.procedure
    .input(
      type({
        company_id: 'string',
        body: type('string').describe('The text of the note.'),
        'admin_id?': type('string').describe(
          'The unique identifier of the admin creating the note. If not provided, defaults to the admin associated with the access token.',
        ),
      }),
    )
    .output(NoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesSearch: t.procedure
    .input(CompanySearchRequestSchema)
    .output(CompanySearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesList: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'per_page?': 'number.integer <= 60',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(CompanyListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesScroll: t.procedure
    .input(type({ 'scroll_param?': 'string' }))
    .output(CompanyScrollSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
