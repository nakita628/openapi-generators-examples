import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const adminUsersAssignHandler = new Hono().post(
  '/admin.users.assign',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        channel_ids: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Comma separated values of channel IDs to add user in the new workspace.',
          }),
        ),
        is_restricted: Schema.optionalKey(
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
            .annotate({ description: 'True if user should be added to the workspace as a guest.' }),
        ),
        is_ultra_restricted: Schema.optionalKey(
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
            .annotate({
              description:
                'True if user should be added to the workspace as a single-channel guest.',
            }),
        ),
        team_id: Schema.String.annotate({ description: 'The ID (`T1234`) of the workspace.' }),
        user_id: Schema.String.annotate({
          description: 'The ID of the user to add to the workspace.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
