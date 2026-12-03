import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EndpointFilterSchema, ListEndpointsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ListEndpointsRouter = t.router({
  postXAmzTargetComprehend20171127ListEndpoints: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filter?': type(EndpointFilterSchema).and(
          type('unknown').describe(
            'Filters the endpoints that are returned. You can filter endpoints on their name, model, status, or the date and time that they were created. You can only set one filter at a time. ',
          ),
        ),
      }),
    )
    .output(ListEndpointsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
