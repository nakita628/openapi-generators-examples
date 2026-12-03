import { t, type UnwrapSchema } from 'elysia'

export const QrModel = {
  getQrQuery: t.Object({
    text: t.Optional(t.String()),
    width: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    height: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    format: t.Optional(t.String()),
    margin: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  postQrBody: t.Object({
    format: t.Optional(
      t.String({ description: "The output format of the QR code, e.g., 'png' or 'svg'." }),
    ),
    height: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The height of the QR code in pixels.' }),
    ),
    margin: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The margin around the QR code in pixels.',
      }),
    ),
    text: t.Optional(t.String({ description: 'The text to be encoded in the QR code.' })),
    width: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The width of the QR code in pixels.' }),
    ),
  }),
} as const

export type QrModel = { [k in keyof typeof QrModel]: UnwrapSchema<(typeof QrModel)[k]> }
