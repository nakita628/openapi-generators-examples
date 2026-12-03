import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GenericStringSchema, ListCustomRoutingListenersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706ListCustomRoutingListenersRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingListeners: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        AcceleratorArn: type(GenericStringSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the accelerator to list listeners for.',
          ),
        ),
      }),
    )
    .output(ListCustomRoutingListenersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
