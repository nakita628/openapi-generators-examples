import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminUsersAssignHandler = new Hono().post(
  '/admin.users.assign',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      channel_ids: z
        .string()
        .meta({
          description: 'Comma separated values of channel IDs to add user in the new workspace.',
        })
        .exactOptional(),
      is_restricted: z
        .stringbool()
        .meta({ description: 'True if user should be added to the workspace as a guest.' })
        .exactOptional(),
      is_ultra_restricted: z
        .stringbool()
        .meta({
          description: 'True if user should be added to the workspace as a single-channel guest.',
        })
        .exactOptional(),
      team_id: z.string().meta({ description: 'The ID (`T1234`) of the workspace.' }),
      user_id: z.string().meta({ description: 'The ID of the user to add to the workspace.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
