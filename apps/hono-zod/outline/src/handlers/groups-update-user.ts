import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const groupsUpdateUserHandler = new Hono().post(
  '/groups.update_user',
  sValidator(
    'json',
    z.object({
      id: z.uuid().meta({ description: 'Identifier for the group' }),
      userId: z
        .uuid()
        .meta({ description: 'Identifier for the user whose membership should be updated' }),
      permission: z
        .enum(['member', 'admin'])
        .meta({ description: 'The permission the user should have within the group' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
