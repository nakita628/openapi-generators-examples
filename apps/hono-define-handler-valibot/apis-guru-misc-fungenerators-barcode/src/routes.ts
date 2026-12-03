import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const XFungeneratorsApiSecretSecurityScheme = {
  in: 'header',
  name: 'X-Fungenerators-Api-Secret',
  type: 'apiKey',
}

export const postBarcodeDecodeHandler = defineHandler({
  form: v.object({
    barimage: v.pipe(v.file(), v.description('Barcode image to decode and get the content value')),
  }),
})

export const getBarcodeDecodeTypesHandler = defineHandler({})

export const getBarcodeEncodeHandler = defineHandler({
  query: v.object({
    number: v.string(),
    barcodeformat: v.optional(v.string()),
    outputformat: v.optional(v.string()),
    widthfactor: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    totalheight: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
})

export const getBarcodeEncodeTypesHandler = defineHandler({})
