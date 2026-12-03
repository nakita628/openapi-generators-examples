import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DiscordMessageRequestSchema } from '../components'

const t = initTRPC.create()

export const discordRouter = t.router({
  getDiscord: t.procedure
    .input(type({ channel: 'string', 'message?': 'string', 'base64_message?': 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDiscord: t.procedure
    .input(DiscordMessageRequestSchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
