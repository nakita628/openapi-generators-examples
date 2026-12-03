import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListPageReceiptsResultSchema, SsmContactsArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsListPageReceiptsRouter = t.router({
  postXAmzTargetSSMContactsListPageReceipts: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        PageId: type(SsmContactsArnSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the engagement to a specific contact channel.',
          ),
        ),
      }),
    )
    .output(ListPageReceiptsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
