import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const adminTeamsSettingsSetDiscoverabilityHandler = new Hono().post(
  '/admin.teams.settings.setDiscoverability',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        discoverability: Schema.String.annotate({
          description:
            "This workspace's discovery setting. It must be set to one of `open`, `invite_only`, `closed`, or `unlisted`.",
        }),
        team_id: Schema.String.annotate({
          description: 'The ID of the workspace to set discoverability on.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
