import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { JSONWebTokenSchema } from '../components'

const t = initTRPC.create()

export const getTokenRouter = t.router({
  getGetToken: t.procedure
    .input(type({ apiID: 'string', apiKey: 'string' }))
    .output(JSONWebTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGetToken: t.procedure
    .input(type({ apiID: 'string', apiKey: 'string' }))
    .output(JSONWebTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
