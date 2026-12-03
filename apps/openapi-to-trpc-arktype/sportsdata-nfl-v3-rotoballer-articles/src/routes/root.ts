import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ArticleSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getFormatRotoBallerArticles: t.procedure
    .input(type({ format: "'xml' | 'json'" }))
    .output(type(ArticleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatRotoBallerArticlesByDateDate: t.procedure
    .input(type({ format: "'xml' | 'json'", date: 'string' }))
    .output(type(ArticleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatRotoBallerArticlesByPlayerIDPlayerid: t.procedure
    .input(type({ format: "'xml' | 'json'", playerid: 'string' }))
    .output(type(ArticleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
