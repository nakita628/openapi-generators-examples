import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const adminTeamsCreateHandler = new Hono().post(
  '/admin.teams.create',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        team_description: Schema.optionalKey(
          Schema.String.annotate({ description: 'Description for the team.' }),
        ),
        team_discoverability: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Who can join the team. A team's discoverability can be `open`, `closed`, `invite_only`, or `unlisted`.",
          }),
        ),
        team_domain: Schema.String.annotate({
          description: 'Team domain (for example, slacksoftballteam).',
        }),
        team_name: Schema.String.annotate({
          description: 'Team name (for example, Slack Softball Team).',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
