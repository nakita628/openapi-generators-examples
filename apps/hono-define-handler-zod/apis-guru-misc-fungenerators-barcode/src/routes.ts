import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const XFungeneratorsApiSecretSecurityScheme = {
  in: 'header',
  name: 'X-Fungenerators-Api-Secret',
  type: 'apiKey',
}

export const postBarcodeDecodeHandler = defineHandler({
  form: z.object({
    barimage: z.file().meta({ description: 'Barcode image to decode and get the content value' }),
  }),
})

export const getBarcodeDecodeTypesHandler = defineHandler({})

export const getBarcodeEncodeHandler = defineHandler({
  query: z.object({
    number: z.string(),
    barcodeformat: z.string().exactOptional(),
    outputformat: z.string().exactOptional(),
    widthfactor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    totalheight: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getBarcodeEncodeTypesHandler = defineHandler({})
