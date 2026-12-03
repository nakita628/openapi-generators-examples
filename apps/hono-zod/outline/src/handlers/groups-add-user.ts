import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const groupsAddUserHandler = new Hono().post(
  '/groups.add_user',
  sValidator(
    'json',
    z.object({
      id: z.uuid().meta({ description: 'Identifier for the group' }),
      userId: z.uuid().meta({ description: 'Identifier for the user to add to the group' }),
      permission: z
        .enum(['member', 'admin'])
        .meta({
          description:
            "The permission level for the user within the group. When omitted for a new membership this defaults to `member`, and an existing membership's permission is left unchanged.",
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
