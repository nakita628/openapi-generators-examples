import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const invitesHandler = new Hono().post(
  '/invites/create-multiple.json',
  sValidator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
  sValidator(
    'json',
    z.object({
      email: z
        .string()
        .meta({
          description:
            'pass 1 email per invite to be generated. other properties\nwill be shared by each invite.',
          examples: [['not-a-user-yet-1@example.com', 'not-a-user-yet-2@example.com']],
        })
        .exactOptional(),
      skip_email: z.boolean().default(false).exactOptional(),
      custom_message: z
        .string()
        .meta({ description: 'optional, for email invites' })
        .exactOptional(),
      max_redemptions_allowed: z
        .int()
        .default(1)
        .meta({ description: 'optional, for link invites', examples: [5] })
        .exactOptional(),
      topic_id: z.int().exactOptional(),
      group_ids: z
        .string()
        .meta({
          description:
            'Optional, either this or `group_names`. Comma separated\nlist for multiple ids.',
          examples: ['42,43'],
        })
        .exactOptional(),
      group_names: z
        .string()
        .meta({
          description:
            'Optional, either this or `group_ids`. Comma separated\nlist for multiple names.',
          examples: ['foo,bar'],
        })
        .exactOptional(),
      expires_at: z
        .string()
        .meta({
          description: 'optional, if not supplied, the invite_expiry_days site\nsetting is used',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
