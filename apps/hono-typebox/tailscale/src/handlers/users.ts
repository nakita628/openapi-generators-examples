import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const usersHandler = new Hono()
  .get('/users/:userId', tbValidator('param', Type.Object({ userId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/users/:userId/role',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        role: Type.Optional(
          Type.Union(
            [
              Type.Literal('owner'),
              Type.Literal('member'),
              Type.Literal('admin'),
              Type.Literal('it-admin'),
              Type.Literal('network-admin'),
              Type.Literal('billing-admin'),
              Type.Literal('auditor'),
            ],
            {
              description:
                'The role of the user. Learn more about [user roles](/docs/reference/user-roles).\nA pending user cannot be made the owner until they are approved.\n',
              examples: ['member'],
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/approve',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/suspend',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/restore',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/delete',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
