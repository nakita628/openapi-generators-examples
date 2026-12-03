import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          isHidden: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          isDisabled: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
      v.partial(
        v.object({
          userId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', v.pipe(UserDtoSchema, v.description('Class UserDto.'))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Users/:userId',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Users/:userId',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/:userId/Policy',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', UserPolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/AuthenticateByName',
    sValidator(
      'json',
      v.pipe(
        AuthenticateUserByNameSchema,
        v.description('The authenticate user by name request body.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/AuthenticateWithQuickConnect',
    sValidator(
      'json',
      v.pipe(QuickConnectDtoSchema, v.description('The quick connect request body.')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/Configuration',
    sValidator(
      'query',
      v.partial(
        v.object({
          userId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', v.pipe(UserConfigurationSchema, v.description('Class UserConfiguration.'))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/ForgotPassword',
    sValidator(
      'json',
      v.pipe(ForgotPasswordDtoSchema, v.description('Forgot Password request body DTO.')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/ForgotPassword/Pin',
    sValidator(
      'json',
      v.pipe(
        ForgotPasswordPinDtoSchema,
        v.description('Forgot Password Pin enter request body DTO.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Users/Me', (c) => { throw new Error('Not implemented') })
  .post(
    '/Users/New',
    sValidator(
      'json',
      v.pipe(CreateUserByNameSchema, v.description('The create user by name request body.')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/Password',
    sValidator(
      'query',
      v.partial(
        v.object({
          userId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.pipe(UpdateUserPasswordSchema, v.description('The update user password request body.')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Users/Public', (c) => { throw new Error('Not implemented') })
