import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateSizeConstraintSetRequestSchema,
  CreateSizeConstraintSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128CreateSizeConstraintSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128CreateSizeConstraintSet: t.procedure
    .input(CreateSizeConstraintSetRequestSchema)
    .output(CreateSizeConstraintSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
