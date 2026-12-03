import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { OAuth2ClientSchema } from '../components'

export const oauth2Handler = new Hono()
  .get('/oauth2/auth', (c) => { throw new Error('Not implemented') })
  .post('/oauth2/device/auth', (c) => { throw new Error('Not implemented') })
  .get('/oauth2/device/verify', (c) => { throw new Error('Not implemented') })
  .post('/oauth2/register', sValidator('json', OAuth2ClientSchema), (c) => { throw new Error('Not implemented') })
  .get('/oauth2/register/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/oauth2/register/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', OAuth2ClientSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/oauth2/register/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/oauth2/revoke',
    sValidator(
      'form',
      z.object({
        client_id: z.string().exactOptional(),
        client_secret: z.string().exactOptional(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/oauth2/sessions/logout', (c) => { throw new Error('Not implemented') })
  .post(
    '/oauth2/token',
    sValidator(
      'form',
      z.object({
        client_id: z.string().exactOptional(),
        code: z.string().exactOptional(),
        grant_type: z.string(),
        redirect_uri: z.string().exactOptional(),
        refresh_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
