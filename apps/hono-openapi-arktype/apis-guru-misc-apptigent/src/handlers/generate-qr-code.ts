import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { InputQRCodeSchema, OutputStringSchema } from '../components'

export const generateQrCodeHandler = new Hono().post(
  '/GenerateQRCode',
  describeRoute({
    description: 'Generate a QR code image',
    operationId: 'GenerateQRCode',
    responses: {
      '200': { content: { 'image/png': { schema: resolver(type('File')) } }, description: 'OK' },
      '400': {
        content: { 'image/png': { schema: resolver(OutputStringSchema) } },
        description: 'ERROR',
      },
    },
    summary: 'Files - Generate QR code',
    tags: ['Files'],
  }),
  validator('json', InputQRCodeSchema),
  (c) => { throw new Error('Not implemented') },
)
