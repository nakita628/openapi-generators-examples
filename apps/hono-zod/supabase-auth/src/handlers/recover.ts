import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { GoTrueSecuritySchema } from '../components'

export const recoverHandler = new Hono().post(
  '/recover',
  sValidator(
    'json',
    z.object({
      email: z.email(),
      code_challenge: z.string().exactOptional(),
      code_challenge_method: z.enum(['plain', 's256']).exactOptional(),
      gotrue_meta_security: GoTrueSecuritySchema.exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
