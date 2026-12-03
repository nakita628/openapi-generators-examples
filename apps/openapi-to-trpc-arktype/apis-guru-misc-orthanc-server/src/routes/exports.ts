import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const exportsRouter = t.router({
  getExports: t.procedure
    .input(type({ 'limit?': 'number', 'since?': 'number' }))
    .output(type('unknown').describe('The list of exports'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExports: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
