import { Elysia } from 'elysia'
import {
  CommonByteCountSchema,
  CommonErrorCauseSchema,
  CommonHumanReadableByteCountSchema,
  CommonShardSearchFailureSchema,
  CommonShardStatisticsSchema,
  CommonStringOrStringArraySchema,
  CommonVersionStringSchema,
  CommonUintSchema,
  IndicesSegmentsIndexSegmentSchema,
  IndicesSegmentsSegmentSchema,
  IndicesSegmentsShardSegmentRoutingSchema,
  IndicesSegmentsShardsSegmentSchema,
} from '../../components/schemas'
import { SegmentsModel } from './model'

export const segments = new Elysia()
  .model({
    CommonByteCount: CommonByteCountSchema,
    CommonErrorCause: CommonErrorCauseSchema,
    CommonHumanReadableByteCount: CommonHumanReadableByteCountSchema,
    CommonShardSearchFailure: CommonShardSearchFailureSchema,
    CommonShardStatistics: CommonShardStatisticsSchema,
    CommonStringOrStringArray: CommonStringOrStringArraySchema,
    CommonVersionString: CommonVersionStringSchema,
    CommonUint: CommonUintSchema,
    IndicesSegmentsIndexSegment: IndicesSegmentsIndexSegmentSchema,
    IndicesSegmentsSegment: IndicesSegmentsSegmentSchema,
    IndicesSegmentsShardSegmentRouting: IndicesSegmentsShardSegmentRoutingSchema,
    IndicesSegmentsShardsSegment: IndicesSegmentsShardsSegmentSchema,
  })
  .get('/_segments', ({ query }) => { throw new Error('Not implemented') }, {
    query: SegmentsModel.indicesSegments0Query,
    response: { 200: SegmentsModel.indicesSegments0Response200 },
    detail: {
      tags: [],
      description: 'Provides low-level information about segments in a Lucene index.',
      operationId: 'indices.segments.0',
    },
  })
  .get('/:alias/_segments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SegmentsModel.indicesSegments1Params,
    query: SegmentsModel.indicesSegments1Query,
    response: { 200: SegmentsModel.indicesSegments1Response200 },
    detail: {
      tags: [],
      description: 'Provides low-level information about segments in a Lucene index.',
      operationId: 'indices.segments.1',
    },
  })
