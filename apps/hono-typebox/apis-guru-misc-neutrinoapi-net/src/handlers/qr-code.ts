import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const qrCodeHandler = new Hono().post(
  '/qr-code',
  tbValidator(
    'form',
    Type.Object({
      'bg-color': Type.Optional(
        Type.String({ description: 'The QR code background color', default: '#ffffff' }),
      ),
      content: Type.String({
        description: 'The content to encode into the QR code (e.g. a URL or a phone number)',
      }),
      'fg-color': Type.Optional(
        Type.String({ description: 'The QR code foreground color', default: '#000000' }),
      ),
      height: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '256' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      width: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '256' }),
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
