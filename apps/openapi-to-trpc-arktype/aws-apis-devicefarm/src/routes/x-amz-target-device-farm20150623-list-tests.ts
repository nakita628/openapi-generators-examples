import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AmazonResourceNameSchema, ListTestsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListTestsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListTests: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        arn: type(AmazonResourceNameSchema).and(
          type('unknown').describe("The test suite's Amazon Resource Name (ARN)."),
        ),
      }),
    )
    .output(ListTestsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
