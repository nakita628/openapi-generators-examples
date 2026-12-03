import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetFaceDetectionResponseSchema, JobIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceGetFaceDetectionRouter = t.router({
  postXAmzTargetRekognitionServiceGetFaceDetection: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        JobId: type(JobIdSchema).and(
          type('unknown').describe(
            'Unique identifier for the face detection job. The <code>JobId</code> is returned from <code>StartFaceDetection</code>.',
          ),
        ),
      }),
    )
    .output(GetFaceDetectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
