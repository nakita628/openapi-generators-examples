import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ArticleSchema } from '../components'

const t = initTRPC.create()

export const institutionsRouter = t.router({
  getInstitutionsInstitutionStringIdArticlesFilterBy: t.procedure
    .input(type({ institution_string_id: 'string', resource_id: 'string', filename: 'string' }))
    .output(type(ArticleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
