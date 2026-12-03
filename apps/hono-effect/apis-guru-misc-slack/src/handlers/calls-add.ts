import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const callsAddHandler = new Hono().post(
  '/calls.add',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        created_by: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The valid Slack user ID of the user who created this Call. When this method is called with a user token, the `created_by` field is optional and defaults to the authed user of the token. Otherwise, the field is required.',
          }),
        ),
        date_start: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ description: 'Call start time in UTC UNIX timestamp format' }),
        ),
        desktop_app_join_url: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'When supplied, available Slack clients will attempt to directly launch the 3rd-party Call with this URL.',
          }),
        ),
        external_display_id: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'An optional, human-readable ID supplied by the 3rd-party Call provider. If supplied, this ID will be displayed in the Call object.',
          }),
        ),
        external_unique_id: Schema.String.annotate({
          description:
            'An ID supplied by the 3rd-party Call provider. It must be unique across all Calls from that service.',
        }),
        join_url: Schema.String.annotate({
          description: 'The URL required for a client to join the Call.',
        }),
        title: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the Call.' })),
        users: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The list of users to register as participants in the Call. [Read more on how to specify users here](/apis/calls#users).',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
