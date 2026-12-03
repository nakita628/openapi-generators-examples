import { t, type UnwrapSchema } from 'elysia'
import { BoardSchema, CardSchema, MemberSchema, OrganizationSchema } from '../../components/schemas'

export const SearchModel = {
  getSearchQuery: t.Object({
    query: t.String({ minLength: 1, maxLength: 16834 }),
    idBoards: t.Optional(
      t.Union([
        t.Literal('mine'),
        t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
      ]),
    ),
    idOrganizations: t.Optional(t.String()),
    idCards: t.Optional(t.String()),
    modelTypes: t.Optional(t.String({ default: 'all' })),
    board_fields: t.Optional(t.String({ default: 'name,idOrganization' })),
    boards_limit: t.Optional(t.Integer({ maximum: 1000, default: 10 })),
    board_organization: t.Optional(t.Boolean({ default: false })),
    card_fields: t.Optional(t.String({ default: 'all' })),
    cards_limit: t.Optional(t.Integer({ maximum: 1000, default: 10 })),
    cards_page: t.Optional(t.Number({ maximum: 100, default: 0 })),
    card_board: t.Optional(t.Boolean({ default: false })),
    card_list: t.Optional(t.Boolean({ default: false })),
    card_members: t.Optional(t.Boolean({ default: false })),
    card_stickers: t.Optional(t.Boolean({ default: false })),
    card_attachments: t.Optional(t.String({ default: 'false' })),
    organization_fields: t.Optional(t.String({ default: 'name,displayName' })),
    organizations_limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: '10' }),
    ),
    member_fields: t.Optional(
      t.String({ default: 'avatarHash,fullName,initials,username,confirmed' }),
    ),
    members_limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: '10' }),
    ),
    partial: t.Optional(t.Boolean({ default: false })),
  }),
  getSearchResponse200: t.Array(
    t.Union([MemberSchema, CardSchema, BoardSchema, OrganizationSchema]),
  ),
  getSearchMembersQuery: t.Object({
    query: t.String({ minLength: 1, maxLength: 16394 }),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 20, default: 8 }),
    ),
    idBoard: t.Optional(
      t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    ),
    idOrganization: t.Optional(
      t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    ),
    onlyOrgMembers: t.Optional(t.Boolean({ default: false })),
  }),
  getSearchMembersResponse200: t.Array(MemberSchema),
} as const

export type SearchModel = { [k in keyof typeof SearchModel]: UnwrapSchema<(typeof SearchModel)[k]> }
