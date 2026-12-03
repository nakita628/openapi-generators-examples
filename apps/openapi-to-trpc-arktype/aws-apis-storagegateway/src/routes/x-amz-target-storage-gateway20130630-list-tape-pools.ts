import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListTapePoolsOutputSchema, PoolARNsSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630ListTapePoolsRouter = t.router({
  postXAmzTargetStorageGateway20130630ListTapePools: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'Marker?': 'string',
        'PoolARNs?': type(PoolARNsSchema).and(
          type('unknown').describe(
            "The Amazon Resource Name (ARN) of each of the custom tape pools you want to list. If you don't specify a custom tape pool ARN, the response lists all custom tape pools. ",
          ),
        ),
      }),
    )
    .output(ListTapePoolsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
