import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminConversationsCreateHandler = new Hono().post(
  '/admin.conversations.create',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      description: z
        .string()
        .meta({ description: 'Description of the public or private channel to create.' })
        .exactOptional(),
      is_private: z
        .stringbool()
        .meta({
          description: 'When `true`, creates a private channel instead of a public channel',
        }),
      name: z.string().meta({ description: 'Name of the public or private channel to create.' }),
      org_wide: z
        .stringbool()
        .meta({
          description:
            'When `true`, the channel will be available org-wide. Note: if the channel is not `org_wide=true`, you must specify a `team_id` for this channel',
        })
        .exactOptional(),
      team_id: z
        .string()
        .meta({
          description:
            'The workspace to create the channel in. Note: this argument is required unless you set `org_wide=true`.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
