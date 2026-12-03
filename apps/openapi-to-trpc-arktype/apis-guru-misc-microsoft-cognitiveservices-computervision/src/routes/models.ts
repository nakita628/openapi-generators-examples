import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DomainModelResultsSchema, ListModelsResultSchema } from '../components'

const t = initTRPC.create()

export const modelsRouter = t.router({
  getModels: t.procedure.output(ListModelsResultSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postModelsModelAnalyze: t.procedure
    .input(
      type({
        model: 'string',
        'language?': "'en' | 'es' | 'ja' | 'pt' | 'zh'",
        url: type('string').describe('Publicly reachable URL of an image.'),
      }),
    )
    .output(DomainModelResultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
