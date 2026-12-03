import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListSchema, NewListSchema } from '../components'

const t = initTRPC.create()

export const listsRouter = t.router({
  getLists: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'per_page?': type(type('number.integer').describe('Number of items to return per page')).or(
          type("'all'").describe('Return all results without pagination'),
        ),
        'query?': 'string',
        'order_by?': "'name' | 'status' | 'created_at' | 'updated_at'",
        'order?': "'ASC' | 'DESC'",
        'minimal?': 'boolean',
        'tag?': 'string[]',
      }),
    )
    .output(
      type({
        'data?': type({
          'results?': type(ListSchema).array(),
          'total?': 'number.integer',
          'per_page?': 'number.integer',
          'page?': 'number.integer',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLists: t.procedure
    .input(NewListSchema)
    .output(type({ 'data?': ListSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsListId: t.procedure
    .input(type({ list_id: 'number.integer' }))
    .output(type({ 'data?': ListSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsListId: t.procedure
    .input(
      type({
        list_id: 'number.integer',
        'id?': 'number.integer',
        'created_at?': 'string',
        'updated_at?': 'string',
        'uuid?': 'string',
        'name?': 'string',
        'type?': 'string',
        'optin?': 'string',
        'tags?': 'string[]',
        'subscriber_count?': 'number.integer',
        'description?': 'string',
      }),
    )
    .output(type({ 'data?': ListSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteListsListId: t.procedure
    .input(type({ list_id: 'number.integer' }))
    .output(type({ 'data?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
