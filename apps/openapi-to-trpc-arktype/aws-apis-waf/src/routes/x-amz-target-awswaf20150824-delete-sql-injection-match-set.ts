import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteSqlInjectionMatchSetRequestSchema,
  DeleteSqlInjectionMatchSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824DeleteSqlInjectionMatchSetRouter = t.router({
  postXAmzTargetAWSWAF20150824DeleteSqlInjectionMatchSet: t.procedure
    .input(DeleteSqlInjectionMatchSetRequestSchema)
    .output(DeleteSqlInjectionMatchSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
