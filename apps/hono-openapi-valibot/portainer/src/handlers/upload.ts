import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
  validator('param', v.object({ certificate: v.picklist(['ca', 'cert', 'key']) })),
  validator(
    'form',
    v.object({
      folder: v.pipe(
        v.string(),
        v.description('Folder where the TLS file will be stored. Will be created if not existing'),
      ),
      file: v.pipe(v.file(), v.description('The file to upload')),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
