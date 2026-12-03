import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountingCategoryResponseSchema,
  CreateAccountingCategoryRequestSchema,
  PageTokenSchema,
  ResourceCreatedResponseSchema,
} from '../components'

const t = initTRPC.create()

export const accountingCategoriesRouter = t.router({
  getAccountingCategories: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'page_token?': PageTokenSchema,
      }),
    )
    .output(
      type({
        'next_page_token?': PageTokenSchema,
        accounting_categories: type(AccountingCategoryResponseSchema)
          .array()
          .describe('The list of accounting categories.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountingCategories: t.procedure
    .input(CreateAccountingCategoryRequestSchema)
    .output(ResourceCreatedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingCategoriesAccountingCategoryId: t.procedure
    .input(type({ accounting_category_id: 'string.uuid' }))
    .output(AccountingCategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountingCategoriesAccountingCategoryId: t.procedure
    .input(type({ accounting_category_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountingCategoriesAccountingCategoryId: t.procedure
    .input(
      type({
        accounting_category_id: 'string.uuid',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
          .describe('The new full name for the accounting category.'),
        'code?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The new code name for the accounting category.'),
        'default_tax_rate_id?': type('string.uuid').describe(
          'The ID of the new default [tax rate](https://developer.revolut.com/docs/api/business#get-tax-rate) that should be applied to items in this accounting category unless overridden for a specific item.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
