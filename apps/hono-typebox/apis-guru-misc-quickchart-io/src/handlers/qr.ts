import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const qrHandler = new Hono()
  .get(
    '/qr',
    tbValidator(
      'query',
      Type.Object({
        text: Type.Optional(Type.String()),
        width: Type.Optional(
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
        height: Type.Optional(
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
        format: Type.Optional(Type.String()),
        margin: Type.Optional(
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
  .post(
    '/qr',
    tbValidator(
      'json',
      Type.Object({
        format: Type.Optional(
          Type.String({ description: "The output format of the QR code, e.g., 'png' or 'svg'." }),
        ),
        height: Type.Optional(
          Type.Integer({ description: 'The height of the QR code in pixels.' }),
        ),
        margin: Type.Optional(
          Type.Integer({ description: 'The margin around the QR code in pixels.' }),
        ),
        text: Type.Optional(Type.String({ description: 'The text to be encoded in the QR code.' })),
        width: Type.Optional(Type.Integer({ description: 'The width of the QR code in pixels.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
