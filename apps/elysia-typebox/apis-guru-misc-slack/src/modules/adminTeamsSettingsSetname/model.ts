import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminTeamsSettingsSetnameModel = {
  admin_teams_settings_setNameHeaders: t.Object({ token: t.String() }),
  admin_teams_settings_setNameBody: t.Object({
    name: t.String({ description: 'The new name of the workspace.' }),
    team_id: t.String({ description: 'ID for the workspace to set the name for.' }),
  }),
  admin_teams_settings_setNameResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  admin_teams_settings_setNameResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type AdminTeamsSettingsSetnameModel = {
  [k in keyof typeof AdminTeamsSettingsSetnameModel]: UnwrapSchema<
    (typeof AdminTeamsSettingsSetnameModel)[k]
  >
}
