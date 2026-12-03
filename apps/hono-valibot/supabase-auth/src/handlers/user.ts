import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const userHandler = new Hono()
  .get('/user', (c) => { throw new Error('Not implemented') })
  .put(
    '/user',
    sValidator(
      'json',
      v.partial(
        v.object({
          email: v.pipe(v.string(), v.email()),
          phone: v.string(),
          password: v.string(),
          nonce: v.string(),
          data: v.object({}),
          app_metadata: v.object({}),
          channel: v.picklist(['sms', 'whatsapp']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/identities/authorize',
    sValidator(
      'query',
      v.object({
        provider: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]+$/)),
        scopes: v.pipe(v.string(), v.regex(/[^ ]+( +[^ ]+)*/)),
        redirect_to: v.optional(v.pipe(v.string(), v.url())),
        code_challenge_method: v.optional(v.picklist(['plain', 's256'])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/identities/:identityId',
    sValidator(
      'param',
      v.object({
        identityId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user/oauth/grants', (c) => { throw new Error('Not implemented') })
  .delete(
    '/user/oauth/grants',
    sValidator(
      'query',
      v.object({
        client_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
