import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const checklistsRouter = t.router({
  postChecklists: t.procedure
    .input(
      type({
        key: 'string',
        token: 'string',
        'idBoard?': type('string').describe(
          'id of the board that the checklist should be added to',
        ),
        'idCard?': type('string').describe('id of the card that the checklist should be added to'),
        'idChecklistSource?': type('string').describe(
          'The id of the source checklist to copy into a new checklist.',
        ),
        'name?': type('string').describe('a string with a length from 0 to 16384'),
        'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsIdChecklist: t.procedure
    .input(
      type({
        idChecklist: 'string',
        'cards?': 'string',
        'card_fields?': 'string',
        'checkItems?': 'string',
        'checkItem_fields?': 'string',
        'fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChecklistsIdChecklist: t.procedure
    .input(
      type({
        idChecklist: 'string',
        key: 'string',
        token: 'string',
        'idBoard?': type('string').describe(
          'id of the board that the checklist should be added to',
        ),
        'idCard?': type('string').describe('id of the card that the checklist should be added to'),
        'idChecklistSource?': type('string').describe(
          'The id of the source checklist to copy into a new checklist.',
        ),
        'name?': type('string').describe('a string with a length from 0 to 16384'),
        'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChecklistsIdChecklist: t.procedure
    .input(type({ idChecklist: 'string', key: 'string', token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsIdChecklistBoard: t.procedure
    .input(type({ idChecklist: 'string', 'fields?': 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsIdChecklistBoardField: t.procedure
    .input(type({ idChecklist: 'string', field: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsIdChecklistCards: t.procedure
    .input(
      type({
        idChecklist: 'string',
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
  getChecklistsIdChecklistCardsFilter: t.procedure
    .input(type({ idChecklist: 'string', filter: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsIdChecklistCheckItems: t.procedure
    .input(
      type({
        idChecklist: 'string',
        'filter?': 'string',
        'fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChecklistsIdChecklistCheckItems: t.procedure
    .input(
      type({
        idChecklist: 'string',
        key: 'string',
        token: 'string',
        'checked?': type('string').describe(' true or false'),
        'name?': type('string').describe('a string with a length from 1 to 16384'),
        'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsIdChecklistCheckItemsIdCheckItem: t.procedure
    .input(
      type({
        idChecklist: 'string',
        idCheckItem: 'string',
        'fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChecklistsIdChecklistCheckItemsIdCheckItem: t.procedure
    .input(type({ idChecklist: 'string', idCheckItem: 'string', key: 'string', token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChecklistsIdChecklistIdCard: t.procedure
    .input(
      type({
        idChecklist: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('The id of the card that the checklist is on'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChecklistsIdChecklistName: t.procedure
    .input(
      type({
        idChecklist: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('a string with a length from 1 to 16384'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChecklistsIdChecklistPos: t.procedure
    .input(
      type({
        idChecklist: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('A position. top , bottom , or a positive number.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecklistsIdChecklistField: t.procedure
    .input(type({ idChecklist: 'string', field: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
