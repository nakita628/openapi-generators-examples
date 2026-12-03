import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminUsersInviteHandler = new Hono().post(
  '/admin.users.invite',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      channel_ids: z
        .string()
        .meta({
          description:
            'A comma-separated list of `channel_id`s for this user to join. At least one channel is required.',
        }),
      custom_message: z
        .string()
        .meta({ description: 'An optional message to send to the user in the invite email.' })
        .exactOptional(),
      email: z.string().meta({ description: 'The email address of the person to invite.' }),
      guest_expiration_ts: z
        .string()
        .meta({
          description:
            'Timestamp when guest account should be disabled. Only include this timestamp if you are inviting a guest user and you want their account to expire on a certain date.',
        })
        .exactOptional(),
      is_restricted: z
        .stringbool()
        .meta({ description: 'Is this user a multi-channel guest user? (default: false)' })
        .exactOptional(),
      is_ultra_restricted: z
        .stringbool()
        .meta({ description: 'Is this user a single channel guest user? (default: false)' })
        .exactOptional(),
      real_name: z.string().meta({ description: 'Full name of the user.' }).exactOptional(),
      resend: z
        .stringbool()
        .meta({
          description:
            'Allow this invite to be resent in the future if a user has not signed up yet. (default: false)',
        })
        .exactOptional(),
      team_id: z.string().meta({ description: 'The ID (`T1234`) of the workspace.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
