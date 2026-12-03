import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetResourcePoliciesResponseSchema, ResourceArnStringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetResourcePoliciesRouter = t.router({
  postXAmzTargetAmazonSSMGetResourcePolicies: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ResourceArn: type(ResourceArnStringSchema).and(
          type('unknown').describe(
            'Amazon Resource Name (ARN) of the resource to which the policies are attached.',
          ),
        ),
      }),
    )
    .output(GetResourcePoliciesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
