import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  ),
  validator('json', QueryDriveActivityRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
