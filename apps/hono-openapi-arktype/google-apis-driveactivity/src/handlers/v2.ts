import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { QueryDriveActivityRequestSchema, QueryDriveActivityResponseSchema } from '../components'

export const v2Handler = new Hono().post(
  '/v2/activity:query',
  describeRoute({
    description: 'Query past activity in Google Drive.',
    operationId: 'driveactivity.activity.query',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(QueryDriveActivityResponseSchema) } },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/drive.activity'],
        Oauth2c: ['https://www.googleapis.com/auth/drive.activity'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/drive.activity.readonly'],
        Oauth2c: ['https://www.googleapis.com/auth/drive.activity.readonly'],
      },
    ],
    tags: ['activity'],
  }),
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
  validator('json', QueryDriveActivityRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
