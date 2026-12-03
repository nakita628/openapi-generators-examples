import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InlineKeyboardMarkupSchema, MessageEntitySchema, MessageSchema } from '../components'

const t = initTRPC.create()

export const editMessageTextRouter = t.router({
  postEditMessageText: t.procedure
    .input(
      type({
        'chat_id?': type('number.integer | string').describe(
          'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        ),
        'disable_web_page_preview?': type('boolean').describe(
          'Disables link previews for links in this message',
        ),
        'entities?': type(MessageEntitySchema)
          .array()
          .describe(
            'List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
          ),
        'inline_message_id?': type('string').describe(
          'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
        ),
        'message_id?': type('number.integer').describe(
          'Required if *inline\\_message\\_id* is not specified. Identifier of the message to edit',
        ),
        'parse_mode?': type('string').describe(
          'Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
        ),
        'reply_markup?': InlineKeyboardMarkupSchema,
        text: type('string').describe(
          'New text of the message, 1-4096 characters after entities parsing',
        ),
      }),
    )
    .output(type({ ok: 'boolean', result: type(MessageSchema).or('boolean') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
