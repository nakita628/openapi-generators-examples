import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CardSchema, TrelloIDSchema } from '../components'

const t = initTRPC.create()

export const listsRouter = t.router({
  getListsId: t.procedure.input(type({ id: 'string', 'fields?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putListsId: t.procedure
    .input(
      type({
        id: 'string',
        'name?': 'string',
        'closed?': 'boolean',
        'idBoard?': TrelloIDSchema,
        'pos?': type(
          type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        ).or("'top' | 'bottom'"),
        'subscribed?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLists: t.procedure
    .input(
      type({
        name: 'string',
        idBoard: TrelloIDSchema,
        'idListSource?': TrelloIDSchema,
        'pos?': type(
          type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        ).or("'top' | 'bottom'"),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postListsIdArchiveAllCards: t.procedure.input(type({ id: TrelloIDSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postListsIdMoveAllCards: t.procedure
    .input(type({ id: TrelloIDSchema, idBoard: TrelloIDSchema, idList: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsIdClosed: t.procedure
    .input(type({ id: TrelloIDSchema, 'value?': TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsIdIdBoard: t.procedure
    .input(type({ id: TrelloIDSchema, value: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsIdField: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        field: "'name' | 'pos' | 'subscribed'",
        'value?': type(
          type(
            type(type('string').describe('The new name for the List')).or(
              type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The new position for the List'),
            ),
          ).or(type("'top' | 'bottom'").describe('The new position for the List')),
        ).or('boolean'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdActions: t.procedure.input(type({ id: 'string', 'filter?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getListsIdBoard: t.procedure.input(type({ id: 'string', 'fields?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getListsIdCards: t.procedure
    .input(type({ id: TrelloIDSchema }))
    .output(type(CardSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
