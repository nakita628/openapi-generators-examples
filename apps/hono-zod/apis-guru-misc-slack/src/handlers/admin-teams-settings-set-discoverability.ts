import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminTeamsSettingsSetDiscoverabilityHandler = new Hono().post(
  '/admin.teams.settings.setDiscoverability',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      discoverability: z
        .string()
        .meta({
          description:
            "This workspace's discovery setting. It must be set to one of `open`, `invite_only`, `closed`, or `unlisted`.",
        }),
      team_id: z
        .string()
        .meta({ description: 'The ID of the workspace to set discoverability on.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
