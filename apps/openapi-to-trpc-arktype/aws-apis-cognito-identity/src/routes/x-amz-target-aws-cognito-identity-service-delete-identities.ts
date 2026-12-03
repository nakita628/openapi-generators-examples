import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteIdentitiesInputSchema, DeleteIdentitiesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceDeleteIdentitiesRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceDeleteIdentities: t.procedure
    .input(DeleteIdentitiesInputSchema)
    .output(DeleteIdentitiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
