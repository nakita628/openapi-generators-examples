import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminTeamsSettingsSetdiscoverabilityModel = {
  admin_teams_settings_setDiscoverabilityHeaders: t.Object({ token: t.String() }),
  admin_teams_settings_setDiscoverabilityBody: t.Object({
    discoverability: t.String({
      description:
        "This workspace's discovery setting. It must be set to one of `open`, `invite_only`, `closed`, or `unlisted`.",
    }),
    team_id: t.String({ description: 'The ID of the workspace to set discoverability on.' }),
  }),
  admin_teams_settings_setDiscoverabilityResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  admin_teams_settings_setDiscoverabilityResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type AdminTeamsSettingsSetdiscoverabilityModel = {
  [k in keyof typeof AdminTeamsSettingsSetdiscoverabilityModel]: UnwrapSchema<
    (typeof AdminTeamsSettingsSetdiscoverabilityModel)[k]
  >
}
