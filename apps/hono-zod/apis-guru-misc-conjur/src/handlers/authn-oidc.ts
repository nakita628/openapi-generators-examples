import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AccountNameSchema } from '../components'

export const authnOidcHandler = new Hono().post(
  '/authn-oidc/:service_id/:account/authenticate',
  sValidator('param', z.object({ service_id: z.string(), account: AccountNameSchema })),
  sValidator(
    'header',
    z.object({
      'x-request-id': z
        .string()
        .regex(/^[a-zA-Z\d-]{1,255}$/)
        .exactOptional(),
    }),
  ),
  sValidator(
    'form',
    z
      .object({ id_token: z.string().exactOptional() })
      .meta({
        description: 'OpenID Connect ID token',
        examples: [{ id_token: 'eyJhbGciOiJSUzI1NiIs......uTonCA' }],
      }),
  ),
  (c) => { throw new Error('Not implemented') },
)
