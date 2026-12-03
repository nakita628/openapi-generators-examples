import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BulkMappingJobResultSchema, BulkMappingJobSchema } from '../components'

const t = initTRPC.create()

export const mappingRouter = t.router({
  postMapping: t.procedure
    .input(BulkMappingJobSchema)
    .output(BulkMappingJobResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMappingValuesKey: t.procedure
    .input(
      type({
        key: "'idType' | 'exchCode' | 'micCode' | 'currency' | 'marketSecDes' | 'securityType' | 'securityType2'",
      }),
    )
    .output(type({ 'values?': 'string[]' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
