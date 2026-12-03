import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminTeamsSettingsInfoModel = {
  admin_teams_settings_infoQuery: t.Object({ team_id: t.String() }),
  admin_teams_settings_infoHeaders: t.Object({ token: t.String() }),
  admin_teams_settings_infoResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  admin_teams_settings_infoResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type AdminTeamsSettingsInfoModel = {
  [k in keyof typeof AdminTeamsSettingsInfoModel]: UnwrapSchema<
    (typeof AdminTeamsSettingsInfoModel)[k]
  >
}
