import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const XFungeneratorsApiSecretSecurityScheme = {
  in: 'header',
  name: 'X-Fungenerators-Api-Secret',
  type: 'apiKey',
}

export const postBarcodeDecodeHandler = defineHandler({
  form: {
    '~standard': type({
      barimage: type('File').describe('Barcode image to decode and get the content value'),
    })['~standard'],
  },
})

export const getBarcodeDecodeTypesHandler = defineHandler({})

export const getBarcodeEncodeHandler = defineHandler({
  query: {
    '~standard': type({
      number: 'string',
      'barcodeformat?': 'string',
      'outputformat?': 'string',
      'widthfactor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'totalheight?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getBarcodeEncodeTypesHandler = defineHandler({})
