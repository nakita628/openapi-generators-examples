import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetCategoryResponseSchema, ListCategoriesResponseSchema } from '../components'

const t = initTRPC.create()

export const categoriesRouter = t.router({
  getCategories: t.procedure
    .input(type({ 'filter[parent]?': 'string' }))
    .output(ListCategoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesId: t.procedure
    .input(type({ id: 'string' }))
    .output(GetCategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
