import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListIdentityPoolsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceListIdentityPoolsRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceListIdentityPools: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListIdentityPoolsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
