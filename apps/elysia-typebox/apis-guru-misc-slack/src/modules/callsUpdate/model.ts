import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const CallsUpdateModel = {
  calls_updateHeaders: t.Object({ token: t.String() }),
  calls_updateBody: t.Object({
    desktop_app_join_url: t.Optional(
      t.String({
        description:
          'When supplied, available Slack clients will attempt to directly launch the 3rd-party Call with this URL.',
      }),
    ),
    id: t.String({ description: '`id` returned by the [`calls.add`](/methods/calls.add) method.' }),
    join_url: t.Optional(
      t.String({ description: 'The URL required for a client to join the Call.' }),
    ),
    title: t.Optional(t.String({ description: 'The name of the Call.' })),
  }),
  calls_updateResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  calls_updateResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type CallsUpdateModel = {
  [k in keyof typeof CallsUpdateModel]: UnwrapSchema<(typeof CallsUpdateModel)[k]>
}
