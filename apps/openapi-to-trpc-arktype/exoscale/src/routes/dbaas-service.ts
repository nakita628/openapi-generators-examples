import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DbaasServiceCommonSchema, OperationSchema } from '../components'

const t = initTRPC.create()

export const dbaasServiceRouter = t.router({
  getDbaasService: t.procedure
    .output(type({ 'dbaas-services?': type(DbaasServiceCommonSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasServiceName: t.procedure
    .input(type({ name: 'string' }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
