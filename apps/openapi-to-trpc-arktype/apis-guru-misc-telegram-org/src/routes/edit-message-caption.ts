import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InlineKeyboardMarkupSchema, MessageEntitySchema, MessageSchema } from '../components'

const t = initTRPC.create()

export const editMessageCaptionRouter = t.router({
  postEditMessageCaption: t.procedure
    .input(
      type({
        'caption?': type('string').describe(
          'New caption of the message, 0-1024 characters after entities parsing',
        ),
        'caption_entities?': type(MessageEntitySchema)
          .array()
          .describe(
            'List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
          ),
        'chat_id?': type('number.integer | string').describe(
          'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        ),
        'inline_message_id?': type('string').describe(
          'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
        ),
        'message_id?': type('number.integer').describe(
          'Required if *inline\\_message\\_id* is not specified. Identifier of the message to edit',
        ),
        'parse_mode?': type('string').describe(
          'Mode for parsing entities in the message caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
        ),
        'reply_markup?': InlineKeyboardMarkupSchema,
      }),
    )
    .output(type({ ok: 'boolean', result: type(MessageSchema).or('boolean') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
