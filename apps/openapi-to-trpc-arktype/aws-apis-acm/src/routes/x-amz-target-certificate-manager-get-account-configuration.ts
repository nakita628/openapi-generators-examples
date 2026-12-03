import { initTRPC, TRPCError } from '@trpc/server'
import { GetAccountConfigurationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCertificateManagerGetAccountConfigurationRouter = t.router({
  postXAmzTargetCertificateManagerGetAccountConfiguration: t.procedure
    .output(GetAccountConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
