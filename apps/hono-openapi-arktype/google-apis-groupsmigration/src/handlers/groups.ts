import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('param', type({ groupId: 'string' })),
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
