import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InlineKeyboardMarkupSchema, PollSchema } from '../components'

const t = initTRPC.create()

export const stopPollRouter = t.router({
  postStopPoll: t.procedure
    .input(
      type({
        chat_id: type('number.integer | string').describe(
          'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        ),
        message_id: type('number.integer').describe(
          'Identifier of the original message with the poll',
        ),
        'reply_markup?': InlineKeyboardMarkupSchema,
      }),
    )
    .output(type({ ok: 'boolean', result: PollSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
