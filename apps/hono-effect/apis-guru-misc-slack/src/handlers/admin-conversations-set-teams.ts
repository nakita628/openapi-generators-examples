import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const adminConversationsSetTeamsHandler = new Hono().post(
  '/admin.conversations.setTeams',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        channel_id: Schema.String.annotate({
          description: 'The encoded `channel_id` to add or remove to workspaces.',
        }),
        org_channel: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({ description: 'True if channel has to be converted to an org channel' }),
        ),
        target_team_ids: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A comma-separated list of workspaces to which the channel should be shared. Not required if the channel is being shared org-wide.',
          }),
        ),
        team_id: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The workspace to which the channel belongs. Omit this argument if the channel is a cross-workspace shared channel.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
