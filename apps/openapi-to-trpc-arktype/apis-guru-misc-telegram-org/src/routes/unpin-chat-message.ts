import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const unpinChatMessageRouter = t.router({
  postUnpinChatMessage: t.procedure
    .input(
      type({
        chat_id: type('number.integer | string').describe(
          'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        ),
        'message_id?': type('number.integer').describe(
          'Identifier of a message to unpin. If not specified, the most recent pinned message (by sending date) will be unpinned.',
        ),
      }),
    )
    .output(type({ ok: 'boolean', result: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
