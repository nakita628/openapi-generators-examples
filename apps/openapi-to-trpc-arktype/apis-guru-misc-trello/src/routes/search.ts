import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
    .input(
      type({
        query: 'string',
        'idBoards?': 'string',
        idOrganizations: 'string',
        'idCards?': 'string',
        'modelTypes?': 'string',
        'board_fields?': 'string',
        'boards_limit?': 'string',
        'card_fields?': 'string',
        'cards_limit?': 'string',
        'cards_page?': 'string',
        'card_board?': 'string',
        'card_list?': 'string',
        'card_members?': 'string',
        'card_stickers?': 'string',
        'card_attachments?': 'string',
        'organization_fields?': 'string',
        'organizations_limit?': 'string',
        'member_fields?': 'string',
        'members_limit?': 'string',
        'partial?': 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchMembers: t.procedure
    .input(
      type({
        query: 'string',
        'limit?': 'string',
        'idBoard?': 'string',
        'idOrganization?': 'string',
        'onlyOrgMembers?': 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
