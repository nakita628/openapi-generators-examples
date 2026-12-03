import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const barcodeHandler = new Hono()
  .post(
    '/barcode/decode',
    sValidator(
      'form',
      z.object({
        barimage: z
          .file()
          .meta({ description: 'Barcode image to decode and get the content value' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/barcode/decode/types', (c) => { throw new Error('Not implemented') })
  .get(
    '/barcode/encode',
    sValidator(
      'query',
      z.object({
        number: z.string(),
        barcodeformat: z.string().exactOptional(),
        outputformat: z.string().exactOptional(),
        widthfactor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        totalheight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/barcode/encode/types', (c) => { throw new Error('Not implemented') })
