import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { GoTrueSecuritySchema } from '../components'

export const magiclinkHandler = new Hono().post(
  '/magiclink',
  sValidator(
    'json',
    z.object({
      email: z.email(),
      data: z.object({}).exactOptional(),
      gotrue_meta_security: GoTrueSecuritySchema.exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
