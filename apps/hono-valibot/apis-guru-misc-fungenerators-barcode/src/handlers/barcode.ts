import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const barcodeHandler = new Hono()
  .post(
    '/barcode/decode',
    sValidator(
      'form',
      v.object({
        barimage: v.pipe(
          v.file(),
          v.description('Barcode image to decode and get the content value'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/barcode/decode/types', (c) => { throw new Error('Not implemented') })
  .get(
    '/barcode/encode',
    sValidator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/barcode/encode/types', (c) => { throw new Error('Not implemented') })
