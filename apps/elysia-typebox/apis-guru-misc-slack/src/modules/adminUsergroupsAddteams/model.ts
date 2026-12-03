import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminUsergroupsAddteamsModel = {
  admin_usergroups_addTeamsHeaders: t.Object({ token: t.String() }),
  admin_usergroups_addTeamsBody: t.Object({
    auto_provision: t.Optional(
      t.BooleanString({
        description:
          'When `true`, this method automatically creates new workspace accounts for the IDP group members.',
      }),
    ),
    team_ids: t.String({
      description:
        'A comma separated list of encoded team (workspace) IDs. Each workspace *MUST* belong to the organization associated with the token.',
    }),
    usergroup_id: t.String({ description: 'An encoded usergroup (IDP Group) ID.' }),
  }),
  admin_usergroups_addTeamsResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  admin_usergroups_addTeamsResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type AdminUsergroupsAddteamsModel = {
  [k in keyof typeof AdminUsergroupsAddteamsModel]: UnwrapSchema<
    (typeof AdminUsergroupsAddteamsModel)[k]
  >
}
