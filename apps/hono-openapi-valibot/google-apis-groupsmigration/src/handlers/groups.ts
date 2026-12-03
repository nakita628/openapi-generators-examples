import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { GroupsSchema } from '../components'

export const groupsHandler = new Hono().post(
  '/groups/v1/groups/:groupId/archive',
  describeRoute({
    description: 'Inserts a new mail into the archive of the Google group.',
    operationId: 'groupsmigration.archive.insert',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(GroupsSchema) } },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/apps.groups.migration'],
        Oauth2c: ['https://www.googleapis.com/auth/apps.groups.migration'],
      },
    ],
    tags: ['archive'],
  }),
  validator('param', v.object({ groupId: v.string() })),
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
