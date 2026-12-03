import { initTRPC, TRPCError } from '@trpc/server'
import { CategoriesGetRequestSchema, CategoriesGetResponseSchema } from '../components'

const t = initTRPC.create()

export const categoriesRouter = t.router({
  postCategoriesGet: t.procedure
    .input(CategoriesGetRequestSchema)
    .output(CategoriesGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
