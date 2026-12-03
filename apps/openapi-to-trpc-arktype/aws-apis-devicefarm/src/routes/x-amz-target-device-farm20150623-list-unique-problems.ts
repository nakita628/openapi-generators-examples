import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AmazonResourceNameSchema, ListUniqueProblemsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListUniqueProblemsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListUniqueProblems: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        arn: type(AmazonResourceNameSchema).and(
          type('unknown').describe("The unique problems' ARNs."),
        ),
      }),
    )
    .output(ListUniqueProblemsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
