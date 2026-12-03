import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BoardSchema,
  CardSchema,
  MemberSchema,
  OrganizationSchema,
  TrelloIDSchema,
} from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
    .input(
      type({
        query: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 16834 || ctx.mustBe('at most 16834 characters'),
          ),
        'idBoards?': type("'mine'").or(TrelloIDSchema),
        'idOrganizations?': 'string',
        'idCards?': 'string',
        'modelTypes?': 'string',
        'board_fields?': 'string',
        'boards_limit?': 'number.integer <= 1000',
        'board_organization?': 'boolean',
        'card_fields?': 'string',
        'cards_limit?': 'number.integer <= 1000',
        'cards_page?': 'number <= 100',
        'card_board?': 'boolean',
        'card_list?': 'boolean',
        'card_members?': 'boolean',
        'card_stickers?': 'boolean',
        'card_attachments?': 'string',
        'organization_fields?': 'string',
        'organizations_limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'member_fields?': 'string',
        'members_limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'partial?': 'boolean',
      }),
    )
    .output(
      type(
        type(type(type(MemberSchema).or(CardSchema)).or(BoardSchema)).or(OrganizationSchema),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchMembers: t.procedure
    .input(
      type({
        query: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 16394 || ctx.mustBe('at most 16394 characters'),
          ),
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 20',
        'idBoard?': TrelloIDSchema,
        'idOrganization?': TrelloIDSchema,
        'onlyOrgMembers?': 'boolean',
      }),
    )
    .output(type(MemberSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
