import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const qrCodeHandler = new Hono().post(
  '/qr-code',
  sValidator(
    'form',
    type({
      'bg-color?': type('string').describe('The QR code background color'),
      content: type('string').describe(
        'The content to encode into the QR code (e.g. a URL or a phone number)',
      ),
      'fg-color?': type('string').describe('The QR code foreground color'),
      'height?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The height of the QR code (in px)'),
      'width?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The width of the QR code (in px)'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
