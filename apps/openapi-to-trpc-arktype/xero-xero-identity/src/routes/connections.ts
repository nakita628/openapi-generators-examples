import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConnectionSchema } from '../components'

const t = initTRPC.create()

export const ConnectionsRouter = t.router({
  getConnections: t.procedure
    .input(type({ 'authEventId?': 'string.uuid' }))
    .output(type(ConnectionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectionsId: t.procedure.input(type({ id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
