import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const listsRouter = t.router({
  postLists: t.procedure
    .input(
      type({
        key: 'string',
        token: 'string',
        'closed?': type('string').describe(' true or false'),
        'idBoard?': type('string').describe('id of the board that the list should be added to'),
        'idListSource?': type('string').describe('The id of the list to copy into a new list.'),
        'name?': type('string').describe('a string with a length from 1 to 16384'),
        'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
        'subscribed?': type('string').describe(' true or false'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdList: t.procedure
    .input(
      type({
        idList: 'string',
        'cards?': 'string',
        'card_fields?': 'string',
        'board?': 'string',
        'board_fields?': 'string',
        'fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsIdList: t.procedure
    .input(
      type({
        idList: 'string',
        key: 'string',
        token: 'string',
        'closed?': type('string').describe(' true or false'),
        'idBoard?': type('string').describe('id of the board that the list should be added to'),
        'idListSource?': type('string').describe('The id of the list to copy into a new list.'),
        'name?': type('string').describe('a string with a length from 1 to 16384'),
        'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
        'subscribed?': type('string').describe(' true or false'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdListActions: t.procedure
    .input(
      type({
        idList: 'string',
        'entities?': 'string',
        'display?': 'string',
        'filter?': 'string',
        'fields?': 'string',
        'limit?': 'string',
        'format?': 'string',
        'since?': 'string',
        'before?': 'string',
        'page?': 'string',
        'idModels?': 'string',
        'member?': 'string',
        'member_fields?': 'string',
        'memberCreator?': 'string',
        'memberCreator_fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postListsIdListArchiveAllCards: t.procedure
    .input(type({ idList: 'string', key: 'string', token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdListBoard: t.procedure
    .input(type({ idList: 'string', 'fields?': 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdListBoardField: t.procedure
    .input(type({ idList: 'string', field: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdListCards: t.procedure
    .input(
      type({
        idList: 'string',
        'actions?': 'string',
        'attachments?': 'string',
        'attachment_fields?': 'string',
        'stickers?': 'string',
        'members?': 'string',
        'member_fields?': 'string',
        'checkItemStates?': 'string',
        'checklists?': 'string',
        'limit?': 'string',
        'since?': 'string',
        'before?': 'string',
        'filter?': 'string',
        'fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postListsIdListCards: t.procedure
    .input(
      type({
        idList: 'string',
        key: 'string',
        token: 'string',
        'desc?': type('string').describe('a string with a length from 0 to 16384'),
        'due?': type('string').describe('A date, or null'),
        'idMembers?': type('string').describe(
          'A comma-separated list of objectIds, 24-character hex strings',
        ),
        'labels?': type('string').describe(
          'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
        ),
        'name?': type('string').describe('a string with a length from 1 to 16384'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdListCardsFilter: t.procedure
    .input(type({ idList: 'string', filter: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsIdListClosed: t.procedure
    .input(
      type({
        idList: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe(' true or false'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsIdListIdBoard: t.procedure
    .input(
      type({
        idList: 'string',
        key: 'string',
        token: 'string',
        'pos?': type('string').describe('position of the list on the new board'),
        'value?': type('string').describe('id of the board the list should be moved to'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postListsIdListMoveAllCards: t.procedure
    .input(
      type({
        idList: 'string',
        key: 'string',
        token: 'string',
        'idBoard?': type('string').describe('id of the board that the cards should be moved to'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsIdListName: t.procedure
    .input(
      type({
        idList: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('a string with a length from 1 to 16384'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsIdListPos: t.procedure
    .input(
      type({
        idList: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('A position. top , bottom , or a positive number.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsIdListSubscribed: t.procedure
    .input(
      type({
        idList: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe(' true or false'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdListField: t.procedure
    .input(type({ idList: 'string', field: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
