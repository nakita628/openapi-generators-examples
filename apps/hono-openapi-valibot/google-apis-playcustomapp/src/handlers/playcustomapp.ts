import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { CustomAppSchema } from '../components'

export const playcustomappHandler = new Hono().post(
  '/playcustomapp/v1/accounts/:account/customApps',
  describeRoute({
    description: 'Creates a new custom app.',
    operationId: 'playcustomapp.accounts.customApps.create',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(CustomAppSchema) } },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
        Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
      },
    ],
    tags: ['accounts'],
  }),
  validator('param', v.object({ account: v.string() })),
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
