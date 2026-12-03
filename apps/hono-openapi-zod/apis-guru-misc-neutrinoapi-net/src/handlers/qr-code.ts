import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { APIErrorSchema } from '../components'

export const qrCodeHandler = new Hono().post(
  '/qr-code',
  describeRoute({
    deprecated: false,
    description: 'Generate a QR code as a PNG image',
    operationId: 'QRCode',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(z.file().default('')) } },
        description: '',
        headers: {},
      },
      '400': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'Your API request has been rejected. Check error code for details',
      },
      '403': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'You have failed to authenticate',
      },
      '500': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'We messed up, sorry! Your request has caused a fatal exception',
      },
      default: {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'We messed up, sorry! Your request has caused an error',
      },
    },
    summary: 'QR Code',
    tags: ['Imaging'],
  }),
  validator(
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
