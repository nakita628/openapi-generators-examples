import { t, type UnwrapSchema } from 'elysia'

export const SetstickersetthumbModel = {
  postSetStickerSetThumbBody: t.Form({
    name: t.String({ description: 'Sticker set name' }),
    thumb: t.Optional(
      t.Union([t.Unknown(), t.String()], {
        description:
          "A **PNG** image with the thumbnail, must be up to 128 kilobytes in size and have width and height exactly 100px, or a **TGS** animation with the thumbnail up to 32 kilobytes in size; see [](https://core.telegram.org/animated_stickers#technical-requirements)[https://core.telegram.org/animated\\_stickers#technical-requirements](https://core.telegram.org/animated_stickers#technical-requirements) for animated sticker technical requirements. Pass a *file\\_id* as a String to send a file that already exists on the Telegram servers, pass an HTTP URL as a String for Telegram to get a file from the Internet, or upload a new one using multipart/form-data. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files). Animated sticker set thumbnail can't be uploaded via HTTP URL.",
      }),
    ),
    user_id: t.Integer({
      maximum: 9007199254740991,
      description: 'User identifier of the sticker set owner',
    }),
  }),
  postSetStickerSetThumbResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Boolean({ default: true }),
  }),
} as const

export type SetstickersetthumbModel = {
  [k in keyof typeof SetstickersetthumbModel]: UnwrapSchema<(typeof SetstickersetthumbModel)[k]>
}
