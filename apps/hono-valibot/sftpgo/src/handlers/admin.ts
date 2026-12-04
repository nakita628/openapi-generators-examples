import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          config_name: v.pipe(
            v.string(),
            v.description('name of the configuration to use to generate the secret'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/totp/validate',
    sValidator(
      'json',
      v.partial(
        v.object({
          config_name: v.pipe(
            v.string(),
            v.description('name of the configuration to use to validate the passcode'),
          ),
          passcode: v.pipe(v.string(), v.description('passcode to validate')),
          secret: v.pipe(v.string(), v.description('secret to use to validate the passcode')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/totp/save', sValidator('json', AdminTOTPConfigSchema), (c) => { throw new Error('Not implemented') })
