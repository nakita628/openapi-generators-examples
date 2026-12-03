import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteAccessControlRuleRequestSchema,
  DeleteAccessControlRuleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDeleteAccessControlRuleRouter = t.router({
  postXAmzTargetWorkMailServiceDeleteAccessControlRule: t.procedure
    .input(DeleteAccessControlRuleRequestSchema)
    .output(DeleteAccessControlRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
