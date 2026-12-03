import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UserDeletionRequestSchema } from '../components'

export const userDeletionHandler = new Hono().post(
  '/userDeletion/userDeletionRequests:upsert',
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
  sValidator('json', UserDeletionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
