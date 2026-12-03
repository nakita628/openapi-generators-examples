import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const barcodeHandler = new Hono()
  .post(
    '/barcode/decode',
    sValidator(
      'form',
      type({
        barimage: type('File').describe('Barcode image to decode and get the content value'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/barcode/decode/types', (c) => { throw new Error('Not implemented') })
  .get(
    '/barcode/encode',
    sValidator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/barcode/encode/types', (c) => { throw new Error('Not implemented') })
