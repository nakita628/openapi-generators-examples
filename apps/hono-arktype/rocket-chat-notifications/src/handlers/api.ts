import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiHandler = new Hono()
  .get(
    '/api/v1/banners/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ platform: 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/banners',
    sValidator('query', type({ platform: 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/banners.dismiss',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({ bannerId: type('string').describe('The banner ID that you want to dismiss.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/push.get',
    sValidator('query', type({ id: 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/push.token',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        'id?': type('string').describe('Optional existing push token document ID to update.'),
        type: type('string').describe('The possible values are `apn` or `gcm`.'),
        value: type('string').describe('The token value.'),
        appName: type('string').describe(
          'The name of the application to associate the token with.',
        ),
        'voipToken?': type('string').describe(
          'Optional iOS VoIP (PushKit) token. Stored as a separate document; not returned in the response.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/push.token',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator('json', type({ 'token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/push.info',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/push.test',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
