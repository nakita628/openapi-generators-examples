import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'config_name?': type('string').describe(
          'name of the configuration to use to generate the secret',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/totp/validate',
    sValidator(
      'json',
      type({
        'config_name?': type('string').describe(
          'name of the configuration to use to validate the passcode',
        ),
        'passcode?': type('string').describe('passcode to validate'),
        'secret?': type('string').describe('secret to use to validate the passcode'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/totp/save', sValidator('json', AdminTOTPConfigSchema), (c) => { throw new Error('Not implemented') })
