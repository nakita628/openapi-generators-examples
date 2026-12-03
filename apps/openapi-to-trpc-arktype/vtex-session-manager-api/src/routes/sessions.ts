import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CreatenewsessionRequestSchema, EditsessionRequestSchema } from '../components'

const t = initTRPC.create()

export const sessionsRouter = t.router({
  getSessions: t.procedure.input(type({ items: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSessions: t.procedure.input(CreatenewsessionRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSessions: t.procedure.input(EditsessionRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
