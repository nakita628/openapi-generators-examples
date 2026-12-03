import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { GoTrueSecuritySchema } from '../components'

export const magiclinkHandler = new Hono().post(
  '/magiclink',
  sValidator(
    'json',
    v.object({
      email: v.pipe(v.string(), v.email()),
      data: v.optional(v.object({})),
      gotrue_meta_security: v.optional(GoTrueSecuritySchema),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
