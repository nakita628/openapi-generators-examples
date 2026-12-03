import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminTeamsSettingsSetdescriptionModel = {
  admin_teams_settings_setDescriptionHeaders: t.Object({ token: t.String() }),
  admin_teams_settings_setDescriptionBody: t.Object({
    description: t.String({ description: 'The new description for the workspace.' }),
    team_id: t.String({ description: 'ID for the workspace to set the description for.' }),
  }),
  admin_teams_settings_setDescriptionResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  admin_teams_settings_setDescriptionResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type AdminTeamsSettingsSetdescriptionModel = {
  [k in keyof typeof AdminTeamsSettingsSetdescriptionModel]: UnwrapSchema<
    (typeof AdminTeamsSettingsSetdescriptionModel)[k]
  >
}
