import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AWSOpsWorksCMResourceArnSchema, ListTagsForResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorksCMV20161101ListTagsForResourceRouter = t.router({
  postXAmzTargetOpsWorksCMV20161101ListTagsForResource: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ResourceArn: type(AWSOpsWorksCMResourceArnSchema).and(
          type('unknown').describe(
            'The Amazon Resource Number (ARN) of an AWS OpsWorks for Chef Automate or AWS OpsWorks for Puppet Enterprise server for which you want to show applied tags. For example, <code>arn:aws:opsworks-cm:us-west-2:123456789012:server/test-owcm-server/EXAMPLE-66b0-4196-8274-d1a2bEXAMPLE</code>.',
          ),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
