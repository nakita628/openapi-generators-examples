import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
  ),
  validator('json', QueryDriveActivityRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
