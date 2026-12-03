import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const qrHandler = new Hono()
  .get(
    '/qr',
    describeRoute({
      description: 'Generate a QR code based on the provided parameters.',
      responses: {
        '200': {
          content: {
            'image/png': { schema: resolver(v.file()) },
            'image/svg+xml': { schema: resolver(v.file()) },
          },
          description: 'A generated QR code image.',
        },
      },
      summary: 'Generate a QR code (GET)',
    }),
    validator(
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
    describeRoute({
      description: 'Generate a QR code based on the provided configuration in the request body.',
      responses: {
        '200': {
          content: {
            'image/png': { schema: resolver(v.file()) },
            'image/svg+xml': { schema: resolver(v.file()) },
          },
          description: 'A generated QR code image.',
        },
      },
      summary: 'Generate a QR code (POST)',
    }),
    validator(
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
