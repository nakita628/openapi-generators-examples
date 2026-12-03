import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const adminTeamsCreateHandler = new Hono().post(
  '/admin.teams.create',
  tbValidator('header', Type.Object({ token: Type.String() })),
  tbValidator(
    'form',
    Type.Object({
      team_description: Type.Optional(Type.String({ description: 'Description for the team.' })),
      team_discoverability: Type.Optional(
        Type.String({
          description:
            "Who can join the team. A team's discoverability can be `open`, `closed`, `invite_only`, or `unlisted`.",
        }),
      ),
      team_domain: Type.String({ description: 'Team domain (for example, slacksoftballteam).' }),
      team_name: Type.String({ description: 'Team name (for example, Slack Softball Team).' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
