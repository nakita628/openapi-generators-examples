import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IndexIdSchema, ListFaqsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceListFaqsRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceListFaqs: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        IndexId: type(IndexIdSchema).and(
          type('unknown').describe('The index that contains the FAQ lists.'),
        ),
      }),
    )
    .output(ListFaqsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
