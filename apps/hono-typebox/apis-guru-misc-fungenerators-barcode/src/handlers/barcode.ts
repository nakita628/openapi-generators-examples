import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const barcodeHandler = new Hono()
  .post(
    '/barcode/decode',
    tbValidator(
      'form',
      Type.Object({
        barimage: Type.String({ description: 'Barcode image to decode and get the content value' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/barcode/decode/types', (c) => { throw new Error('Not implemented') })
  .get(
    '/barcode/encode',
    tbValidator(
      'query',
      Type.Object({
        number: Type.String(),
        barcodeformat: Type.Optional(Type.String()),
        outputformat: Type.Optional(Type.String()),
        widthfactor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        totalheight: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/barcode/encode/types', (c) => { throw new Error('Not implemented') })
