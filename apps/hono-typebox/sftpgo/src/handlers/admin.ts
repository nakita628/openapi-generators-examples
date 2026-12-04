import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AdminTOTPConfigSchema, AdminProfileSchema, PwdChangeSchema } from '../components'

export const adminHandler = new Hono()
  .put('/admin/changepwd', tbValidator('json', PwdChangeSchema), (c) => { throw new Error('Not implemented') })
  .get('/admin/profile', (c) => { throw new Error('Not implemented') })
  .put('/admin/profile', tbValidator('json', AdminProfileSchema), (c) => { throw new Error('Not implemented') })
  .get('/admin/2fa/recoverycodes', (c) => { throw new Error('Not implemented') })
  .post('/admin/2fa/recoverycodes', (c) => { throw new Error('Not implemented') })
  .get('/admin/totp/configs', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/totp/generate',
    tbValidator(
      'json',
      Type.Object({
        config_name: Type.Optional(
          Type.String({ description: 'name of the configuration to use to generate the secret' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/totp/validate',
    tbValidator(
      'json',
      Type.Object({
        config_name: Type.Optional(
          Type.String({ description: 'name of the configuration to use to validate the passcode' }),
        ),
        passcode: Type.Optional(Type.String({ description: 'passcode to validate' })),
        secret: Type.Optional(
          Type.String({ description: 'secret to use to validate the passcode' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/totp/save', tbValidator('json', AdminTOTPConfigSchema), (c) => { throw new Error('Not implemented') })
