import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const usersHandler = new Hono()
  .get('/users/:userId', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/users/:userId/role',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
      'json',
      type({
        'role?': type(
          "'owner' | 'member' | 'admin' | 'it-admin' | 'network-admin' | 'billing-admin' | 'auditor'",
        ).describe(
          'The role of the user. Learn more about [user roles](/docs/reference/user-roles).\nA pending user cannot be made the owner until they are approved.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users/:userId/approve', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/users/:userId/suspend', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/users/:userId/restore', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/users/:userId/delete', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
