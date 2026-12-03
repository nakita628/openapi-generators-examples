import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AmazonResourceNameSchema, ListSamplesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListSamplesRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListSamples: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        arn: type(AmazonResourceNameSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the job used to list samples.',
          ),
        ),
      }),
    )
    .output(ListSamplesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
