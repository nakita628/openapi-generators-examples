import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListStreamsOutputSchema, StreamNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202ListStreamsRouter = t.router({
  postXAmzTargetKinesis20131202ListStreams: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        'ExclusiveStartStreamName?': type(StreamNameSchema).and(
          type('unknown').describe('The name of the stream to start the list with.'),
        ),
      }),
    )
    .output(ListStreamsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
