import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const qrCodeHandler = new Hono().post(
  '/qr-code',
  sValidator(
    'form',
    v.object({
      'bg-color': v.pipe(
        v.optional(v.string(), '#ffffff'),
        v.description('The QR code background color'),
      ),
      content: v.pipe(
        v.string(),
        v.description('The content to encode into the QR code (e.g. a URL or a phone number)'),
      ),
      'fg-color': v.pipe(
        v.optional(v.string(), '#000000'),
        v.description('The QR code foreground color'),
      ),
      height: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          '256',
        ),
        v.description('The height of the QR code (in px)'),
        v.metadata({ default: 256 }),
      ),
      width: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          '256',
        ),
        v.description('The width of the QR code (in px)'),
        v.metadata({ default: 256 }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
