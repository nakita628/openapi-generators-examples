import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetSizeConstraintSetRequestSchema,
  GetSizeConstraintSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128GetSizeConstraintSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128GetSizeConstraintSet: t.procedure
    .input(GetSizeConstraintSetRequestSchema)
    .output(GetSizeConstraintSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
