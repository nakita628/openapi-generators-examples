import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const adminUsergroupsRemoveChannelsHandler = new Hono().post(
  '/admin.usergroups.removeChannels',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        channel_ids: Schema.String.annotate({
          description: 'Comma-separated string of channel IDs',
        }),
        usergroup_id: Schema.String.annotate({ description: 'ID of the IDP Group' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
