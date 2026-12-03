import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TwilioMessageRequestSchema } from '../components'

const t = initTRPC.create()

export const twilioRouter = t.router({
  getTwilio: t.procedure
    .input(type({ to: 'string', 'message?': 'string', 'base64_message?': 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTwilio: t.procedure
    .input(TwilioMessageRequestSchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
