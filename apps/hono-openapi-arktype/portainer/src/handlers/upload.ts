import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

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
  validator('param', type({ certificate: "'ca' | 'cert' | 'key'" })),
  validator(
    'form',
    type({
      folder: type('string').describe(
        'Folder where the TLS file will be stored. Will be created if not existing',
      ),
      file: type('File').describe('The file to upload'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
