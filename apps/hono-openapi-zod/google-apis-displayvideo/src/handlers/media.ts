import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { GoogleBytestreamMediaSchema } from '../components'

export const mediaHandler = new Hono().post(
  '/media/:resourceName',
  describeRoute({
    description:
      'Uploads media. Upload is supported on the URI `/upload/media/{resource_name=**}?upload_type=media.` **Note**: Upload requests will not be successful without including `upload_type=media` query string.',
    operationId: 'displayvideo.media.upload',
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
  validator('param', z.object({ resourceName: z.string() })),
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
  (c) => { throw new Error('Not implemented') },
)
