import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GoTrueSecuritySchema } from '../components'

export const magiclinkHandler = new Hono().post(
  '/magiclink',
  sValidator(
    'json',
    type({
      email: 'string.email',
      'data?': type({}),
      'gotrue_meta_security?': GoTrueSecuritySchema,
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
