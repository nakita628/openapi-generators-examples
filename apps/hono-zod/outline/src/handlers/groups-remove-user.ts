import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const groupsRemoveUserHandler = new Hono().post(
  '/groups.remove_user',
  sValidator(
    'json',
    z.object({
      id: z.uuid().meta({ description: 'Identifier for the group' }),
      userId: z.uuid().meta({ description: 'Identifier for the user to remove from the group' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
