import { t, type UnwrapSchema } from 'elysia'
import {
  ForceReplySchema,
  InlineKeyboardMarkupSchema,
  MessageSchema,
  MessageEntitySchema,
  ReplyKeyboardMarkupSchema,
  ReplyKeyboardRemoveSchema,
} from '../../components/schemas'

export const SendpollModel = {
  postSendPollBody: t.Object({
    allow_sending_without_reply: t.Optional(
      t.Boolean({
        description:
          'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
      }),
    ),
    allows_multiple_answers: t.Optional(
      t.Boolean({
        description:
          'True, if the poll allows multiple answers, ignored for polls in quiz mode, defaults to *False*',
      }),
    ),
    chat_id: t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
      description:
        'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
    }),
    close_date: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "Point in time (Unix timestamp) when the poll will be automatically closed. Must be at least 5 and no more than 600 seconds in the future. Can't be used together with *open\\_period*.",
      }),
    ),
    correct_option_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          '0-based identifier of the correct answer option, required for polls in quiz mode',
      }),
    ),
    disable_notification: t.Optional(
      t.Boolean({
        description:
          'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
      }),
    ),
    explanation: t.Optional(
      t.String({
        description:
          'Text that is shown when a user chooses an incorrect answer or taps on the lamp icon in a quiz-style poll, 0-200 characters with at most 2 line feeds after entities parsing',
      }),
    ),
    explanation_entities: t.Optional(
      t.Array(MessageEntitySchema, {
        description:
          'List of special entities that appear in the poll explanation, which can be specified instead of *parse\\_mode*',
      }),
    ),
    explanation_parse_mode: t.Optional(
      t.String({
        description:
          'Mode for parsing entities in the explanation. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
      }),
    ),
    is_anonymous: t.Optional(
      t.Boolean({ description: 'True, if the poll needs to be anonymous, defaults to *True*' }),
    ),
    is_closed: t.Optional(
      t.Boolean({
        description:
          'Pass *True*, if the poll needs to be immediately closed. This can be useful for poll preview.',
      }),
    ),
    open_period: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "Amount of time in seconds the poll will be active after creation, 5-600. Can't be used together with *close\\_date*.",
      }),
    ),
    options: t.Array(t.String(), {
      description: 'A JSON-serialized list of answer options, 2-10 strings 1-100 characters each',
    }),
    question: t.String({ description: 'Poll question, 1-300 characters' }),
    reply_markup: t.Optional(
      t.Union(
        [
          InlineKeyboardMarkupSchema,
          ReplyKeyboardMarkupSchema,
          ReplyKeyboardRemoveSchema,
          ForceReplySchema,
        ],
        {
          description:
            'Additional interface options. A JSON-serialized object for an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating), [custom reply keyboard](https://core.telegram.org/bots#keyboards), instructions to remove reply keyboard or to force a reply from the user.',
        },
      ),
    ),
    reply_to_message_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'If the message is a reply, ID of the original message',
      }),
    ),
    type: t.Optional(
      t.String({ description: 'Poll type, “quiz” or “regular”, defaults to “regular”' }),
    ),
  }),
  postSendPollResponse200: t.Object({ ok: t.Boolean({ default: true }), result: MessageSchema }),
} as const

export type SendpollModel = {
  [k in keyof typeof SendpollModel]: UnwrapSchema<(typeof SendpollModel)[k]>
}
