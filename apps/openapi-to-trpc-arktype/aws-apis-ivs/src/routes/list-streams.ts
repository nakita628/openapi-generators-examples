import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListStreamsResponseSchema, StreamHealthSchema } from '../components'

const t = initTRPC.create()

export const ListStreamsRouter = t.router({
  postListStreams: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'filterBy?': type({
          'health?': type(StreamHealthSchema).and(type('unknown').describe('The stream’s health.')),
        }).describe('Object specifying the stream attribute on which to filter.'),
      }),
    )
    .output(ListStreamsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
