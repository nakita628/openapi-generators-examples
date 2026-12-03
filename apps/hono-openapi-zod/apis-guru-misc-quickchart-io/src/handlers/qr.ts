import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const qrHandler = new Hono()
  .get(
    '/qr',
    describeRoute({
      description: 'Generate a QR code based on the provided parameters.',
      responses: {
        '200': {
          content: {
            'image/png': { schema: resolver(z.file()) },
            'image/svg+xml': { schema: resolver(z.file()) },
          },
          description: 'A generated QR code image.',
        },
      },
      summary: 'Generate a QR code (GET)',
    }),
    validator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        format: z.string().exactOptional(),
        margin: z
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
  .post(
    '/qr',
    describeRoute({
      description: 'Generate a QR code based on the provided configuration in the request body.',
      responses: {
        '200': {
          content: {
            'image/png': { schema: resolver(z.file()) },
            'image/svg+xml': { schema: resolver(z.file()) },
          },
          description: 'A generated QR code image.',
        },
      },
      summary: 'Generate a QR code (POST)',
    }),
    validator(
      'json',
      z.object({
        format: z
          .string()
          .meta({ description: "The output format of the QR code, e.g., 'png' or 'svg'." })
          .exactOptional(),
        height: z
          .int()
          .meta({ description: 'The height of the QR code in pixels.' })
          .exactOptional(),
        margin: z
          .int()
          .meta({ description: 'The margin around the QR code in pixels.' })
          .exactOptional(),
        text: z
          .string()
          .meta({ description: 'The text to be encoded in the QR code.' })
          .exactOptional(),
        width: z.int().meta({ description: 'The width of the QR code in pixels.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
