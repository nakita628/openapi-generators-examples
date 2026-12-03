import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const indexPhpHandler = new Hono().post(
  '/index.php/apps/federatedfilesharing/createFederatedShare',
  sValidator(
    'json',
    v.object({
      shareWith: v.pipe(v.string(), v.description('Username to share with')),
      token: v.pipe(v.string(), v.description('Token of the share')),
      password: v.pipe(v.optional(v.string(), ''), v.description('Password of the share')),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
