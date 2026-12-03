import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CategoryRuleSchema, CategorySchema, TransactionSchema } from '../components'

const t = initTRPC.create()

export const categoriesRouter = t.router({
  getCategoriesId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(CategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCategoriesId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'colour?': type('string').describe('A new CSS-style hex colour for the category.'),
        'is_bill?': type('boolean').describe('Set the category as a bill category.'),
        'is_transfer?': type('boolean').describe('Set the category as a transfer category.'),
        'parent_id?': type('number.integer').describe(
          'The unique identifier of a parent category for the category, making this category a child of that category.',
        ),
        'refund_behaviour?': type(
          "'debits_are_deductions' | 'credits_are_refunds' | null",
        ).describe('Set the refund behaviour of the category.'),
        'roll_up?': type('boolean').describe(
          'Set the category to be rolled up into its parent category.',
        ),
        'title?': type('string').describe('A new title for the category.'),
      }),
    )
    .output(CategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCategoriesId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCategoriesIdCategoryRules: t.procedure
    .input(
      type({
        id: 'number.integer',
        'apply_to_all?': type('boolean').describe(
          'Apply the created category rule to all transactions.',
        ),
        'apply_to_uncategorised?': type('boolean').describe(
          'Apply the created category rule to all uncategorised transactions.',
        ),
        payee_matches: type('string').describe('The keyword/s to match the transaction payees.'),
        category_id: 'unknown',
      }),
    )
    .output(CategoryRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesIdTransactions: t.procedure
    .input(
      type({
        id: 'string',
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
})
