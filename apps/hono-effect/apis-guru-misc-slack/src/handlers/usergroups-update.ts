import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const usergroupsUpdateHandler = new Hono().post(
  '/usergroups.update',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        channels: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A comma separated string of encoded channel IDs for which the User Group uses as a default.',
          }),
        ),
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'A short description of the User Group.' }),
        ),
        handle: Schema.optionalKey(
          Schema.String.annotate({
            description: 'A mention handle. Must be unique among channels, users and User Groups.',
          }),
        ),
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
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'A name for the User Group. Must be unique among User Groups.',
          }),
        ),
        usergroup: Schema.String.annotate({
          description: 'The encoded ID of the User Group to update.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
