import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adminTeamsCreateHandler = new Hono().post(
  '/admin.teams.create',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.object({
      team_description: v.optional(v.pipe(v.string(), v.description('Description for the team.'))),
      team_discoverability: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Who can join the team. A team's discoverability can be `open`, `closed`, `invite_only`, or `unlisted`.",
          ),
        ),
      ),
      team_domain: v.pipe(
        v.string(),
        v.description('Team domain (for example, slacksoftballteam).'),
      ),
      team_name: v.pipe(v.string(), v.description('Team name (for example, Slack Softball Team).')),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
