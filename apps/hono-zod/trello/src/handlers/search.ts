import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TrelloIDSchema } from '../components'

export const searchHandler = new Hono()
  .get(
    '/search',
    sValidator(
      'query',
      z.object({
        query: z.string().min(1).max(16834),
        idBoards: z.union([z.literal('mine'), TrelloIDSchema]).exactOptional(),
        idOrganizations: z.string().exactOptional(),
        idCards: z.string().exactOptional(),
        modelTypes: z.string().default('all').exactOptional(),
        board_fields: z.string().default('name,idOrganization').exactOptional(),
        boards_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(1000),
          )
          .default(10)
          .exactOptional(),
        board_organization: z.stringbool().default(false).exactOptional(),
        card_fields: z.string().default('all').exactOptional(),
        cards_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(1000),
          )
          .default(10)
          .exactOptional(),
        cards_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().max(100),
          )
          .default(0)
          .exactOptional(),
        card_board: z.stringbool().default(false).exactOptional(),
        card_list: z.stringbool().default(false).exactOptional(),
        card_members: z.stringbool().default(false).exactOptional(),
        card_stickers: z.stringbool().default(false).exactOptional(),
        card_attachments: z.string().default('false').exactOptional(),
        organization_fields: z.string().default('name,displayName').exactOptional(),
        organizations_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        member_fields: z
          .string()
          .default('avatarHash,fullName,initials,username,confirmed')
          .exactOptional(),
        members_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        partial: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/members/',
    sValidator(
      'query',
      z.object({
        query: z.string().min(1).max(16394),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().max(20),
          )
          .default(8)
          .exactOptional(),
        idBoard: TrelloIDSchema.exactOptional(),
        idOrganization: TrelloIDSchema.exactOptional(),
        onlyOrgMembers: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
