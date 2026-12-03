import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const qrCodeHandler = new Hono().post(
  '/qr-code',
  sValidator(
    'form',
    z.object({
      'bg-color': z
        .string()
        .default('#ffffff')
        .meta({ description: 'The QR code background color' })
        .exactOptional(),
      content: z
        .string()
        .meta({
          description: 'The content to encode into the QR code (e.g. a URL or a phone number)',
        }),
      'fg-color': z
        .string()
        .default('#000000')
        .meta({ description: 'The QR code foreground color' })
        .exactOptional(),
      height: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(256)
        .meta({ description: 'The height of the QR code (in px)' })
        .exactOptional(),
      width: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(256)
        .meta({ description: 'The width of the QR code (in px)' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
