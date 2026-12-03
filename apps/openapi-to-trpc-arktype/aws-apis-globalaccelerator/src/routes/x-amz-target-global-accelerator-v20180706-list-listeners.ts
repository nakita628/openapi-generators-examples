import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GenericStringSchema, ListListenersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706ListListenersRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706ListListeners: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        AcceleratorArn: type(GenericStringSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the accelerator for which you want to list listener objects.',
          ),
        ),
      }),
    )
    .output(ListListenersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
