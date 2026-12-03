import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const usergroupsUsersUpdateHandler = new Hono().post(
  '/usergroups.users.update',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        include_count: Schema.optionalKey(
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
            .annotate({ description: 'Include the number of users in the User Group.' }),
        ),
        usergroup: Schema.String.annotate({
          description: 'The encoded ID of the User Group to update.',
        }),
        users: Schema.String.annotate({
          description:
            'A comma separated string of encoded user IDs that represent the entire list of users for the User Group.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
