import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const userHandler = new Hono()
  .get('/user', (c) => { throw new Error('Not implemented') })
  .put(
    '/user',
    sValidator(
      'json',
      type({
        'email?': 'string.email',
        'phone?': 'string',
        'password?': 'string',
        'nonce?': 'string',
        'data?': type({}),
        'app_metadata?': type({}),
        'channel?': "'sms' | 'whatsapp'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/identities/authorize',
    sValidator(
      'query',
      type({
        provider: type('string').and(/^[a-zA-Z0-9]+$/),
        scopes: type('string').and(/[^ ]+( +[^ ]+)*/),
        'redirect_to?': 'string.url',
        'code_challenge_method?': "'plain' | 's256'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/identities/:identityId',
    sValidator('param', type({ identityId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user/oauth/grants', (c) => { throw new Error('Not implemented') })
  .delete('/user/oauth/grants', sValidator('query', type({ client_id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
