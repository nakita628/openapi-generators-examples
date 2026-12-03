import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetSegmentDetectionResponseSchema, JobIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceGetSegmentDetectionRouter = t.router({
  postXAmzTargetRekognitionServiceGetSegmentDetection: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        JobId: type(JobIdSchema).and(
          type('unknown').describe(
            'Job identifier for the text detection operation for which you want results returned. You get the job identifer from an initial call to <code>StartSegmentDetection</code>.',
          ),
        ),
      }),
    )
    .output(GetSegmentDetectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
