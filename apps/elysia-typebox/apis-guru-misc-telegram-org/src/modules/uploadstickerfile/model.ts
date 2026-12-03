import { t, type UnwrapSchema } from 'elysia'
import { FileSchema } from '../../components/schemas'

export const UploadstickerfileModel = {
  postUploadStickerFileBody: t.Form({
    png_sticker: t.Unknown(),
    user_id: t.Integer({
      maximum: 9007199254740991,
      description: 'User identifier of sticker file owner',
    }),
  }),
  postUploadStickerFileResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: FileSchema,
  }),
} as const

export type UploadstickerfileModel = {
  [k in keyof typeof UploadstickerfileModel]: UnwrapSchema<(typeof UploadstickerfileModel)[k]>
}
