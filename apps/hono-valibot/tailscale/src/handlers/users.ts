import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const usersHandler = new Hono()
  .get('/users/:userId', sValidator('param', v.object({ userId: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/users/:userId/role',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          role: v.pipe(
            v.picklist([
              'owner',
              'member',
              'admin',
              'it-admin',
              'network-admin',
              'billing-admin',
              'auditor',
            ]),
            v.description(
              'The role of the user. Learn more about [user roles](/docs/reference/user-roles).\nA pending user cannot be made the owner until they are approved.\n',
            ),
            v.metadata({ examples: ['member'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users/:userId/approve', sValidator('param', v.object({ userId: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/users/:userId/suspend', sValidator('param', v.object({ userId: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/users/:userId/restore', sValidator('param', v.object({ userId: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/users/:userId/delete', sValidator('param', v.object({ userId: v.string() })), (c) => { throw new Error('Not implemented') })
