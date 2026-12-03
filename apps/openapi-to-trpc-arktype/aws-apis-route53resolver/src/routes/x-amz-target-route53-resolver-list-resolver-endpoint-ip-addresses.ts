import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListResolverEndpointIpAddressesResponseSchema, ResourceIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverListResolverEndpointIpAddressesRouter = t.router({
  postXAmzTargetRoute53ResolverListResolverEndpointIpAddresses: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ResolverEndpointId: type(ResourceIdSchema).and(
          type('unknown').describe(
            'The ID of the Resolver endpoint that you want to get IP addresses for.',
          ),
        ),
      }),
    )
    .output(ListResolverEndpointIpAddressesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
