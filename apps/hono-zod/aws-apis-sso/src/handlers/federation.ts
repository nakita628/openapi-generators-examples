import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const federationHandler = new Hono().get(
  '/federation/credentials#role_name&account_id&x-amz-sso_bearer_token',
  sValidator('query', z.object({ role_name: z.string(), account_id: z.string() })),
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-sso_bearer_token': z.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
