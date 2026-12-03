import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetSigningCertificateRequestSchema,
  GetSigningCertificateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceGetSigningCertificateRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceGetSigningCertificate: t.procedure
    .input(GetSigningCertificateRequestSchema)
    .output(GetSigningCertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
