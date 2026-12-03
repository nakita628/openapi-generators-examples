import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const indexPhpHandler = new Hono().post(
  '/index.php/apps/federatedfilesharing/createFederatedShare',
  sValidator(
    'json',
    type({
      shareWith: type('string').describe('Username to share with'),
      token: type('string').describe('Token of the share'),
      'password?': type('string').describe('Password of the share'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
