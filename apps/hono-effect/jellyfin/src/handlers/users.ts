import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  AuthenticateUserByNameSchema,
  CreateUserByNameSchema,
  ForgotPasswordDtoSchema,
  ForgotPasswordPinDtoSchema,
  QuickConnectDtoSchema,
  UpdateUserPasswordSchema,
  UserConfigurationSchema,
  UserDtoSchema,
  UserPolicySchema,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/Users',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isHidden: Schema.optionalKey(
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
          isDisabled: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(UserDtoSchema.annotate({ description: 'Class UserDto.' })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Users/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Users/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/:userId/Policy',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserPolicySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/AuthenticateByName',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        AuthenticateUserByNameSchema.annotate({
          description: 'The authenticate user by name request body.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/AuthenticateWithQuickConnect',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        QuickConnectDtoSchema.annotate({ description: 'The quick connect request body.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/Configuration',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        UserConfigurationSchema.annotate({ description: 'Class UserConfiguration.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/ForgotPassword',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        ForgotPasswordDtoSchema.annotate({ description: 'Forgot Password request body DTO.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/ForgotPassword/Pin',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        ForgotPasswordPinDtoSchema.annotate({
          description: 'Forgot Password Pin enter request body DTO.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Users/Me', (c) => { throw new Error('Not implemented') })
  .post(
    '/Users/New',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        CreateUserByNameSchema.annotate({ description: 'The create user by name request body.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/Password',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        UpdateUserPasswordSchema.annotate({
          description: 'The update user password request body.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Users/Public', (c) => { throw new Error('Not implemented') })
