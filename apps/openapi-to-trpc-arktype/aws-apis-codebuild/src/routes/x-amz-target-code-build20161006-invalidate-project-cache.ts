import { initTRPC, TRPCError } from '@trpc/server'
import {
  InvalidateProjectCacheInputSchema,
  InvalidateProjectCacheOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006InvalidateProjectCacheRouter = t.router({
  postXAmzTargetCodeBuild20161006InvalidateProjectCache: t.procedure
    .input(InvalidateProjectCacheInputSchema)
    .output(InvalidateProjectCacheOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
