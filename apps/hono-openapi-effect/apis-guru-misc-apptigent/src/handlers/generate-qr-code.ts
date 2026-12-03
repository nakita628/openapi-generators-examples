import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputQRCodeSchema, OutputStringSchema } from '../components'

export const generateQrCodeHandler = new Hono().post(
  '/GenerateQRCode',
  describeRoute({
    description: 'Generate a QR code image',
    operationId: 'GenerateQRCode',
    responses: {
      '200': {
        content: {
          'image/png': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
        },
        description: 'OK',
      },
      '400': {
        content: {
          'image/png': { schema: resolver(Schema.toStandardSchemaV1(OutputStringSchema)) },
        },
        description: 'ERROR',
      },
    },
    summary: 'Files - Generate QR code',
    tags: ['Files'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputQRCodeSchema)),
  (c) => { throw new Error('Not implemented') },
)
