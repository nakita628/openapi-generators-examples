import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListInstancesResponseSchema, ResourceIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314ListInstancesRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314ListInstances: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ServiceId: type(ResourceIdSchema).and(
          type('unknown').describe('The ID of the service that you want to list instances for.'),
        ),
      }),
    )
    .output(ListInstancesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
