import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionGetTransitGatewayAttachmentPropagationsRouter = t.router({
  getActionGetTransitGatewayAttachmentPropagations: t.procedure
    .input(
      type({
        TransitGatewayAttachmentId: 'string',
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer >= 5 & number.integer <= 1000',
        'NextToken?': 'string',
        'DryRun?': 'boolean',
        Action: "'GetTransitGatewayAttachmentPropagations'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetTransitGatewayAttachmentPropagations: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'GetTransitGatewayAttachmentPropagations'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
