import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const callsUpdateHandler = new Hono().post(
  '/calls.update',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        desktop_app_join_url: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'When supplied, available Slack clients will attempt to directly launch the 3rd-party Call with this URL.',
          }),
        ),
        id: Schema.String.annotate({
          description: '`id` returned by the [`calls.add`](/methods/calls.add) method.',
        }),
        join_url: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The URL required for a client to join the Call.',
          }),
        ),
        title: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the Call.' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
