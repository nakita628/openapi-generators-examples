import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListVpcIngressConnectionsFilterSchema,
  ListVpcIngressConnectionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerListVpcIngressConnectionsRouter = t.router({
  postXAmzTargetAppRunnerListVpcIngressConnections: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filter?': type(ListVpcIngressConnectionsFilterSchema).and(
          type('unknown').describe(
            'The VPC Ingress Connections to be listed based on either the Service Arn or Vpc Endpoint Id, or both.',
          ),
        ),
      }),
    )
    .output(ListVpcIngressConnectionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
