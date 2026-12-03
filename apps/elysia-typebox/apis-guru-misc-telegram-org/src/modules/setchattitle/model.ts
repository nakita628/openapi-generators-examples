import { t, type UnwrapSchema } from 'elysia'

export const SetchattitleModel = {
  postSetChatTitleBody: t.Object({
    chat_id: t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
      description:
        'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
    }),
    title: t.String({ description: 'New chat title, 1-255 characters' }),
  }),
  postSetChatTitleResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Boolean({ default: true }),
  }),
} as const

export type SetchattitleModel = {
  [k in keyof typeof SetchattitleModel]: UnwrapSchema<(typeof SetchattitleModel)[k]>
}
