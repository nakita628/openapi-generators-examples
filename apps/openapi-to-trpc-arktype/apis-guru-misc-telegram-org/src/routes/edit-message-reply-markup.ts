import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InlineKeyboardMarkupSchema, MessageSchema } from '../components'

const t = initTRPC.create()

export const editMessageReplyMarkupRouter = t.router({
  postEditMessageReplyMarkup: t.procedure
    .input(
      type({
        'chat_id?': type('number.integer | string').describe(
          'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        ),
        'inline_message_id?': type('string').describe(
          'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
        ),
        'message_id?': type('number.integer').describe(
          'Required if *inline\\_message\\_id* is not specified. Identifier of the message to edit',
        ),
        'reply_markup?': InlineKeyboardMarkupSchema,
      }),
    )
    .output(type({ ok: 'boolean', result: type(MessageSchema).or('boolean') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
