import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { APIErrorSchema } from '../components'

export const qrCodeHandler = new Hono().post(
  '/qr-code',
  describeRoute({
    deprecated: false,
    description: 'Generate a QR code as a PNG image',
    operationId: 'QRCode',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type('File')) } },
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
