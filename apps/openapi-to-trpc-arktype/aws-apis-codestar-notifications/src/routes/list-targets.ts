import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListTargetsFilterSchema, ListTargetsResultSchema } from '../components'

const t = initTRPC.create()

export const listTargetsRouter = t.router({
  postListTargets: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filters?': type(ListTargetsFilterSchema)
          .array()
          .describe(
            '<p>The filters to use to return information by service or resource type. Valid filters include target type, target address, and target status.</p> <note> <p>A filter with the same name can appear more than once when used with OR statements. Filters with different names should be applied with AND statements.</p> </note>',
          ),
      }),
    )
    .output(ListTargetsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
