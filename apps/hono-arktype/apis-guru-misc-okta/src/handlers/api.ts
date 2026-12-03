import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiHandler = new Hono()
  .get('/api/v1/users', sValidator('query', type({ 'q?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/users',
    sValidator('query', type({ 'activate?': 'string' })),
    sValidator(
      'json',
      type({
        'groupIds?': 'string[]',
        'profile?': type({
          'email?': 'string',
          'firstName?': 'string',
          'lastName?': 'string',
          'login?': 'string',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/users/me', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/users/:userId', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v1/users/:userId',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
      'json',
      type({
        'credentials?': type({
          'recovery_question?': type({ 'answer?': 'string', 'question?': 'string' }),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/users/:userId/appLinks', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/users/:userId/credentials/change_password',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
      'json',
      type({
        'newPassword?': type({ 'value?': 'string' }),
        'oldPassword?': type({ 'value?': 'string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/credentials/change_recovery_question',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
      'json',
      type({
        'password?': type({ 'value?': 'string' }),
        'recovery_question?': type({ 'answer?': 'string', 'question?': 'string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/credentials/forgot_password',
    sValidator('param', type({ userId: 'string' })),
    sValidator('query', type({ 'sendEmail?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/users/:userId/groups', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/users/:userId/lifecycle/activate',
    sValidator('param', type({ userId: 'string' })),
    sValidator('query', type({ 'sendEmail?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/deactivate',
    sValidator('param', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/expire_password',
    sValidator('param', type({ userId: 'string' })),
    sValidator('query', type({ 'tempPassword?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/reset_factors',
    sValidator('param', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/reset_password',
    sValidator('param', type({ userId: 'string' })),
    sValidator('query', type({ 'sendEmail?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/suspend',
    sValidator('param', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/unlock',
    sValidator('param', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/unsuspend',
    sValidator('param', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/users/:userId/sessions',
    sValidator('param', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
