import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ridesPagePagePerPagePerPageRouter = t.router({
  getRidesPagePagePerPagePerPage: t.procedure
    .input(type({ page: 'number', per_page: 'number' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRidesPagePagePerPagePerPage: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
