import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
      z.object({
        query: z.string(),
        idBoards: z.string().default('mine').exactOptional(),
        idOrganizations: z.string(),
        idCards: z.string().exactOptional(),
        modelTypes: z.string().default('all').exactOptional(),
        board_fields: z.string().default('name and idOrganization').exactOptional(),
        boards_limit: z.string().default('10').exactOptional(),
        card_fields: z.string().default('all').exactOptional(),
        cards_limit: z.string().default('10').exactOptional(),
        cards_page: z.string().default('0').exactOptional(),
        card_board: z.string().exactOptional(),
        card_list: z.string().exactOptional(),
        card_members: z.string().exactOptional(),
        card_stickers: z.string().exactOptional(),
        card_attachments: z.string().exactOptional(),
        organization_fields: z.string().default('name and displayName').exactOptional(),
        organizations_limit: z.string().default('10').exactOptional(),
        member_fields: z
          .string()
          .default('avatarHash, fullName, initials, username and confirmed')
          .exactOptional(),
        members_limit: z.string().default('10').exactOptional(),
        partial: z.string().exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        query: z.string(),
        limit: z.string().default('8').exactOptional(),
        idBoard: z.string().exactOptional(),
        idOrganization: z.string().exactOptional(),
        onlyOrgMembers: z.string().exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
