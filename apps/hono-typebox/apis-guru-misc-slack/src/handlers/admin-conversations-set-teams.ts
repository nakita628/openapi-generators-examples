import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const adminConversationsSetTeamsHandler = new Hono().post(
  '/admin.conversations.setTeams',
  tbValidator('header', Type.Object({ token: Type.String() })),
  tbValidator(
    'form',
    Type.Object({
      channel_id: Type.String({
        description: 'The encoded `channel_id` to add or remove to workspaces.',
      }),
      org_channel: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      target_team_ids: Type.Optional(
        Type.String({
          description:
            'A comma-separated list of workspaces to which the channel should be shared. Not required if the channel is being shared org-wide.',
        }),
      ),
      team_id: Type.Optional(
        Type.String({
          description:
            'The workspace to which the channel belongs. Omit this argument if the channel is a cross-workspace shared channel.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
