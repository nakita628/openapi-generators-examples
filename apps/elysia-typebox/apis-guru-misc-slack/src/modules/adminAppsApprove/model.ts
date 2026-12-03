import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminAppsApproveModel = {
  admin_apps_approveHeaders: t.Object({ token: t.String() }),
  admin_apps_approveBody: t.Object({
    app_id: t.Optional(t.String({ description: 'The id of the app to approve.' })),
    request_id: t.Optional(t.String({ description: 'The id of the request to approve.' })),
    team_id: t.Optional(t.String()),
  }),
  admin_apps_approveResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  admin_apps_approveResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type AdminAppsApproveModel = {
  [k in keyof typeof AdminAppsApproveModel]: UnwrapSchema<(typeof AdminAppsApproveModel)[k]>
}
