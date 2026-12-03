import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const usersHandler = new Hono()
  .get('/users/:userId', sValidator('param', z.object({ userId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/users/:userId/role',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'json',
      z.object({
        role: z
          .enum([
            'owner',
            'member',
            'admin',
            'it-admin',
            'network-admin',
            'billing-admin',
            'auditor',
          ])
          .meta({
            description:
              'The role of the user. Learn more about [user roles](/docs/reference/user-roles).\nA pending user cannot be made the owner until they are approved.\n',
            examples: ['member'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users/:userId/approve', sValidator('param', z.object({ userId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/users/:userId/suspend', sValidator('param', z.object({ userId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/users/:userId/restore', sValidator('param', z.object({ userId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/users/:userId/delete', sValidator('param', z.object({ userId: z.string() })), (c) => { throw new Error('Not implemented') })
