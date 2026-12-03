import { t, type UnwrapSchema } from 'elysia'

export const SetchatstickersetModel = {
  postSetChatStickerSetBody: t.Object({
    chat_id: t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
      description:
        'Unique identifier for the target chat or username of the target supergroup (in the format `@supergroupusername`)',
    }),
    sticker_set_name: t.String({
      description: 'Name of the sticker set to be set as the group sticker set',
    }),
  }),
  postSetChatStickerSetResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Boolean({ default: true }),
  }),
} as const

export type SetchatstickersetModel = {
  [k in keyof typeof SetchatstickersetModel]: UnwrapSchema<(typeof SetchatstickersetModel)[k]>
}
