import { t, type UnwrapSchema } from 'elysia'
import {
  TypesShardStatisticsSchema,
  IndicesSegmentsIndexSegmentSchema,
} from '../../components/schemas'

export const SegmentsModel = {
  indicesSegmentsQuery: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    include_auto_calibration: t.Optional(t.Boolean({ default: false })),
    vector_formats: t.Optional(t.Boolean({ default: false })),
  }),
  indicesSegmentsResponse200: t.Object({
    indices: t.Record(t.String(), IndicesSegmentsIndexSegmentSchema),
    _shards: TypesShardStatisticsSchema,
  }),
  indicesSegments1Params: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  indicesSegments1Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    include_auto_calibration: t.Optional(t.Boolean({ default: false })),
    vector_formats: t.Optional(t.Boolean({ default: false })),
  }),
  indicesSegments1Response200: t.Object({
    indices: t.Record(t.String(), IndicesSegmentsIndexSegmentSchema),
    _shards: TypesShardStatisticsSchema,
  }),
} as const

export type SegmentsModel = {
  [k in keyof typeof SegmentsModel]: UnwrapSchema<(typeof SegmentsModel)[k]>
}
