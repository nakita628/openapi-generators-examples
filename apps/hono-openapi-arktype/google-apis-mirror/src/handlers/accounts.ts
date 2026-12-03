import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { AccountSchema } from '../components'

export const accountsHandler = new Hono().post(
  '/accounts/:userToken/:accountType/:accountName',
  describeRoute({
    description: 'Inserts a new account for a user',
    operationId: 'mirror.accounts.insert',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(AccountSchema) } },
        description: 'Successful response',
      },
    },
    tags: ['accounts'],
  }),
  validator('param', type({ userToken: 'string', accountType: 'string', accountName: 'string' })),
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
  validator('json', AccountSchema),
  (c) => { throw new Error('Not implemented') },
)
