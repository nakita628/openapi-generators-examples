import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const conversationsInviteHandler = new Hono().post(
  '/conversations.invite',
  sValidator('header', z.object({ token: z.string().exactOptional() })),
  sValidator(
    'form',
    z.object({
      channel: z
        .string()
        .meta({ description: 'The ID of the public or private channel to invite user(s) to.' })
        .exactOptional(),
      users: z
        .string()
        .meta({
          description: 'A comma separated list of user IDs. Up to 1000 users may be listed.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
