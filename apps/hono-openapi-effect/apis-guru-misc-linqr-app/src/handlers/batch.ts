import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          'application/gzip': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
          },
          'application/zip': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
          },
        },
        description: 'Return an images bundle',
      },
      '422': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
          },
        },
        description: 'Validation Error',
      },
      '424': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(GenericErrorSchema)) },
        },
        description: 'Embedded image download error',
      },
      '500': {
        content: {
          'text/plain': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Literal('Internal Server Error'))),
          },
        },
        description: 'Internal Server Error',
      },
    },
    security: [{ Byvalue: [] }, { RapidAPI: [] }],
    summary: 'QR Code Batch',
    tags: ['Multiple QR Codes'],
  }),
  validator('json', Schema.toStandardSchemaV1(AutoQRCodeBatchSchema)),
  (c) => { throw new Error('Not implemented') },
)
