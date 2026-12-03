import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GatewayARNSchema, ListFileSharesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630ListFileSharesRouter = t.router({
  postXAmzTargetStorageGateway20130630ListFileShares: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'Marker?': 'string',
        'GatewayARN?': type(GatewayARNSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the gateway whose file shares you want to list. If this field is not present, all file shares under your account are listed.',
          ),
        ),
      }),
    )
    .output(ListFileSharesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
