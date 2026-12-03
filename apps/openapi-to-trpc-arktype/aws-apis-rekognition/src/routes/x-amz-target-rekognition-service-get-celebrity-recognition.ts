import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CelebrityRecognitionSortBySchema,
  GetCelebrityRecognitionResponseSchema,
  JobIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceGetCelebrityRecognitionRouter = t.router({
  postXAmzTargetRekognitionServiceGetCelebrityRecognition: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        JobId: type(JobIdSchema).and(
          type('unknown').describe(
            'Job identifier for the required celebrity recognition analysis. You can get the job identifer from a call to <code>StartCelebrityRecognition</code>.',
          ),
        ),
        'SortBy?': type(CelebrityRecognitionSortBySchema).and(
          type('unknown').describe(
            'Sort to use for celebrities returned in <code>Celebrities</code> field. Specify <code>ID</code> to sort by the celebrity identifier, specify <code>TIMESTAMP</code> to sort by the time the celebrity was recognized.',
          ),
        ),
      }),
    )
    .output(GetCelebrityRecognitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
