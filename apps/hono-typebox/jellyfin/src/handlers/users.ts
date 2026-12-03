import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        isHidden: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        isDisabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users',
    tbValidator('query', Type.Object({ userId: Type.Optional(Type.String({ format: 'uuid' })) })),
    tbValidator('json', UserDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Users/:userId',
    tbValidator('param', Type.Object({ userId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Users/:userId',
    tbValidator('param', Type.Object({ userId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/:userId/Policy',
    tbValidator('param', Type.Object({ userId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', UserPolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/Users/AuthenticateByName', tbValidator('json', AuthenticateUserByNameSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/Users/AuthenticateWithQuickConnect',
    tbValidator('json', QuickConnectDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/Configuration',
    tbValidator('query', Type.Object({ userId: Type.Optional(Type.String({ format: 'uuid' })) })),
    tbValidator('json', UserConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/Users/ForgotPassword', tbValidator('json', ForgotPasswordDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/Users/ForgotPassword/Pin', tbValidator('json', ForgotPasswordPinDtoSchema), (c) => { throw new Error('Not implemented') })
  .get('/Users/Me', (c) => { throw new Error('Not implemented') })
  .post('/Users/New', tbValidator('json', CreateUserByNameSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/Users/Password',
    tbValidator('query', Type.Object({ userId: Type.Optional(Type.String({ format: 'uuid' })) })),
    tbValidator('json', UpdateUserPasswordSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Users/Public', (c) => { throw new Error('Not implemented') })
