import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const qrHandler = new Hono()
  .get(
    '/qr',
    sValidator(
      'query',
      type({
        'text?': 'string',
        'width?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'height?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'format?': 'string',
        'margin?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/qr',
    sValidator(
      'json',
      type({
        'format?': type('string').describe(
          "The output format of the QR code, e.g., 'png' or 'svg'.",
        ),
        'height?': type('number.integer').describe('The height of the QR code in pixels.'),
        'margin?': type('number.integer').describe('The margin around the QR code in pixels.'),
        'text?': type('string').describe('The text to be encoded in the QR code.'),
        'width?': type('number.integer').describe('The width of the QR code in pixels.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
