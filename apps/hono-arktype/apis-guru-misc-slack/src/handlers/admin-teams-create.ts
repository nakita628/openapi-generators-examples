import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adminTeamsCreateHandler = new Hono().post(
  '/admin.teams.create',
  sValidator('header', type({ token: 'string' })),
  sValidator(
    'form',
    type({
      'team_description?': type('string').describe('Description for the team.'),
      'team_discoverability?': type('string').describe(
        "Who can join the team. A team's discoverability can be `open`, `closed`, `invite_only`, or `unlisted`.",
      ),
      team_domain: type('string').describe('Team domain (for example, slacksoftballteam).'),
      team_name: type('string').describe('Team name (for example, Slack Softball Team).'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
