import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const userHandler = new Hono()
  .get('/user', (c) => { throw new Error('Not implemented') })
  .put(
    '/user',
    sValidator(
      'json',
      z.object({
        email: z.email().exactOptional(),
        phone: z.string().exactOptional(),
        password: z.string().exactOptional(),
        nonce: z.string().exactOptional(),
        data: z.object({}).exactOptional(),
        app_metadata: z.object({}).exactOptional(),
        channel: z.enum(['sms', 'whatsapp']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/identities/authorize',
    sValidator(
      'query',
      z.object({
        provider: z.string().regex(/^[a-zA-Z0-9]+$/),
        scopes: z.string().regex(/[^ ]+( +[^ ]+)*/),
        redirect_to: z.url().exactOptional(),
        code_challenge_method: z.enum(['plain', 's256']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/identities/:identityId',
    sValidator('param', z.object({ identityId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user/oauth/grants', (c) => { throw new Error('Not implemented') })
  .delete('/user/oauth/grants', sValidator('query', z.object({ client_id: z.uuid() })), (c) => { throw new Error('Not implemented') })
