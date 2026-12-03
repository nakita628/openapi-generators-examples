import { t, type UnwrapSchema } from 'elysia'

export const BarcodeModel = {
  postBarcodeDecodeBody: t.Object({
    barimage: t.File({ description: 'Barcode image to decode and get the content value' }),
  }),
  getBarcodeEncodeQuery: t.Object({
    number: t.String(),
    barcodeformat: t.Optional(t.String()),
    outputformat: t.Optional(t.String()),
    widthfactor: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
    totalheight: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
  }),
} as const

export type BarcodeModel = {
  [k in keyof typeof BarcodeModel]: UnwrapSchema<(typeof BarcodeModel)[k]>
}
