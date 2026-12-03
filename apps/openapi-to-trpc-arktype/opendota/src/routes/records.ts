import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RecordsResponseSchema } from '../components'

const t = initTRPC.create()

export const recordsRouter = t.router({
  getRecordsField: t.procedure
    .input(type({ field: 'string' }))
    .output(type(RecordsResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
