import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { OAuth2ClientSchema } from '../components'

export const oauth2Handler = new Hono()
  .get('/oauth2/auth', (c) => { throw new Error('Not implemented') })
  .post('/oauth2/device/auth', (c) => { throw new Error('Not implemented') })
  .get('/oauth2/device/verify', (c) => { throw new Error('Not implemented') })
  .post('/oauth2/register', sValidator('json', OAuth2ClientSchema), (c) => { throw new Error('Not implemented') })
  .get('/oauth2/register/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/oauth2/register/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', OAuth2ClientSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/oauth2/register/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/oauth2/revoke',
    sValidator(
      'form',
      type({ 'client_id?': 'string', 'client_secret?': 'string', token: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/oauth2/sessions/logout', (c) => { throw new Error('Not implemented') })
  .post(
    '/oauth2/token',
    sValidator(
      'form',
      type({
        'client_id?': 'string',
        'code?': 'string',
        grant_type: 'string',
        'redirect_uri?': 'string',
        'refresh_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
