import { t, type UnwrapSchema } from 'elysia'

export const TeamModel = {
  teamAddMemberQuery: t.Object({ team_id: t.Optional(t.String()) }),
  teamInfoQuery: t.Object({ team_id: t.Optional(t.String()) }),
  teamInvitesQuery: t.Object({ email_address: t.Optional(t.String()) }),
  teamMembersParams: t.Object({ team_id: t.String() }),
  teamMembersQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 20 })),
  }),
  teamSettingsGetQuery: t.Object({ team_id: t.Optional(t.String()) }),
  teamSettingsUpdateQuery: t.Object({ team_id: t.Optional(t.String()) }),
  teamSubTeamsParams: t.Object({ team_id: t.String() }),
  teamSubTeamsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 20 })),
  }),
} as const

export type TeamModel = { [k in keyof typeof TeamModel]: UnwrapSchema<(typeof TeamModel)[k]> }
