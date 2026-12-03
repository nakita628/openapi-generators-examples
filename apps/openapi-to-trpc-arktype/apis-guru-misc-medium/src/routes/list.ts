import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const listRouter = t.router({
  getListListId: t.procedure
    .input(type({ list_id: 'string' }))
    .output(
      type({
        'author?': type('string').describe('`user_id` of the author'),
        'claps?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Number of articles in the list',
        ),
        'created_at?': 'string',
        'description?': 'string',
        'id?': 'string',
        'last_item_inserted_at?': 'string',
        'name?': 'string',
        'responses_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'thumbnail?': type('string').describe('Image URL'),
        'voters?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListListIdArticles: t.procedure
    .input(type({ list_id: 'string' }))
    .output(type({ 'id?': 'string', 'list_articles?': 'string[]' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListListIdResponses: t.procedure
    .input(type({ list_id: 'string' }))
    .output(type({ 'id?': 'string', 'responses?': 'string[]' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
