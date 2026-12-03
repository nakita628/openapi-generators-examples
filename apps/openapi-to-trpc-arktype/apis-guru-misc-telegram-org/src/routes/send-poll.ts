import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ForceReplySchema,
  InlineKeyboardMarkupSchema,
  MessageEntitySchema,
  MessageSchema,
  ReplyKeyboardMarkupSchema,
  ReplyKeyboardRemoveSchema,
} from '../components'

const t = initTRPC.create()

export const sendPollRouter = t.router({
  postSendPoll: t.procedure
    .input(
      type({
        'allow_sending_without_reply?': type('boolean').describe(
          'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
        ),
        'allows_multiple_answers?': type('boolean').describe(
          'True, if the poll allows multiple answers, ignored for polls in quiz mode, defaults to *False*',
        ),
        chat_id: type('number.integer | string').describe(
          'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        ),
        'close_date?': type('number.integer').describe(
          "Point in time (Unix timestamp) when the poll will be automatically closed. Must be at least 5 and no more than 600 seconds in the future. Can't be used together with *open\\_period*.",
        ),
        'correct_option_id?': type('number.integer').describe(
          '0-based identifier of the correct answer option, required for polls in quiz mode',
        ),
        'disable_notification?': type('boolean').describe(
          'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
        ),
        'explanation?': type('string').describe(
          'Text that is shown when a user chooses an incorrect answer or taps on the lamp icon in a quiz-style poll, 0-200 characters with at most 2 line feeds after entities parsing',
        ),
        'explanation_entities?': type(MessageEntitySchema)
          .array()
          .describe(
            'List of special entities that appear in the poll explanation, which can be specified instead of *parse\\_mode*',
          ),
        'explanation_parse_mode?': type('string').describe(
          'Mode for parsing entities in the explanation. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
        ),
        'is_anonymous?': type('boolean').describe(
          'True, if the poll needs to be anonymous, defaults to *True*',
        ),
        'is_closed?': type('boolean').describe(
          'Pass *True*, if the poll needs to be immediately closed. This can be useful for poll preview.',
        ),
        'open_period?': type('number.integer').describe(
          "Amount of time in seconds the poll will be active after creation, 5-600. Can't be used together with *close\\_date*.",
        ),
        options: type('string[]').describe(
          'A JSON-serialized list of answer options, 2-10 strings 1-100 characters each',
        ),
        question: type('string').describe('Poll question, 1-300 characters'),
        'reply_markup?': type(
          type(type(InlineKeyboardMarkupSchema).or(ReplyKeyboardMarkupSchema)).or(
            ReplyKeyboardRemoveSchema,
          ),
        )
          .or(ForceReplySchema)
          .describe(
            'Additional interface options. A JSON-serialized object for an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating), [custom reply keyboard](https://core.telegram.org/bots#keyboards), instructions to remove reply keyboard or to force a reply from the user.',
          ),
        'reply_to_message_id?': type('number.integer').describe(
          'If the message is a reply, ID of the original message',
        ),
        'type?': type('string').describe('Poll type, “quiz” or “regular”, defaults to “regular”'),
      }),
    )
    .output(type({ ok: 'boolean', result: MessageSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
