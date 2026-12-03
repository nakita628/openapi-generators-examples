import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const articlesRouter = t.router({
  getArticles: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'offset?': 'number.integer',
        'query?': 'string',
        'exclude_featured?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticlesCategories: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
