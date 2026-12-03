import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { AutoQRCodeBatchSchema, GenericErrorSchema, HTTPValidationErrorSchema } from '../components'

export const batchHandler = new Hono().post(
  '/batch/qrcode',
  describeRoute({
    description:
      'This endpoint allows you to generate an archive containing multiple QR Codes with a single request. The endpoint response is the archive containing the generated image files and `items.json` file which is a record of the specifications of each of the files in the archive.',
    operationId: 'qrCodeBatch_batch_qrcode_post',
    responses: {
      '200': {
        content: {
          'application/gzip': { schema: resolver(type('File')) },
          'application/zip': { schema: resolver(type('File')) },
        },
        description: 'Return an images bundle',
      },
      '422': {
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        description: 'Validation Error',
      },
      '424': {
        content: { 'application/json': { schema: resolver(GenericErrorSchema) } },
        description: 'Embedded image download error',
      },
      '500': {
        content: { 'text/plain': { schema: resolver(type("'Internal Server Error'")) } },
        description: 'Internal Server Error',
      },
    },
    security: [{ Byvalue: [] }, { RapidAPI: [] }],
    summary: 'QR Code Batch',
    tags: ['Multiple QR Codes'],
  }),
  validator('json', AutoQRCodeBatchSchema),
  (c) => { throw new Error('Not implemented') },
)
