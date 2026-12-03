import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { GoTrueSecuritySchema } from '../components'

export const otpHandler = new Hono().post(
  '/otp',
  sValidator(
    'json',
    z.object({
      email: z.email().exactOptional(),
      phone: z.string().exactOptional(),
      channel: z.enum(['sms', 'whatsapp']).exactOptional(),
      create_user: z.boolean().exactOptional(),
      data: z.object({}).exactOptional(),
      code_challenge_method: z.enum(['s256', 'plain']).exactOptional(),
      code_challenge: z.string().exactOptional(),
      gotrue_meta_security: GoTrueSecuritySchema.exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
