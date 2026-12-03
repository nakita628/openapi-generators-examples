import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('param', v.object({ resourceName: v.string() })),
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
  (c) => { throw new Error('Not implemented') },
)
