import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeInventoryDeletionsResultSchema, UUIDSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeInventoryDeletionsRouter = t.router({
  postXAmzTargetAmazonSSMDescribeInventoryDeletions: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'DeletionId?': type(UUIDSchema).and(
          type('unknown').describe(
            'Specify the delete inventory ID for which you want information. This ID was returned by the <code>DeleteInventory</code> operation.',
          ),
        ),
      }),
    )
    .output(DescribeInventoryDeletionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
