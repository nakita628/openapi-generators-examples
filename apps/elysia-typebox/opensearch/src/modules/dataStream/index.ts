import { Elysia } from 'elysia'
import {
  CommonAcknowledgedResponseBaseSchema,
  CommonByteCountSchema,
  CommonDataStreamNameSchema,
  CommonErrorCauseSchema,
  CommonFieldSchema,
  CommonHealthStatusSchema,
  CommonHumanReadableByteCountSchema,
  CommonIndexNameSchema,
  CommonMetadataSchema,
  CommonNameSchema,
  CommonShardSearchFailureSchema,
  CommonShardStatisticsSchema,
  CommonStringOrStringArraySchema,
  CommonUnitMillisSchema,
  CommonUuidSchema,
  CommonUintSchema,
  IndicesCommonDataStreamSchema,
  IndicesCommonDataStreamIndexSchema,
  IndicesCommonDataStreamStatsSchema,
  IndicesCommonDataStreamTimestampFieldSchema,
  IndicesCommonManagedBySchema,
} from '../../components/schemas'
import { DataStreamModel } from './model'

export const dataStream = new Elysia()
  .model({
    CommonAcknowledgedResponseBase: CommonAcknowledgedResponseBaseSchema,
    CommonByteCount: CommonByteCountSchema,
    CommonDataStreamName: CommonDataStreamNameSchema,
    CommonErrorCause: CommonErrorCauseSchema,
    CommonField: CommonFieldSchema,
    CommonHealthStatus: CommonHealthStatusSchema,
    CommonHumanReadableByteCount: CommonHumanReadableByteCountSchema,
    CommonIndexName: CommonIndexNameSchema,
    CommonMetadata: CommonMetadataSchema,
    CommonName: CommonNameSchema,
    CommonShardSearchFailure: CommonShardSearchFailureSchema,
    CommonShardStatistics: CommonShardStatisticsSchema,
    CommonStringOrStringArray: CommonStringOrStringArraySchema,
    CommonUnitMillis: CommonUnitMillisSchema,
    CommonUuid: CommonUuidSchema,
    CommonUint: CommonUintSchema,
    IndicesCommonDataStream: IndicesCommonDataStreamSchema,
    IndicesCommonDataStreamIndex: IndicesCommonDataStreamIndexSchema,
    IndicesCommonDataStreamStats: IndicesCommonDataStreamStatsSchema,
    IndicesCommonDataStreamTimestampField: IndicesCommonDataStreamTimestampFieldSchema,
    IndicesCommonManagedBy: IndicesCommonManagedBySchema,
  })
  .get('/_data_stream', ({ query }) => { throw new Error('Not implemented') }, {
    query: DataStreamModel.indicesGetDataStream0Query,
    response: { 200: DataStreamModel.indicesGetDataStream0Response200 },
    detail: {
      tags: [],
      description: 'Returns data streams.',
      operationId: 'indices.get_data_stream.0',
    },
  })
  .get('/_data_stream/_stats', ({ query }) => { throw new Error('Not implemented') }, {
    query: DataStreamModel.indicesDataStreamsStats0Query,
    response: { 200: DataStreamModel.indicesDataStreamsStats0Response200 },
    detail: {
      tags: [],
      description: 'Provides statistics on operations happening in a data stream.',
      operationId: 'indices.data_streams_stats.0',
    },
  })
  .get('/_data_stream/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DataStreamModel.indicesGetDataStream1Params,
    query: DataStreamModel.indicesGetDataStream1Query,
    response: { 200: DataStreamModel.indicesGetDataStream1Response200 },
    detail: {
      tags: [],
      description: 'Returns data streams.',
      operationId: 'indices.get_data_stream.1',
    },
  })
  .put('/_data_stream/:name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: DataStreamModel.indicesCreateDataStream0Params,
    query: DataStreamModel.indicesCreateDataStream0Query,
    body: DataStreamModel.indicesCreateDataStream0Body,
    response: { 200: 'CommonAcknowledgedResponseBase' },
    detail: {
      tags: [],
      description: 'Creates or updates a data stream.',
      operationId: 'indices.create_data_stream.0',
    },
  })
  .delete('/_data_stream/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DataStreamModel.indicesDeleteDataStream0Params,
    query: DataStreamModel.indicesDeleteDataStream0Query,
    response: { 200: 'CommonAcknowledgedResponseBase' },
    detail: {
      tags: [],
      description: 'Deletes a data stream.',
      operationId: 'indices.delete_data_stream.0',
    },
  })
  .get('/_data_stream/:name/_stats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DataStreamModel.indicesDataStreamsStats1Params,
    query: DataStreamModel.indicesDataStreamsStats1Query,
    response: { 200: DataStreamModel.indicesDataStreamsStats1Response200 },
    detail: {
      tags: [],
      description: 'Provides statistics on operations happening in a data stream.',
      operationId: 'indices.data_streams_stats.1',
    },
  })
