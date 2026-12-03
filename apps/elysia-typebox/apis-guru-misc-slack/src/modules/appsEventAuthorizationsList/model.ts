import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AppsEventAuthorizationsListModel = {
  apps_event_authorizations_listQuery: t.Object({
    event_context: t.String(),
    cursor: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  apps_event_authorizations_listHeaders: t.Object({ token: t.String() }),
  apps_event_authorizations_listResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  apps_event_authorizations_listResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type AppsEventAuthorizationsListModel = {
  [k in keyof typeof AppsEventAuthorizationsListModel]: UnwrapSchema<
    (typeof AppsEventAuthorizationsListModel)[k]
  >
}
