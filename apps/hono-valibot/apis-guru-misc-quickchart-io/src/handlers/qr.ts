import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const qrHandler = new Hono()
  .get(
    '/qr',
    sValidator(
      'query',
      v.partial(
        v.object({
          text: v.string(),
          width: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          height: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          format: v.string(),
          margin: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/qr',
    sValidator(
      'json',
      v.partial(
        v.object({
          format: v.pipe(
            v.string(),
            v.description("The output format of the QR code, e.g., 'png' or 'svg'."),
          ),
          height: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The height of the QR code in pixels.'),
          ),
          margin: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The margin around the QR code in pixels.'),
          ),
          text: v.pipe(v.string(), v.description('The text to be encoded in the QR code.')),
          width: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The width of the QR code in pixels.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
