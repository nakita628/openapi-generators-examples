import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListAccessPreviewsResponseSchema } from '../components'

const t = initTRPC.create()

export const accessPreviewAnalyzerArnRouter = t.router({
  getAccessPreviewAnalyzerArn: t.procedure
    .input(
      type({
        analyzerArn: type('string').and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
        'nextToken?': 'string',
        'maxResults?': 'number.integer',
      }),
    )
    .output(ListAccessPreviewsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
