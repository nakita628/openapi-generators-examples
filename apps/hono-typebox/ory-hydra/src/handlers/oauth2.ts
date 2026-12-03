import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { OAuth2ClientSchema } from '../components'

export const oauth2Handler = new Hono()
  .get('/oauth2/auth', (c) => { throw new Error('Not implemented') })
  .post('/oauth2/device/auth', (c) => { throw new Error('Not implemented') })
  .get('/oauth2/device/verify', (c) => { throw new Error('Not implemented') })
  .post('/oauth2/register', tbValidator('json', OAuth2ClientSchema), (c) => { throw new Error('Not implemented') })
  .get('/oauth2/register/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/oauth2/register/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', OAuth2ClientSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/oauth2/register/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/revoke',
    tbValidator(
      'form',
      Type.Object({
        client_id: Type.Optional(Type.String()),
        client_secret: Type.Optional(Type.String()),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/oauth2/sessions/logout', (c) => { throw new Error('Not implemented') })
  .post(
    '/oauth2/token',
    tbValidator(
      'form',
      Type.Object({
        client_id: Type.Optional(Type.String()),
        code: Type.Optional(Type.String()),
        grant_type: Type.String(),
        redirect_uri: Type.Optional(Type.String()),
        refresh_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
