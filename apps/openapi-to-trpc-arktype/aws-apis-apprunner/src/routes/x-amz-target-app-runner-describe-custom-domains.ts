import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AppRunnerResourceArnSchema, DescribeCustomDomainsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerDescribeCustomDomainsRouter = t.router({
  postXAmzTargetAppRunnerDescribeCustomDomains: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ServiceArn: type(AppRunnerResourceArnSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the App Runner service that you want associated custom domain names to be described for.',
          ),
        ),
      }),
    )
    .output(DescribeCustomDomainsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
