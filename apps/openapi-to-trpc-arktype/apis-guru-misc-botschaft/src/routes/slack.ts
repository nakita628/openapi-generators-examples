import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SlackMessageRequestSchema } from '../components'

const t = initTRPC.create()

export const slackRouter = t.router({
  getSlack: t.procedure
    .input(type({ channel: 'string', 'message?': 'string', 'base64_message?': 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSlack: t.procedure
    .input(SlackMessageRequestSchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
