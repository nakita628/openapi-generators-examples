import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
    .input(
      type({
        'tagged?': 'string',
        'order?': "'desc' | 'asc'",
        'max?': 'string',
        'min?': 'string',
        'sort?': "'activity' | 'creation' | 'votes' | 'relevance'",
        'fromdate?': 'number.integer',
        'todate?': 'number.integer',
        'pagesize?': 'number.integer',
        'page?': 'number.integer',
        'filter?': 'string',
        'callback?': 'string',
        site: 'string',
        'intitle?': 'string',
        'nottagged?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchAdvanced: t.procedure
    .input(
      type({
        'tagged?': 'string',
        'order?': "'desc' | 'asc'",
        'max?': 'string',
        'min?': 'string',
        'sort?': "'activity' | 'creation' | 'votes' | 'relevance'",
        'fromdate?': 'number.integer',
        'todate?': 'number.integer',
        'pagesize?': 'number.integer',
        'page?': 'number.integer',
        'filter?': 'string',
        'callback?': 'string',
        site: 'string',
        'accepted?': 'true | false',
        'answers?': 'number.integer',
        'body?': 'string',
        'closed?': 'true | false',
        'migrated?': 'true | false',
        'notice?': 'true | false',
        'nottagged?': 'string',
        'q?': 'string',
        'title?': 'string',
        'url?': 'string',
        'user?': 'number.integer',
        'views?': 'number.integer',
        'wiki?': 'true | false',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
