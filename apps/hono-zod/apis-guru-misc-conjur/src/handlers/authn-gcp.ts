import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const authnGcpHandler = new Hono()
  .post(
    '/authn-gcp/:account/authenticate',
    sValidator('param', z.object({ account: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-request-id': z
          .string()
          .regex(/^[a-zA-Z\d-]{1,255}$/)
          .exactOptional(),
        'accept-encoding': z.literal('base64').exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z
        .object({ jwt: z.string().exactOptional() })
        .meta({
          description: 'Google Cloud instance identity token',
          examples: [{ jwt: 'eyJhbGciOiJSUzI1NiIs......uTonCA' }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authn-gcp/:account/status',
    sValidator('param', z.object({ account: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-request-id': z
          .string()
          .regex(/^[a-zA-Z\d-]{1,255}$/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
