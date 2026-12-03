import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const oauthHandler = new Hono()
  .post(
    '/oauth/register',
    sValidator(
      'json',
      z.object({
        redirect_uris: z.array(z.url()).exactOptional(),
        client_name: z.string().exactOptional(),
        client_uri: z.url().exactOptional(),
        logo_uri: z.url().exactOptional(),
        scope: z.string().exactOptional(),
        contacts: z.array(z.string()).exactOptional(),
        token_endpoint_auth_method: z
          .enum(['client_secret_basic', 'none', 'client_secret_post'])
          .exactOptional(),
        software_id: z.string().exactOptional(),
        software_version: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/device',
    sValidator(
      'json',
      z
        .object({ client_id: z.string(), scope: z.string().exactOptional() })
        .meta({
          description:
            'Initiate device authorization as per https://datatracker.ietf.org/doc/html/rfc8628#section-3.1',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/oauth/userinfo', (c) => { throw new Error('Not implemented') })
  .post('/oauth/userinfo', (c) => { throw new Error('Not implemented') })
