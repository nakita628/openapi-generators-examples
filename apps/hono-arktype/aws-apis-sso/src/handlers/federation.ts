import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const federationHandler = new Hono().get(
  '/federation/credentials#role_name&account_id&x-amz-sso_bearer_token',
  sValidator('query', type({ role_name: 'string', account_id: 'string' })),
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-sso_bearer_token': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
