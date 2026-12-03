import { t, type UnwrapSchema } from 'elysia'

export const SetstickerpositioninsetModel = {
  postSetStickerPositionInSetBody: t.Object({
    position: t.Integer({
      maximum: 9007199254740991,
      description: 'New sticker position in the set, zero-based',
    }),
    sticker: t.String({ description: 'File identifier of the sticker' }),
  }),
  postSetStickerPositionInSetResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Boolean({ default: true }),
  }),
} as const

export type SetstickerpositioninsetModel = {
  [k in keyof typeof SetstickerpositioninsetModel]: UnwrapSchema<
    (typeof SetstickerpositioninsetModel)[k]
  >
}
