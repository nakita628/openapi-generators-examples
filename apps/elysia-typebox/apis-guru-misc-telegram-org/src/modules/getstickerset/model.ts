import { t, type UnwrapSchema } from 'elysia'
import { StickerSetSchema } from '../../components/schemas'

export const GetstickersetModel = {
  postGetStickerSetBody: t.Object({ name: t.String({ description: 'Name of the sticker set' }) }),
  postGetStickerSetResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: StickerSetSchema,
  }),
} as const

export type GetstickersetModel = {
  [k in keyof typeof GetstickersetModel]: UnwrapSchema<(typeof GetstickersetModel)[k]>
}
