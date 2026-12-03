import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ForceReplySchema,
  InlineKeyboardMarkupSchema,
  MessageSchema,
  ReplyKeyboardMarkupSchema,
  ReplyKeyboardRemoveSchema,
} from '../components'

const t = initTRPC.create()

export const sendContactRouter = t.router({
  postSendContact: t.procedure
    .input(
      type({
        'allow_sending_without_reply?': type('boolean').describe(
          'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
        ),
        chat_id: type('number.integer | string').describe(
          'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        ),
        'disable_notification?': type('boolean').describe(
          'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
        ),
        first_name: type('string').describe("Contact's first name"),
        'last_name?': type('string').describe("Contact's last name"),
        phone_number: type('string').describe("Contact's phone number"),
        'reply_markup?': type(
          type(type(InlineKeyboardMarkupSchema).or(ReplyKeyboardMarkupSchema)).or(
            ReplyKeyboardRemoveSchema,
          ),
        )
          .or(ForceReplySchema)
          .describe(
            'Additional interface options. A JSON-serialized object for an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating), [custom reply keyboard](https://core.telegram.org/bots#keyboards), instructions to remove keyboard or to force a reply from the user.',
          ),
        'reply_to_message_id?': type('number.integer').describe(
          'If the message is a reply, ID of the original message',
        ),
        'vcard?': type('string').describe(
          'Additional data about the contact in the form of a [vCard](https://en.wikipedia.org/wiki/VCard), 0-2048 bytes',
        ),
      }),
    )
    .output(type({ ok: 'boolean', result: MessageSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
