import { initTRPC, TRPCError } from '@trpc/server'
import { PutQueryDefinitionRequestSchema, PutQueryDefinitionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328PutQueryDefinitionRouter = t.router({
  postXAmzTargetLogs20140328PutQueryDefinition: t.procedure
    .input(PutQueryDefinitionRequestSchema)
    .output(PutQueryDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
