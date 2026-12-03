import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const CallsAddModel = {
  calls_addHeaders: t.Object({ token: t.String() }),
  calls_addBody: t.Object({
    created_by: t.Optional(
      t.String({
        description:
          'The valid Slack user ID of the user who created this Call. When this method is called with a user token, the `created_by` field is optional and defaults to the authed user of the token. Otherwise, the field is required.',
      }),
    ),
    date_start: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Call start time in UTC UNIX timestamp format',
      }),
    ),
    desktop_app_join_url: t.Optional(
      t.String({
        description:
          'When supplied, available Slack clients will attempt to directly launch the 3rd-party Call with this URL.',
      }),
    ),
    external_display_id: t.Optional(
      t.String({
        description:
          'An optional, human-readable ID supplied by the 3rd-party Call provider. If supplied, this ID will be displayed in the Call object.',
      }),
    ),
    external_unique_id: t.String({
      description:
        'An ID supplied by the 3rd-party Call provider. It must be unique across all Calls from that service.',
    }),
    join_url: t.String({ description: 'The URL required for a client to join the Call.' }),
    title: t.Optional(t.String({ description: 'The name of the Call.' })),
    users: t.Optional(
      t.String({
        description:
          'The list of users to register as participants in the Call. [Read more on how to specify users here](/apis/calls#users).',
      }),
    ),
  }),
  calls_addResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  calls_addResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type CallsAddModel = {
  [k in keyof typeof CallsAddModel]: UnwrapSchema<(typeof CallsAddModel)[k]>
}
