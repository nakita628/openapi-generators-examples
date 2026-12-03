import { t, type UnwrapSchema } from 'elysia'

export const SetchatphotoModel = {
  postSetChatPhotoBody: t.Form({
    chat_id: t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
      description:
        'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
    }),
    photo: t.Unknown(),
  }),
  postSetChatPhotoResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Boolean({ default: true }),
  }),
} as const

export type SetchatphotoModel = {
  [k in keyof typeof SetchatphotoModel]: UnwrapSchema<(typeof SetchatphotoModel)[k]>
}
