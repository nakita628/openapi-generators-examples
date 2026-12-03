import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AutoQRCodeBatchSchema, GenericErrorSchema, HTTPValidationErrorSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const batchHandler = new Hono().post(
  '/batch/qrcode',
  describeRoute({
    description:
      'This endpoint allows you to generate an archive containing multiple QR Codes with a single request. The endpoint response is the archive containing the generated image files and `items.json` file which is a record of the specifications of each of the files in the archive.',
    operationId: 'qrCodeBatch_batch_qrcode_post',
    responses: {
      '200': {
        content: {
          'application/gzip': { schema: resolver(toStandardSchemaV1(Type.String())) },
          'application/zip': { schema: resolver(toStandardSchemaV1(Type.String())) },
        },
        description: 'Return an images bundle',
      },
      '422': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
        },
        description: 'Validation Error',
      },
      '424': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
        },
        description: 'Embedded image download error',
      },
      '500': {
        content: {
          'text/plain': {
            schema: resolver(toStandardSchemaV1(Type.Literal('Internal Server Error'))),
          },
        },
        description: 'Internal Server Error',
      },
    },
    security: [{ Byvalue: [] }, { RapidAPI: [] }],
    summary: 'QR Code Batch',
    tags: ['Multiple QR Codes'],
  }),
  validator('json', toStandardSchemaV1(AutoQRCodeBatchSchema)),
  (c) => { throw new Error('Not implemented') },
)
