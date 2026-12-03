import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BatchGetMembershipDatasourcesResponseSchema, GraphArnSchema } from '../components'

const t = initTRPC.create()

export const membershipRouter = t.router({
  postMembershipDatasourcesGet: t.procedure
    .input(
      type({
        GraphArns: type(type(GraphArnSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('The ARN of the behavior graph.'),
      }),
    )
    .output(BatchGetMembershipDatasourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembershipRemoval: t.procedure
    .input(
      type({
        GraphArn: type('string')
          .and(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/)
          .describe(
            "<p>The ARN of the behavior graph to remove the member account from.</p> <p>The member account's member status in the behavior graph must be <code>ENABLED</code>.</p>",
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
