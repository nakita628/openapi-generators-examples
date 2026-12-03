import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { SettingSchema } from '../components'

export const settingsHandler = new Hono().get(
  '/settings/:id',
  describeRoute({
    description: 'Gets a single setting by ID.',
    operationId: 'mirror.settings.get',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(SettingSchema) } },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
        Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
      },
    ],
    tags: ['settings'],
  }),
  validator('param', type({ id: 'string' })),
  validator(
    'query',
    type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
