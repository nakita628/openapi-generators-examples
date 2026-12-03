import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AccountSchema } from '../components'

export const accountsHandler = new Hono().post(
  '/accounts/:userToken/:accountType/:accountName',
  sValidator('param', type({ userToken: 'string', accountType: 'string', accountName: 'string' })),
  sValidator(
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
  sValidator('json', AccountSchema),
  (c) => { throw new Error('Not implemented') },
)
