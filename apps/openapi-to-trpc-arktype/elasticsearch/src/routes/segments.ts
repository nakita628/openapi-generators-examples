import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IndicesSegmentsIndexSegmentSchema,
  TypesExpandWildcardsSchema,
  TypesShardStatisticsSchema,
} from '../components'

const t = initTRPC.create()

export const segmentsRouter = t.router({
  getSegments: t.procedure
    .input(
      type({
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_unavailable?': 'boolean',
        'include_auto_calibration?': 'boolean',
        'vector_formats?': 'boolean',
      }),
    )
    .output(
      type({
        indices: type({ '[string]': IndicesSegmentsIndexSegmentSchema }),
        _shards: TypesShardStatisticsSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
