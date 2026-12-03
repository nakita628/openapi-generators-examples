import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EmojiSchema } from '../components'

const t = initTRPC.create()

export const emojiRouter = t.router({
  getEmoji: t.procedure
    .input(type({ 'locale?': 'string', 'spritesheets?': 'boolean' }))
    .output(EmojiSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
