import { initTRPC, TRPCError } from '@trpc/server'
import { SetIdentityPoolRolesInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceSetIdentityPoolRolesRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceSetIdentityPoolRoles: t.procedure
    .input(SetIdentityPoolRolesInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
