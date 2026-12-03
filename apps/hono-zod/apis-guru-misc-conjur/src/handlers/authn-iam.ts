import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AccountNameSchema } from '../components'

export const authnIamHandler = new Hono().post(
  '/authn-iam/:service_id/:account/:login/authenticate',
  sValidator(
    'param',
    z.object({
      service_id: z.string(),
      account: AccountNameSchema,
      login: Paths1authn1Account1Login1authenticatePostParameters1Schema,
    }),
  ),
  sValidator(
    'header',
    z.object({
      'x-request-id': z
        .string()
        .regex(/^[a-zA-Z\d-]{1,255}$/)
        .exactOptional(),
      'accept-encoding': z
        .enum(['application/json', 'base64'])
        .default('application/json')
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
