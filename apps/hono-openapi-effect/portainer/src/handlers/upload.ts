import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const uploadHandler = new Hono().post(
  '/upload/tls/:certificate',
  describeRoute({
    description:
      'Use this environment(endpoint) to upload TLS files.\n**Access policy**: administrator',
    operationId: 'UploadTLS',
    responses: {
      '204': { description: 'Success' },
      '400': { description: 'Invalid request' },
      '500': { description: 'Server error' },
    },
    security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    summary: 'Upload TLS files',
    tags: ['upload'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({ certificate: Schema.Literals(['ca', 'cert', 'key']) }),
    ),
  ),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        folder: Schema.String.annotate({
          description: 'Folder where the TLS file will be stored. Will be created if not existing',
        }),
        file: Schema.instanceOf(File).annotate({ description: 'The file to upload' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
