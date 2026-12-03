import { t, type UnwrapSchema } from 'elysia'

export const DeletechatstickersetModel = {
  postDeleteChatStickerSetBody: t.Object({
    chat_id: t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
      description:
        'Unique identifier for the target chat or username of the target supergroup (in the format `@supergroupusername`)',
    }),
  }),
  postDeleteChatStickerSetResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Boolean({ default: true }),
  }),
} as const

export type DeletechatstickersetModel = {
  [k in keyof typeof DeletechatstickersetModel]: UnwrapSchema<(typeof DeletechatstickersetModel)[k]>
}
