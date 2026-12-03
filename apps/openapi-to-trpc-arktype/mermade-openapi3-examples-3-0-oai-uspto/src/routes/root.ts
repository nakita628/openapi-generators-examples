import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DataSetListSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure.output(DataSetListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDatasetVersionFields: t.procedure
    .input(type({ dataset: 'string', version: 'string' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatasetVersionRecords: t.procedure
    .input(type({ version: 'string', dataset: 'string' }))
    .output(type(type({ '[string]': type({}) })).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
