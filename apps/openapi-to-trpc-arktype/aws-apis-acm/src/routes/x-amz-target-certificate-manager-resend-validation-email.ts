import { initTRPC, TRPCError } from '@trpc/server'
import { ResendValidationEmailRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCertificateManagerResendValidationEmailRouter = t.router({
  postXAmzTargetCertificateManagerResendValidationEmail: t.procedure
    .input(ResendValidationEmailRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
