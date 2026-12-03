import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiHandler = new Hono()
  .get(
    '/api/v1/banners/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.object({ platform: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/banners',
    sValidator('query', v.object({ platform: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/banners.dismiss',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        bannerId: v.pipe(
          v.string(),
          v.description('The banner ID that you want to dismiss.'),
          v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/push.get',
    sValidator('query', v.object({ id: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/push.token',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        id: v.optional(
          v.pipe(v.string(), v.description('Optional existing push token document ID to update.')),
        ),
        type: v.pipe(v.string(), v.description('The possible values are `apn` or `gcm`.')),
        value: v.pipe(v.string(), v.description('The token value.')),
        appName: v.pipe(
          v.string(),
          v.description('The name of the application to associate the token with.'),
        ),
        voipToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional iOS VoIP (PushKit) token. Stored as a separate document; not returned in the response.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/push.token',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator('json', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/push.info',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/push.test',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
