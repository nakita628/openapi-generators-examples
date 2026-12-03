import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { GoTrueSecuritySchema } from '../components'

export const recoverHandler = new Hono().post(
  '/recover',
  sValidator(
    'json',
    v.object({
      email: v.pipe(v.string(), v.email()),
      code_challenge: v.optional(v.string()),
      code_challenge_method: v.optional(v.picklist(['plain', 's256'])),
      gotrue_meta_security: v.optional(GoTrueSecuritySchema),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
