import { t, type UnwrapSchema } from 'elysia'

export const DeletestickerfromsetModel = {
  postDeleteStickerFromSetBody: t.Object({
    sticker: t.String({ description: 'File identifier of the sticker' }),
  }),
  postDeleteStickerFromSetResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Boolean({ default: true }),
  }),
} as const

export type DeletestickerfromsetModel = {
  [k in keyof typeof DeletestickerfromsetModel]: UnwrapSchema<(typeof DeletestickerfromsetModel)[k]>
}
