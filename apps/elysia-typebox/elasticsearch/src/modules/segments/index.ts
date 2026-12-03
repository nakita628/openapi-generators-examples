import { Elysia } from 'elysia'
import {
  TypesByteSizeSchema,
  TypesErrorCauseSchema,
  TypesFieldSchema,
  TypesIndexNameSchema,
  TypesNodeIdSchema,
  TypesShardFailureSchema,
  TypesShardStatisticsSchema,
  TypesVersionStringSchema,
  TypesUintSchema,
  IndicesSegmentsIndexSegmentSchema,
  IndicesSegmentsOsqSegmentAutoCalibrationSchema,
  IndicesSegmentsOsqSegmentAutoCalibrationParametersSchema,
  IndicesSegmentsSegmentSchema,
  IndicesSegmentsSegmentAutoCalibrationSchema,
  IndicesSegmentsSegmentAutoCalibrationBaseSchema,
  IndicesSegmentsSegmentSortSchema,
  IndicesSegmentsShardSegmentRoutingSchema,
  IndicesSegmentsShardsSegmentSchema,
} from '../../components/schemas'
import { SegmentsModel } from './model'

export const segments = new Elysia()
  .model({
    TypesByteSize: TypesByteSizeSchema,
    TypesErrorCause: TypesErrorCauseSchema,
    TypesField: TypesFieldSchema,
    TypesIndexName: TypesIndexNameSchema,
    TypesNodeId: TypesNodeIdSchema,
    TypesShardFailure: TypesShardFailureSchema,
    TypesShardStatistics: TypesShardStatisticsSchema,
    TypesVersionString: TypesVersionStringSchema,
    TypesUint: TypesUintSchema,
    IndicesSegmentsIndexSegment: IndicesSegmentsIndexSegmentSchema,
    IndicesSegmentsOsqSegmentAutoCalibration: IndicesSegmentsOsqSegmentAutoCalibrationSchema,
    IndicesSegmentsOsqSegmentAutoCalibrationParameters:
      IndicesSegmentsOsqSegmentAutoCalibrationParametersSchema,
    IndicesSegmentsSegment: IndicesSegmentsSegmentSchema,
    IndicesSegmentsSegmentAutoCalibration: IndicesSegmentsSegmentAutoCalibrationSchema,
    IndicesSegmentsSegmentAutoCalibrationBase: IndicesSegmentsSegmentAutoCalibrationBaseSchema,
    IndicesSegmentsSegmentSort: IndicesSegmentsSegmentSortSchema,
    IndicesSegmentsShardSegmentRouting: IndicesSegmentsShardSegmentRoutingSchema,
    IndicesSegmentsShardsSegment: IndicesSegmentsShardsSegmentSchema,
  })
  .get('/_segments', ({ query }) => { throw new Error('Not implemented') }, {
    query: SegmentsModel.indicesSegmentsQuery,
    response: { 200: SegmentsModel.indicesSegmentsResponse200 },
    detail: {
      tags: ['indices'],
      summary: 'Get index segments',
      description:
        "Get low-level information about the Lucene segments in index shards.\nFor data streams, the API returns information about the stream's backing indices.\n\n## Required authorization\n\n* Index privileges: `monitor`\n",
      operationId: 'indices-segments',
    },
  })
  .get('/:alias/_segments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SegmentsModel.indicesSegments1Params,
    query: SegmentsModel.indicesSegments1Query,
    response: { 200: SegmentsModel.indicesSegments1Response200 },
    detail: {
      tags: ['indices'],
      summary: 'Get index segments',
      description:
        "Get low-level information about the Lucene segments in index shards.\nFor data streams, the API returns information about the stream's backing indices.\n\n## Required authorization\n\n* Index privileges: `monitor`\n",
      operationId: 'indices-segments-1',
    },
  })
