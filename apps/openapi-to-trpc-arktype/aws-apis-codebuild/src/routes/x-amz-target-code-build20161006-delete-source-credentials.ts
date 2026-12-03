import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteSourceCredentialsInputSchema,
  DeleteSourceCredentialsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006DeleteSourceCredentialsRouter = t.router({
  postXAmzTargetCodeBuild20161006DeleteSourceCredentials: t.procedure
    .input(DeleteSourceCredentialsInputSchema)
    .output(DeleteSourceCredentialsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
