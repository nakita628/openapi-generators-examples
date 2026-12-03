import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SnsMessageRequestSchema } from '../components'

const t = initTRPC.create()

export const snsRouter = t.router({
  getSns: t.procedure
    .input(type({ 'message?': 'string', 'base64_message?': 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSns: t.procedure
    .input(SnsMessageRequestSchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
