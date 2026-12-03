import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountSchema,
  AttachmentSchema,
  BudgetAnalysisPackageSchema,
  CategoryRuleSchema,
  CategorySchema,
  EventSchema,
  InstitutionSchema,
  SavedSearchSchema,
  TransactionAccountSchema,
  TransactionSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'always_show_base_currency?': type('boolean').describe(
          'Whether the user wishes to have all monetary values converted to their base currency.',
        ),
        'base_currency_code?': type('string').describe('A new base currency code for the user.'),
        'beta_user?': type('boolean').describe(
          'Whether the user is a beta user, and wishes to try out new features.',
        ),
        'email?': type('string').describe('A new email address for the user.'),
        'name?': type('string').describe('A new name for the user.'),
        'time_zone?': type('string').describe('A new time zone for the user.'),
        'week_start_day?': type('number.integer').describe(
          'The day of the week the user wishes their calendars to start on. A number between 0 and 6, where 0 is Sunday and 6 is Saturday.',
        ),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdAccounts: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(AccountSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdAccounts: t.procedure
    .input(
      type({
        id: 'number.integer',
        accounts: type(AccountSchema)
          .array()
          .describe('List the account objects in their new display order.'),
      }),
    )
    .output(type(AccountSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdAccounts: t.procedure
    .input(
      type({
        id: 'number.integer',
        currency_code: type('string').describe('A currency code for the account.'),
        institution_id: type('number.integer').describe(
          'The ID of the institution to create this account in.',
        ),
        title: type('string').describe('A title for the account.'),
        type: type(
          "'bank' | 'credits' | 'cash' | 'loans' | 'mortgage' | 'stocks' | 'vehicle' | 'property' | 'insurance' | 'other_asset' | 'other_liability'",
        ).describe('The type of the account.'),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdAttachments: t.procedure
    .input(type({ id: 'number.integer', 'unassigned?': 'number.integer' }))
    .output(type(AttachmentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdAttachments: t.procedure
    .input(
      type({
        id: 'number.integer',
        'file_data?': type('string.base64').describe(
          'The base64-encoded contents of the source file. The supported file types are png, jpg, pdf, xls, xlsx, doc, docx.',
        ),
        'file_name?': type('string').describe('The file name of the attachment.'),
        'title?': type('string').describe(
          'The title of the attachment. If the title is blank or not provided, the title will derived from the file name.',
        ),
      }),
    )
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdBudget: t.procedure
    .input(type({ id: 'number.integer', 'roll_up?': 'boolean' }))
    .output(type(BudgetAnalysisPackageSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdBudgetSummary: t.procedure
    .input(
      type({
        id: 'number.integer',
        period: "'weeks' | 'months' | 'years' | 'event'",
        interval: 'number.integer',
        start_date: 'string',
        end_date: 'string',
      }),
    )
    .output(type(BudgetAnalysisPackageSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdCategories: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(CategorySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdCategories: t.procedure
    .input(
      type({
        id: 'number.integer',
        'colour?': type('string').describe('A CSS-style hex colour for the category.'),
        'is_bill?': type('boolean').describe('Set the category as a bill category.'),
        'is_transfer?': type('boolean').describe('Set the category as a transfer category.'),
        'parent_id?': type('number.integer').describe(
          'The unique identifier of a category to be the parent of this category.',
        ),
        'refund_behaviour?': type(
          "'debits_are_deductions' | 'credits_are_refunds' | null",
        ).describe('Set the refund behaviour of the category.'),
        'roll_up?': type('boolean').describe(
          'Set the category to be rolled up into its parent category.',
        ),
        title: type('string').describe('A title for the category.'),
      }),
    )
    .output(CategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdCategoryRules: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(CategoryRuleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdEvents: t.procedure
    .input(type({ id: 'number.integer', start_date: 'string', end_date: 'string' }))
    .output(type(EventSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdForecastCache: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersIdInstitutions: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(InstitutionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdInstitutions: t.procedure
    .input(
      type({
        id: 'number.integer',
        currency_code: type('string').describe('A currency code for the institution.'),
        title: type('string').describe('A title for the institution.'),
      }),
    )
    .output(InstitutionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdLabels: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdSavedSearches: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(SavedSearchSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdTransactionAccounts: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(TransactionAccountSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdTransactions: t.procedure
    .input(
      type({
        id: 'number.integer',
        'start_date?': 'string',
        'end_date?': 'string',
        'updated_since?': 'string',
        'uncategorised?': 'number.integer',
        'type?': "'debit' | 'credit'",
        'needs_review?': 'number.integer',
        'search?': 'string',
        'page?': 'number.integer',
      }),
    )
    .output(type(TransactionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdTrendAnalysis: t.procedure
    .input(
      type({
        id: 'number.integer',
        period: "'weeks' | 'months' | 'years' | 'event'",
        interval: 'number.integer',
        start_date: 'string',
        end_date: 'string',
        categories: 'string',
        scenarios: 'string',
      }),
    )
    .output(type(BudgetAnalysisPackageSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
