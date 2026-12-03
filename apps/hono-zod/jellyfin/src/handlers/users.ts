import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        isHidden: z.stringbool().exactOptional(),
        isDisabled: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users',
    sValidator('query', z.object({ userId: z.uuid().exactOptional() })),
    sValidator('json', UserDtoSchema.meta({ description: 'Class UserDto.' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Users/:userId', sValidator('param', z.object({ userId: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete('/Users/:userId', sValidator('param', z.object({ userId: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/Users/:userId/Policy',
    sValidator('param', z.object({ userId: z.uuid() })),
    sValidator('json', UserPolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/AuthenticateByName',
    sValidator(
      'json',
      AuthenticateUserByNameSchema.meta({
        description: 'The authenticate user by name request body.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/AuthenticateWithQuickConnect',
    sValidator(
      'json',
      QuickConnectDtoSchema.meta({ description: 'The quick connect request body.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/Configuration',
    sValidator('query', z.object({ userId: z.uuid().exactOptional() })),
    sValidator('json', UserConfigurationSchema.meta({ description: 'Class UserConfiguration.' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/ForgotPassword',
    sValidator(
      'json',
      ForgotPasswordDtoSchema.meta({ description: 'Forgot Password request body DTO.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/ForgotPassword/Pin',
    sValidator(
      'json',
      ForgotPasswordPinDtoSchema.meta({
        description: 'Forgot Password Pin enter request body DTO.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Users/Me', (c) => { throw new Error('Not implemented') })
  .post(
    '/Users/New',
    sValidator(
      'json',
      CreateUserByNameSchema.meta({ description: 'The create user by name request body.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/Password',
    sValidator('query', z.object({ userId: z.uuid().exactOptional() })),
    sValidator(
      'json',
      UpdateUserPasswordSchema.meta({ description: 'The update user password request body.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Users/Public', (c) => { throw new Error('Not implemented') })
