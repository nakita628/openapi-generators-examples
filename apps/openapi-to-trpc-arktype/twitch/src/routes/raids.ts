import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StartARaidResponseSchema } from '../components'

const t = initTRPC.create()

export const raidsRouter = t.router({
  postRaids: t.procedure
    .input(type({ 'from_broadcaster_id?': 'string', 'to_broadcaster_id?': 'string' }))
    .output(StartARaidResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRaids: t.procedure.input(type({ broadcaster_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
