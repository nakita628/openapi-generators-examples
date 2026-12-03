import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetAnalyzedResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const analyzedResourceAnalyzerArnResourceArnRouter = t.router({
  getAnalyzedResourceAnalyzerArnResourceArn: t.procedure
    .input(
      type({
        analyzerArn: type('string').and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
        resourceArn: type('string').and(/arn:[^:]*:[^:]*:[^:]*:[^:]*:.*/),
      }),
    )
    .output(GetAnalyzedResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
