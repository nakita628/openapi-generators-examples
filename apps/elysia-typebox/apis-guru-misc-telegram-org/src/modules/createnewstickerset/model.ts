import { t, type UnwrapSchema } from 'elysia'
import { MaskPositionSchema } from '../../components/schemas'

export const CreatenewstickersetModel = {
  postCreateNewStickerSetBody: t.Form({
    contains_masks: t.Optional(
      t.BooleanString({ description: 'Pass *True*, if a set of mask stickers should be created' }),
    ),
    emojis: t.String({ description: 'One or more emoji corresponding to the sticker' }),
    mask_position: t.Optional(MaskPositionSchema),
    name: t.String({
      description:
        "Short name of sticker set, to be used in `t.me/addstickers/` URLs (e.g., *animals*). Can contain only english letters, digits and underscores. Must begin with a letter, can't contain consecutive underscores and must end in *“\\_by\\_<bot username>”*. *<bot\\_username>* is case insensitive. 1-64 characters.",
    }),
    png_sticker: t.Optional(
      t.Union([t.Unknown(), t.String()], {
        description:
          '**PNG** image with the sticker, must be up to 512 kilobytes in size, dimensions must not exceed 512px, and either width or height must be exactly 512px. Pass a *file\\_id* as a String to send a file that already exists on the Telegram servers, pass an HTTP URL as a String for Telegram to get a file from the Internet, or upload a new one using multipart/form-data. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
      }),
    ),
    tgs_sticker: t.Optional(t.Unknown()),
    title: t.String({ description: 'Sticker set title, 1-64 characters' }),
    user_id: t.Integer({
      maximum: 9007199254740991,
      description: 'User identifier of created sticker set owner',
    }),
  }),
  postCreateNewStickerSetResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Boolean({ default: true }),
  }),
} as const

export type CreatenewstickersetModel = {
  [k in keyof typeof CreatenewstickersetModel]: UnwrapSchema<(typeof CreatenewstickersetModel)[k]>
}
