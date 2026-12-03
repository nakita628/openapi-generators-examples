import { t, type UnwrapSchema } from 'elysia'

export const DeletechatphotoModel = {
  postDeleteChatPhotoBody: t.Object({
    chat_id: t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
      description:
        'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
    }),
  }),
  postDeleteChatPhotoResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Boolean({ default: true }),
  }),
} as const

export type DeletechatphotoModel = {
  [k in keyof typeof DeletechatphotoModel]: UnwrapSchema<(typeof DeletechatphotoModel)[k]>
}
