import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const callsAddHandler = new Hono().post(
  '/calls.add',
  tbValidator('header', Type.Object({ token: Type.String() })),
  tbValidator(
    'form',
    Type.Object({
      created_by: Type.Optional(
        Type.String({
          description:
            'The valid Slack user ID of the user who created this Call. When this method is called with a user token, the `created_by` field is optional and defaults to the authed user of the token. Otherwise, the field is required.',
        }),
      ),
      date_start: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      desktop_app_join_url: Type.Optional(
        Type.String({
          description:
            'When supplied, available Slack clients will attempt to directly launch the 3rd-party Call with this URL.',
        }),
      ),
      external_display_id: Type.Optional(
        Type.String({
          description:
            'An optional, human-readable ID supplied by the 3rd-party Call provider. If supplied, this ID will be displayed in the Call object.',
        }),
      ),
      external_unique_id: Type.String({
        description:
          'An ID supplied by the 3rd-party Call provider. It must be unique across all Calls from that service.',
      }),
      join_url: Type.String({ description: 'The URL required for a client to join the Call.' }),
      title: Type.Optional(Type.String({ description: 'The name of the Call.' })),
      users: Type.Optional(
        Type.String({
          description:
            'The list of users to register as participants in the Call. [Read more on how to specify users here](/apis/calls#users).',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
