import { t, type UnwrapSchema } from 'elysia'
import {
  CommonByteCountSchema,
  CommonHumanReadableByteCountSchema,
  CommonShardStatisticsSchema,
  IndicesCommonDataStreamSchema,
  IndicesCommonDataStreamStatsSchema,
} from '../../components/schemas'

export const DataStreamModel = {
  indicesGetDataStream0Query: t.Object({
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  indicesGetDataStream0Response200: t.Object({
    data_streams: t.Array(IndicesCommonDataStreamSchema),
  }),
  indicesDataStreamsStats0Query: t.Object({
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  indicesDataStreamsStats0Response200: t.Object({
    _shards: CommonShardStatisticsSchema,
    backing_indices: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of backing indexes for the selected data streams.',
    }),
    data_stream_count: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of selected data streams.',
    }),
    data_streams: t.Array(IndicesCommonDataStreamStatsSchema, {
      description: 'Contains statistics for the selected data streams.',
    }),
    total_store_size: t.Optional(CommonHumanReadableByteCountSchema),
    total_store_size_bytes: CommonByteCountSchema,
  }),
  indicesGetDataStream1Params: t.Object({ name: t.Union([t.String(), t.Array(t.String())]) }),
  indicesGetDataStream1Query: t.Object({
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  indicesGetDataStream1Response200: t.Object({
    data_streams: t.Array(IndicesCommonDataStreamSchema),
  }),
  indicesCreateDataStream0Params: t.Object({ name: t.String() }),
  indicesCreateDataStream0Query: t.Object({
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  indicesCreateDataStream0Body: t.Object({}, { description: 'The data stream definition' }),
  indicesDeleteDataStream0Params: t.Object({ name: t.Union([t.String(), t.Array(t.String())]) }),
  indicesDeleteDataStream0Query: t.Object({
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  indicesDataStreamsStats1Params: t.Object({
    name: t.Union([t.String(), t.Array(t.String())], {
      description:
        'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
    }),
  }),
  indicesDataStreamsStats1Query: t.Object({
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  indicesDataStreamsStats1Response200: t.Object({
    _shards: CommonShardStatisticsSchema,
    backing_indices: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of backing indexes for the selected data streams.',
    }),
    data_stream_count: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of selected data streams.',
    }),
    data_streams: t.Array(IndicesCommonDataStreamStatsSchema, {
      description: 'Contains statistics for the selected data streams.',
    }),
    total_store_size: t.Optional(CommonHumanReadableByteCountSchema),
    total_store_size_bytes: CommonByteCountSchema,
  }),
} as const

export type DataStreamModel = {
  [k in keyof typeof DataStreamModel]: UnwrapSchema<(typeof DataStreamModel)[k]>
}
