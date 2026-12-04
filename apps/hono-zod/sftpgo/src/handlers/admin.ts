import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AdminTOTPConfigSchema, AdminProfileSchema, PwdChangeSchema } from '../components'

export const adminHandler = new Hono()
  .put('/admin/changepwd', sValidator('json', PwdChangeSchema), (c) => { throw new Error('Not implemented') })
  .get('/admin/profile', (c) => { throw new Error('Not implemented') })
  .put('/admin/profile', sValidator('json', AdminProfileSchema), (c) => { throw new Error('Not implemented') })
  .get('/admin/2fa/recoverycodes', (c) => { throw new Error('Not implemented') })
  .post('/admin/2fa/recoverycodes', (c) => { throw new Error('Not implemented') })
  .get('/admin/totp/configs', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/totp/generate',
    sValidator(
      'json',
      z.object({
        config_name: z
          .string()
          .meta({ description: 'name of the configuration to use to generate the secret' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/totp/validate',
    sValidator(
      'json',
      z.object({
        config_name: z
          .string()
          .meta({ description: 'name of the configuration to use to validate the passcode' })
          .exactOptional(),
        passcode: z.string().meta({ description: 'passcode to validate' }).exactOptional(),
        secret: z
          .string()
          .meta({ description: 'secret to use to validate the passcode' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/totp/save', sValidator('json', AdminTOTPConfigSchema), (c) => { throw new Error('Not implemented') })
