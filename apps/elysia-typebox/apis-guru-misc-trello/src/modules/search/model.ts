import { t, type UnwrapSchema } from 'elysia'

export const SearchModel = {
  getSearchQuery: t.Object({
    query: t.String(),
    idBoards: t.Optional(t.String({ default: 'mine' })),
    idOrganizations: t.String(),
    idCards: t.Optional(t.String()),
    modelTypes: t.Optional(t.String({ default: 'all' })),
    board_fields: t.Optional(t.String({ default: 'name and idOrganization' })),
    boards_limit: t.Optional(t.String({ default: '10' })),
    card_fields: t.Optional(t.String({ default: 'all' })),
    cards_limit: t.Optional(t.String({ default: '10' })),
    cards_page: t.Optional(t.String({ default: '0' })),
    card_board: t.Optional(t.String()),
    card_list: t.Optional(t.String()),
    card_members: t.Optional(t.String()),
    card_stickers: t.Optional(t.String()),
    card_attachments: t.Optional(t.String()),
    organization_fields: t.Optional(t.String({ default: 'name and displayName' })),
    organizations_limit: t.Optional(t.String({ default: '10' })),
    member_fields: t.Optional(
      t.String({ default: 'avatarHash, fullName, initials, username and confirmed' }),
    ),
    members_limit: t.Optional(t.String({ default: '10' })),
    partial: t.Optional(t.String()),
    key: t.String(),
    token: t.String(),
  }),
  getSearchMembersQuery: t.Object({
    query: t.String(),
    limit: t.Optional(t.String({ default: '8' })),
    idBoard: t.Optional(t.String()),
    idOrganization: t.Optional(t.String()),
    onlyOrgMembers: t.Optional(t.String()),
    key: t.String(),
    token: t.String(),
  }),
} as const

export type SearchModel = { [k in keyof typeof SearchModel]: UnwrapSchema<(typeof SearchModel)[k]> }
