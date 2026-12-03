import { t, type UnwrapSchema } from 'elysia'
import { MaskPositionSchema } from '../../components/schemas'

export const AddstickertosetModel = {
  postAddStickerToSetBody: t.Form({
    emojis: t.String({ description: 'One or more emoji corresponding to the sticker' }),
    mask_position: t.Optional(MaskPositionSchema),
    name: t.String({ description: 'Sticker set name' }),
    png_sticker: t.Optional(
      t.Union([t.Unknown(), t.String()], {
        description:
          '**PNG** image with the sticker, must be up to 512 kilobytes in size, dimensions must not exceed 512px, and either width or height must be exactly 512px. Pass a *file\\_id* as a String to send a file that already exists on the Telegram servers, pass an HTTP URL as a String for Telegram to get a file from the Internet, or upload a new one using multipart/form-data. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
      }),
    ),
    tgs_sticker: t.Optional(t.Unknown()),
    user_id: t.Integer({
      maximum: 9007199254740991,
      description: 'User identifier of sticker set owner',
    }),
  }),
  postAddStickerToSetResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Boolean({ default: true }),
  }),
} as const

export type AddstickertosetModel = {
  [k in keyof typeof AddstickertosetModel]: UnwrapSchema<(typeof AddstickertosetModel)[k]>
}
