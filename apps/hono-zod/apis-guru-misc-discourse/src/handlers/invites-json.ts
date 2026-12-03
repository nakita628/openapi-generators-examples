import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const invitesJsonHandler = new Hono().post(
  '/invites.json',
  sValidator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
  sValidator(
    'json',
    z.object({
      custom_message: z
        .string()
        .meta({ description: 'optional, for email invites' })
        .exactOptional(),
      email: z
        .string()
        .meta({
          description: 'required for email invites only',
          examples: ['not-a-user-yet@example.com'],
        })
        .exactOptional(),
      expires_at: z
        .string()
        .meta({
          description: 'optional, if not supplied, the invite_expiry_days site\nsetting is used',
        })
        .exactOptional(),
      group_id: z
        .int()
        .meta({ description: 'optional, either this or `group_names`' })
        .exactOptional(),
      group_names: z
        .string()
        .meta({ description: 'optional, either this or `group_id`' })
        .exactOptional(),
      max_redemptions_allowed: z
        .int()
        .default(1)
        .meta({ description: 'optional, for link invites', examples: [5] })
        .exactOptional(),
      skip_email: z.boolean().default(false).exactOptional(),
      topic_id: z.int().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
