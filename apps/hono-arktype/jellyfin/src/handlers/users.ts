import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'isHidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isDisabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users',
    sValidator('query', type({ 'userId?': 'string.uuid' })),
    sValidator('json', UserDtoSchema.describe('Class UserDto.')),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Users/:userId', sValidator('param', type({ userId: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/Users/:userId', sValidator('param', type({ userId: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/Users/:userId/Policy',
    sValidator('param', type({ userId: 'string.uuid' })),
    sValidator('json', UserPolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/AuthenticateByName',
    sValidator(
      'json',
      AuthenticateUserByNameSchema.describe('The authenticate user by name request body.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/AuthenticateWithQuickConnect',
    sValidator('json', QuickConnectDtoSchema.describe('The quick connect request body.')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/Configuration',
    sValidator('query', type({ 'userId?': 'string.uuid' })),
    sValidator('json', UserConfigurationSchema.describe('Class UserConfiguration.')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/ForgotPassword',
    sValidator('json', ForgotPasswordDtoSchema.describe('Forgot Password request body DTO.')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/ForgotPassword/Pin',
    sValidator(
      'json',
      ForgotPasswordPinDtoSchema.describe('Forgot Password Pin enter request body DTO.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Users/Me', (c) => { throw new Error('Not implemented') })
  .post(
    '/Users/New',
    sValidator('json', CreateUserByNameSchema.describe('The create user by name request body.')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/Password',
    sValidator('query', type({ 'userId?': 'string.uuid' })),
    sValidator('json', UpdateUserPasswordSchema.describe('The update user password request body.')),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Users/Public', (c) => { throw new Error('Not implemented') })
