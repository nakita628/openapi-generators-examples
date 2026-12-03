import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CategorySchema, KeywordSchema } from '../components'

const t = initTRPC.create()

export const categoriesRouter = t.router({
  getCategories: t.procedure
    .input(type({ 'expand?': 'string' }))
    .output(
      type({
        categories: type(CategorySchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCategoriesKeywords: t.procedure
    .input(type({ 'expand?': 'string' }))
    .output(KeywordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCategoriesKeywordsIdKeyword: t.procedure
    .input(type({ id_keyword: 'number.integer', 'expand?': 'string' }))
    .output(KeywordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
