import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const adminUsergroupsAddTeamsHandler = new Hono().post(
  '/admin.usergroups.addTeams',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        auto_provision: Schema.optionalKey(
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
                'When `true`, this method automatically creates new workspace accounts for the IDP group members.',
            }),
        ),
        team_ids: Schema.String.annotate({
          description:
            'A comma separated list of encoded team (workspace) IDs. Each workspace *MUST* belong to the organization associated with the token.',
        }),
        usergroup_id: Schema.String.annotate({
          description: 'An encoded usergroup (IDP Group) ID.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
