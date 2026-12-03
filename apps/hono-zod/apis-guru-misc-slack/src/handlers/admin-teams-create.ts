import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminTeamsCreateHandler = new Hono().post(
  '/admin.teams.create',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      team_description: z
        .string()
        .meta({ description: 'Description for the team.' })
        .exactOptional(),
      team_discoverability: z
        .string()
        .meta({
          description:
            "Who can join the team. A team's discoverability can be `open`, `closed`, `invite_only`, or `unlisted`.",
        })
        .exactOptional(),
      team_domain: z
        .string()
        .meta({ description: 'Team domain (for example, slacksoftballteam).' }),
      team_name: z.string().meta({ description: 'Team name (for example, Slack Softball Team).' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
