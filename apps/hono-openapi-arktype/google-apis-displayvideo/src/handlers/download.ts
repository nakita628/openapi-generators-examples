import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { GoogleBytestreamMediaSchema } from '../components'

export const downloadHandler = new Hono().get(
  '/download/:resourceName',
  describeRoute({
    description:
      'Downloads media. Download is supported on the URI `/download/{resource_name=**}?alt=media.` **Note**: Download requests will not be successful without including `alt=media` query string.',
    operationId: 'displayvideo.media.download',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(GoogleBytestreamMediaSchema) } },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/display-video'],
        Oauth2c: ['https://www.googleapis.com/auth/display-video'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/doubleclickbidmanager'],
        Oauth2c: ['https://www.googleapis.com/auth/doubleclickbidmanager'],
      },
    ],
    tags: ['media'],
  }),
  validator('param', type({ resourceName: 'string' })),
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
