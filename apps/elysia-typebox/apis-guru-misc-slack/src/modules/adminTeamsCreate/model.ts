import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminTeamsCreateModel = {
  admin_teams_createHeaders: t.Object({ token: t.String() }),
  admin_teams_createBody: t.Object({
    team_description: t.Optional(t.String({ description: 'Description for the team.' })),
    team_discoverability: t.Optional(
      t.String({
        description:
          "Who can join the team. A team's discoverability can be `open`, `closed`, `invite_only`, or `unlisted`.",
      }),
    ),
    team_domain: t.String({ description: 'Team domain (for example, slacksoftballteam).' }),
    team_name: t.String({ description: 'Team name (for example, Slack Softball Team).' }),
  }),
  admin_teams_createResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  admin_teams_createResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type AdminTeamsCreateModel = {
  [k in keyof typeof AdminTeamsCreateModel]: UnwrapSchema<(typeof AdminTeamsCreateModel)[k]>
}
