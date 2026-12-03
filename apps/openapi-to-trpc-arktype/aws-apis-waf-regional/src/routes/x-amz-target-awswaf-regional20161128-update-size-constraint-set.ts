import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateSizeConstraintSetRequestSchema,
  UpdateSizeConstraintSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128UpdateSizeConstraintSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128UpdateSizeConstraintSet: t.procedure
    .input(UpdateSizeConstraintSetRequestSchema)
    .output(UpdateSizeConstraintSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
