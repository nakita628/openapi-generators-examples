import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ArnSchema, ListGatewaysResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessListGatewaysRouter = t.router({
  postXAmzTargetAlexaForBusinessListGateways: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'GatewayGroupArn?': type(ArnSchema).and(
          type('unknown').describe('The gateway group ARN for which to list gateways.'),
        ),
      }),
    )
    .output(ListGatewaysResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
