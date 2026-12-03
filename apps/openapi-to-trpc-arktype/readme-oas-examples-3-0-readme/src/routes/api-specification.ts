import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const apiSpecificationRouter = t.router({
  getApiSpecification: t.procedure
    .input(
      type({
        'perPage?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSpecification: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiSpecificationId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiSpecificationId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
