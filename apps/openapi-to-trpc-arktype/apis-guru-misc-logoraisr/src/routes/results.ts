import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ResultResponseSchema } from '../components'

const t = initTRPC.create()

export const resultsRouter = t.router({
  getResultsResultFileId: t.procedure
    .input(type({ result_file_id: 'string' }))
    .output(ResultResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
