import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ConnectSessionInputSchema,
  ConnectSessionReconnectInputSchema,
  ConnectSessionSchema,
} from '../components'

const t = initTRPC.create()

export const connectRouter = t.router({
  postConnectSessions: t.procedure
    .input(ConnectSessionInputSchema)
    .output(type({ data: ConnectSessionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectSessionsReconnect: t.procedure
    .input(ConnectSessionReconnectInputSchema)
    .output(type({ data: ConnectSessionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectSession: t.procedure.output(type({ data: ConnectSessionSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteConnectSession: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
