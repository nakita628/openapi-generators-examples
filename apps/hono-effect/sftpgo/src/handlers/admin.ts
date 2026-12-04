import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AdminTOTPConfigSchema, AdminProfileSchema, PwdChangeSchema } from '../components'

export const adminHandler = new Hono()
  .put(
    '/admin/changepwd',
    sValidator('json', Schema.toStandardSchemaV1(PwdChangeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/profile', (c) => { throw new Error('Not implemented') })
  .put(
    '/admin/profile',
    sValidator('json', Schema.toStandardSchemaV1(AdminProfileSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/2fa/recoverycodes', (c) => { throw new Error('Not implemented') })
  .post('/admin/2fa/recoverycodes', (c) => { throw new Error('Not implemented') })
  .get('/admin/totp/configs', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/totp/generate',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          config_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'name of the configuration to use to generate the secret',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          config_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'name of the configuration to use to validate the passcode',
            }),
          ),
          passcode: Schema.optionalKey(
            Schema.String.annotate({ description: 'passcode to validate' }),
          ),
          secret: Schema.optionalKey(
            Schema.String.annotate({ description: 'secret to use to validate the passcode' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/totp/save',
    sValidator('json', Schema.toStandardSchemaV1(AdminTOTPConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
