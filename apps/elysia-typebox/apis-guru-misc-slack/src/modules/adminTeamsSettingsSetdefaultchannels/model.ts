import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminTeamsSettingsSetdefaultchannelsModel = {
  admin_teams_settings_setDefaultChannelsBody: t.Object({
    channel_ids: t.String({ description: 'An array of channel IDs.' }),
    team_id: t.String({ description: 'ID for the workspace to set the default channel for.' }),
    token: t.String({ description: 'Authentication token. Requires scope: `admin.teams:write`' }),
  }),
  admin_teams_settings_setDefaultChannelsResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  admin_teams_settings_setDefaultChannelsResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type AdminTeamsSettingsSetdefaultchannelsModel = {
  [k in keyof typeof AdminTeamsSettingsSetdefaultchannelsModel]: UnwrapSchema<
    (typeof AdminTeamsSettingsSetdefaultchannelsModel)[k]
  >
}
