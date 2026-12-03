import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminTeamsSettingsSeticonModel = {
  admin_teams_settings_setIconBody: t.Object({
    image_url: t.String({ description: 'Image URL for the icon' }),
    team_id: t.String({ description: 'ID for the workspace to set the icon for.' }),
    token: t.String({ description: 'Authentication token. Requires scope: `admin.teams:write`' }),
  }),
  admin_teams_settings_setIconResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  admin_teams_settings_setIconResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type AdminTeamsSettingsSeticonModel = {
  [k in keyof typeof AdminTeamsSettingsSeticonModel]: UnwrapSchema<
    (typeof AdminTeamsSettingsSeticonModel)[k]
  >
}
