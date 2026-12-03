import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const setChatDescriptionRouter = t.router({
  postSetChatDescription: t.procedure
    .input(
      type({
        chat_id: type('number.integer | string').describe(
          'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        ),
        'description?': type('string').describe('New chat description, 0-255 characters'),
      }),
    )
    .output(type({ ok: 'boolean', result: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
