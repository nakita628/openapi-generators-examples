import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MediaSegmentDtoQueryResultSchema, MediaSegmentTypeSchema } from '../components'

const t = initTRPC.create()

export const MediaSegmentsRouter = t.router({
  getMediaSegmentsItemId: t.procedure
    .input(
      type({ itemId: 'string.uuid', 'includeSegmentTypes?': type(MediaSegmentTypeSchema).array() }),
    )
    .output(MediaSegmentDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
