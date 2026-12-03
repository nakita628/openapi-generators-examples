import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AmazonResourceNameSchema, ListSuitesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListSuitesRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListSuites: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        arn: type(AmazonResourceNameSchema).and(
          type('unknown').describe("The job's Amazon Resource Name (ARN)."),
        ),
      }),
    )
    .output(ListSuitesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
