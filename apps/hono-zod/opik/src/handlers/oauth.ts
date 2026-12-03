import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ConsentRequestSchema, ClientRegistrationRequestSchema } from '../components'

export const oauthHandler = new Hono()
  .get(
    '/oauth/authorize',
    sValidator(
      'query',
      z.object({
        client_id: z.string().min(1),
        redirect_uri: z.string().min(1),
        response_type: z.string().exactOptional(),
        code_challenge: z.string().exactOptional(),
        code_challenge_method: z.string().exactOptional(),
        resource: z.string().exactOptional(),
        state: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/oauth/authorize', sValidator('json', ConsentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/oauth/authorize/context',
    sValidator(
      'query',
      z.object({ client_id: z.string().min(1), redirect_uri: z.string().min(1) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/oauth/register', sValidator('json', ClientRegistrationRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/oauth/revoke',
    sValidator(
      'form',
      z.object({ token: z.string().exactOptional(), client_id: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/token',
    sValidator(
      'form',
      z.object({
        grant_type: z.string().exactOptional(),
        code: z.string().exactOptional(),
        redirect_uri: z.string().exactOptional(),
        client_id: z.string().exactOptional(),
        code_verifier: z.string().exactOptional(),
        refresh_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
