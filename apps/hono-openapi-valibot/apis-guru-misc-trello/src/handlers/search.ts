import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const searchHandler = new Hono()
  .get(
    '/search',
    describeRoute({
      operationId: 'getSearch',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      summary: 'getSearch()',
      tags: ['search'],
    }),
    validator(
      'query',
      v.object({
        query: v.string(),
        idBoards: v.optional(v.string(), 'mine'),
        idOrganizations: v.string(),
        idCards: v.optional(v.string()),
        modelTypes: v.optional(v.string(), 'all'),
        board_fields: v.optional(v.string(), 'name and idOrganization'),
        boards_limit: v.optional(v.string(), '10'),
        card_fields: v.optional(v.string(), 'all'),
        cards_limit: v.optional(v.string(), '10'),
        cards_page: v.optional(v.string(), '0'),
        card_board: v.optional(v.string()),
        card_list: v.optional(v.string()),
        card_members: v.optional(v.string()),
        card_stickers: v.optional(v.string()),
        card_attachments: v.optional(v.string()),
        organization_fields: v.optional(v.string(), 'name and displayName'),
        organizations_limit: v.optional(v.string(), '10'),
        member_fields: v.optional(
          v.string(),
          'avatarHash, fullName, initials, username and confirmed',
        ),
        members_limit: v.optional(v.string(), '10'),
        partial: v.optional(v.string()),
        key: v.string(),
        token: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/members',
    describeRoute({
      operationId: 'getSearchMembers',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      summary: 'getSearchMembers()',
      tags: ['search'],
    }),
    validator(
      'query',
      v.object({
        query: v.string(),
        limit: v.optional(v.string(), '8'),
        idBoard: v.optional(v.string()),
        idOrganization: v.optional(v.string()),
        onlyOrgMembers: v.optional(v.string()),
        key: v.string(),
        token: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
