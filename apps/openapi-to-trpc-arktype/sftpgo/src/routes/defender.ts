import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ApiResponseSchema, DefenderEntrySchema } from '../components'

const t = initTRPC.create()

export const defenderRouter = t.router({
  getDefenderHosts: t.procedure.output(type(DefenderEntrySchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDefenderHostsId: t.procedure
    .input(type({ id: 'string' }))
    .output(DefenderEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDefenderHostsId: t.procedure
    .input(type({ id: 'string' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
