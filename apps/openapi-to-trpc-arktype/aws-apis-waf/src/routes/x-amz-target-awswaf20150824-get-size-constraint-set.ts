import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetSizeConstraintSetRequestSchema,
  GetSizeConstraintSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824GetSizeConstraintSetRouter = t.router({
  postXAmzTargetAWSWAF20150824GetSizeConstraintSet: t.procedure
    .input(GetSizeConstraintSetRequestSchema)
    .output(GetSizeConstraintSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
