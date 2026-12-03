import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const adminUsergroupsAddChannelsHandler = new Hono().post(
  '/admin.usergroups.addChannels',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        channel_ids: Schema.String.annotate({
          description: 'Comma separated string of channel IDs.',
        }),
        team_id: Schema.optionalKey(
          Schema.String.annotate({ description: 'The workspace to add default channels in.' }),
        ),
        usergroup_id: Schema.String.annotate({
          description: 'ID of the IDP group to add default channels for.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
