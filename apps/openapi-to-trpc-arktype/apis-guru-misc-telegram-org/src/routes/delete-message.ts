import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const deleteMessageRouter = t.router({
  postDeleteMessage: t.procedure
    .input(
      type({
        chat_id: type('number.integer | string').describe(
          'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        ),
        message_id: type('number.integer').describe('Identifier of the message to delete'),
      }),
    )
    .output(type({ ok: 'boolean', result: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
