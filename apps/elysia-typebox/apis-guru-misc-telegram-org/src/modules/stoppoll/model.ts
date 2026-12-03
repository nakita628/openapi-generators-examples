import { t, type UnwrapSchema } from 'elysia'
import { InlineKeyboardMarkupSchema, PollSchema } from '../../components/schemas'

export const StoppollModel = {
  postStopPollBody: t.Object({
    chat_id: t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
      description:
        'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
    }),
    message_id: t.Integer({
      maximum: 9007199254740991,
      description: 'Identifier of the original message with the poll',
    }),
    reply_markup: t.Optional(InlineKeyboardMarkupSchema),
  }),
  postStopPollResponse200: t.Object({ ok: t.Boolean({ default: true }), result: PollSchema }),
} as const

export type StoppollModel = {
  [k in keyof typeof StoppollModel]: UnwrapSchema<(typeof StoppollModel)[k]>
}
