import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminAppsRestrictModel = {
  admin_apps_restrictHeaders: t.Object({ token: t.String() }),
  admin_apps_restrictBody: t.Object({
    app_id: t.Optional(t.String({ description: 'The id of the app to restrict.' })),
    request_id: t.Optional(t.String({ description: 'The id of the request to restrict.' })),
    team_id: t.Optional(t.String()),
  }),
  admin_apps_restrictResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  admin_apps_restrictResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type AdminAppsRestrictModel = {
  [k in keyof typeof AdminAppsRestrictModel]: UnwrapSchema<(typeof AdminAppsRestrictModel)[k]>
}
