import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListUserPoolsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceListUserPoolsRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceListUserPools: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListUserPoolsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
