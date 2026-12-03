import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const searchHandler = new Hono()
  .get(
    '/search',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String(),
        idBoards: Type.Optional(Type.String({ default: 'mine' })),
        idOrganizations: Type.String(),
        idCards: Type.Optional(Type.String()),
        modelTypes: Type.Optional(Type.String({ default: 'all' })),
        board_fields: Type.Optional(Type.String({ default: 'name and idOrganization' })),
        boards_limit: Type.Optional(Type.String({ default: '10' })),
        card_fields: Type.Optional(Type.String({ default: 'all' })),
        cards_limit: Type.Optional(Type.String({ default: '10' })),
        cards_page: Type.Optional(Type.String({ default: '0' })),
        card_board: Type.Optional(Type.String()),
        card_list: Type.Optional(Type.String()),
        card_members: Type.Optional(Type.String()),
        card_stickers: Type.Optional(Type.String()),
        card_attachments: Type.Optional(Type.String()),
        organization_fields: Type.Optional(Type.String({ default: 'name and displayName' })),
        organizations_limit: Type.Optional(Type.String({ default: '10' })),
        member_fields: Type.Optional(
          Type.String({ default: 'avatarHash, fullName, initials, username and confirmed' }),
        ),
        members_limit: Type.Optional(Type.String({ default: '10' })),
        partial: Type.Optional(Type.String()),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/members',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String(),
        limit: Type.Optional(Type.String({ default: '8' })),
        idBoard: Type.Optional(Type.String()),
        idOrganization: Type.Optional(Type.String()),
        onlyOrgMembers: Type.Optional(Type.String()),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
