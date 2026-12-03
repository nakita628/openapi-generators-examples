import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AccountNameSchema } from '../components'

export const authnIamHandler = new Hono().post(
  '/authn-iam/:service_id/:account/:login/authenticate',
  sValidator(
    'param',
    v.object({
      service_id: v.string(),
      account: AccountNameSchema,
      login: Paths1authn1Account1Login1authenticatePostParameters1Schema,
    }),
  ),
  sValidator(
    'header',
    v.object({
      'x-request-id': v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/))),
      'accept-encoding': v.optional(v.picklist(['application/json', 'base64']), 'application/json'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
