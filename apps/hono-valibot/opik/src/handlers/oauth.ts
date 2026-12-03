import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ConsentRequestSchema, ClientRegistrationRequestSchema } from '../components'

export const oauthHandler = new Hono()
  .get(
    '/oauth/authorize',
    sValidator(
      'query',
      v.object({
        client_id: v.pipe(v.string(), v.minCodePoints(1)),
        redirect_uri: v.pipe(v.string(), v.minCodePoints(1)),
        response_type: v.optional(v.string()),
        code_challenge: v.optional(v.string()),
        code_challenge_method: v.optional(v.string()),
        resource: v.optional(v.string()),
        state: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/oauth/authorize', sValidator('json', ConsentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/oauth/authorize/context',
    sValidator(
      'query',
      v.object({
        client_id: v.pipe(v.string(), v.minCodePoints(1)),
        redirect_uri: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/oauth/register', sValidator('json', ClientRegistrationRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/oauth/revoke',
    sValidator('form', v.partial(v.object({ token: v.string(), client_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/token',
    sValidator(
      'form',
      v.partial(
        v.object({
          grant_type: v.string(),
          code: v.string(),
          redirect_uri: v.string(),
          client_id: v.string(),
          code_verifier: v.string(),
          refresh_token: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
