import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ConsentRequestSchema, ClientRegistrationRequestSchema } from '../components'

export const oauthHandler = new Hono()
  .get(
    '/oauth/authorize',
    tbValidator(
      'query',
      Type.Object({
        client_id: Type.String({ minLength: 1 }),
        redirect_uri: Type.String({ minLength: 1 }),
        response_type: Type.Optional(Type.String()),
        code_challenge: Type.Optional(Type.String()),
        code_challenge_method: Type.Optional(Type.String()),
        resource: Type.Optional(Type.String()),
        state: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/oauth/authorize', tbValidator('json', ConsentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/oauth/authorize/context',
    tbValidator(
      'query',
      Type.Object({
        client_id: Type.String({ minLength: 1 }),
        redirect_uri: Type.String({ minLength: 1 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/oauth/register', tbValidator('json', ClientRegistrationRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/oauth/revoke',
    tbValidator(
      'form',
      Type.Object({ token: Type.Optional(Type.String()), client_id: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/token',
    tbValidator(
      'form',
      Type.Object({
        grant_type: Type.Optional(Type.String()),
        code: Type.Optional(Type.String()),
        redirect_uri: Type.Optional(Type.String()),
        client_id: Type.Optional(Type.String()),
        code_verifier: Type.Optional(Type.String()),
        refresh_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
