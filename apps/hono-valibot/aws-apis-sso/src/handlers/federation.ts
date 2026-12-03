import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const federationHandler = new Hono().get(
  '/federation/credentials#role_name&account_id&x-amz-sso_bearer_token',
  sValidator('query', v.object({ role_name: v.string(), account_id: v.string() })),
  sValidator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-sso_bearer_token': v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
