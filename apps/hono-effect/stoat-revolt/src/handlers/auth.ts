import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  DataCreateAccountSchema,
  DataResendVerificationSchema,
  DataAccountDeletionSchema,
  DataChangePasswordSchema,
  DataChangeEmailSchema,
  DataPasswordResetSchema,
  DataSendPasswordResetSchema,
  DataLoginSchema,
  MFAResponseSchema,
  DataEditSessionSchema,
} from '../components'

export const authHandler = new Hono()
  .post(
    '/auth/account/create',
    sValidator('json', Schema.toStandardSchemaV1(DataCreateAccountSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/account/reverify',
    sValidator('json', Schema.toStandardSchemaV1(DataResendVerificationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/auth/account/delete',
    sValidator('json', Schema.toStandardSchemaV1(DataAccountDeletionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/account/delete', (c) => { throw new Error('Not implemented') })
  .get('/auth/account/', (c) => { throw new Error('Not implemented') })
  .post('/auth/account/disable', (c) => { throw new Error('Not implemented') })
  .patch(
    '/auth/account/change/password',
    sValidator('json', Schema.toStandardSchemaV1(DataChangePasswordSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/auth/account/change/email',
    sValidator('json', Schema.toStandardSchemaV1(DataChangeEmailSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/account/verify/:code',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ code: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/account/reset_password',
    sValidator('json', Schema.toStandardSchemaV1(DataSendPasswordResetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/auth/account/reset_password',
    sValidator('json', Schema.toStandardSchemaV1(DataPasswordResetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/session/login',
    sValidator('json', Schema.toStandardSchemaV1(DataLoginSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/session/logout', (c) => { throw new Error('Not implemented') })
  .get('/auth/session/all', (c) => { throw new Error('Not implemented') })
  .delete(
    '/auth/session/all',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          revoke_self: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/session/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/auth/session/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(DataEditSessionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/auth/mfa/ticket',
    sValidator('json', Schema.toStandardSchemaV1(MFAResponseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/auth/mfa/', (c) => { throw new Error('Not implemented') })
  .post('/auth/mfa/recovery', (c) => { throw new Error('Not implemented') })
  .patch('/auth/mfa/recovery', (c) => { throw new Error('Not implemented') })
  .get('/auth/mfa/methods', (c) => { throw new Error('Not implemented') })
  .put(
    '/auth/mfa/totp',
    sValidator('json', Schema.toStandardSchemaV1(MFAResponseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/mfa/totp', (c) => { throw new Error('Not implemented') })
  .delete('/auth/mfa/totp', (c) => { throw new Error('Not implemented') })
