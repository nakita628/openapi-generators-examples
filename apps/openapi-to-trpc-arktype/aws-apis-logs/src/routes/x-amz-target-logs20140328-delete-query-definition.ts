import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteQueryDefinitionRequestSchema,
  DeleteQueryDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328DeleteQueryDefinitionRouter = t.router({
  postXAmzTargetLogs20140328DeleteQueryDefinition: t.procedure
    .input(DeleteQueryDefinitionRequestSchema)
    .output(DeleteQueryDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
