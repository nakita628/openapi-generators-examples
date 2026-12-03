import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { FileSchema } from '../components'

export const reportsHandler = new Hono().get(
  '/reports/:reportId/files/:fileId',
  describeRoute({
    description:
      'Retrieves a report file by its report ID and file ID. This method supports media download.',
    operationId: 'dfareporting.files.get',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(FileSchema) } },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/dfareporting'],
        Oauth2c: ['https://www.googleapis.com/auth/dfareporting'],
      },
    ],
    tags: ['files'],
  }),
  validator('param', type({ reportId: 'string', fileId: 'string' })),
  validator(
    'query',
    type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
