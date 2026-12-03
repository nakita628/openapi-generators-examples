import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, TransitGatewayAttachmentIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeTransitGatewayPeeringAttachmentsRouter = t.router({
  getActionDescribeTransitGatewayPeeringAttachments: t.procedure
    .input(
      type({
        'TransitGatewayAttachmentIds?': type(TransitGatewayAttachmentIdSchema).array(),
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer >= 5 & number.integer <= 1000',
        'NextToken?': 'string',
        'DryRun?': 'boolean',
        Action: "'DescribeTransitGatewayPeeringAttachments'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeTransitGatewayPeeringAttachments: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeTransitGatewayPeeringAttachments'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
