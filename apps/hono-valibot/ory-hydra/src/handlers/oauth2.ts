import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { OAuth2ClientSchema } from '../components'

export const oauth2Handler = new Hono()
  .get('/oauth2/auth', (c) => { throw new Error('Not implemented') })
  .post('/oauth2/device/auth', (c) => { throw new Error('Not implemented') })
  .get('/oauth2/device/verify', (c) => { throw new Error('Not implemented') })
  .post('/oauth2/register', sValidator('json', OAuth2ClientSchema), (c) => { throw new Error('Not implemented') })
  .get('/oauth2/register/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/oauth2/register/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', OAuth2ClientSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/oauth2/register/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/oauth2/revoke',
    sValidator(
      'form',
      v.object({
        client_id: v.optional(v.string()),
        client_secret: v.optional(v.string()),
        token: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/oauth2/sessions/logout', (c) => { throw new Error('Not implemented') })
  .post(
    '/oauth2/token',
    sValidator(
      'form',
      v.object({
        client_id: v.optional(v.string()),
        code: v.optional(v.string()),
        grant_type: v.string(),
        redirect_uri: v.optional(v.string()),
        refresh_token: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
