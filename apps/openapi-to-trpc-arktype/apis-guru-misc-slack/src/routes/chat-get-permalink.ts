import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsChannelSchema, DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const chatGetPermalinkRouter = t.router({
  getChatGetPermalink: t.procedure
    .input(type({ token: 'string', channel: 'string', message_ts: 'string' }))
    .output(
      type({
        channel: DefsChannelSchema,
        ok: DefsOkTrueSchema,
        permalink: 'string.url',
        '+': 'reject',
      }).describe('Schema for successful response chat.getPermalink'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
