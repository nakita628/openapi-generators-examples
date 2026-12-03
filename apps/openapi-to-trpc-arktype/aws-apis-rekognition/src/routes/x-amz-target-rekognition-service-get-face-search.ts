import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FaceSearchSortBySchema, GetFaceSearchResponseSchema, JobIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceGetFaceSearchRouter = t.router({
  postXAmzTargetRekognitionServiceGetFaceSearch: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        JobId: type(JobIdSchema).and(
          type('unknown').describe(
            'The job identifer for the search request. You get the job identifier from an initial call to <code>StartFaceSearch</code>.',
          ),
        ),
        'SortBy?': type(FaceSearchSortBySchema).and(
          type('unknown').describe(
            'Sort to use for grouping faces in the response. Use <code>TIMESTAMP</code> to group faces by the time that they are recognized. Use <code>INDEX</code> to sort by recognized faces. ',
          ),
        ),
      }),
    )
    .output(GetFaceSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
