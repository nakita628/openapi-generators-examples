import { t, type UnwrapSchema } from 'elysia'
import {
  TypesByteSizeSchema,
  TypesDurationSchema,
  TypesIndexNameSchema,
  TypesIndexPatternSchema,
  TypesIndexPatternsSchema,
  TypesShardStatisticsSchema,
  TypesUuidSchema,
  CcrTypesFollowIndexStatsSchema,
  CcrFollowInfoFollowerIndexSchema,
  CcrGetAutoFollowPatternAutoFollowPatternSchema,
  CcrStatsAutoFollowStatsSchema,
  CcrStatsFollowStatsSchema,
  IndicesTypesIndexSettingsSchema,
} from '../../components/schemas'

export const CcrModel = {
  ccrGetAutoFollowPattern1Params: t.Object({ name: t.String() }),
  ccrGetAutoFollowPattern1Query: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  ccrGetAutoFollowPattern1Response200: t.Object({
    patterns: t.Array(CcrGetAutoFollowPatternAutoFollowPatternSchema),
  }),
  ccrPutAutoFollowPatternParams: t.Object({ name: t.String() }),
  ccrPutAutoFollowPatternQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  ccrPutAutoFollowPatternBody: t.Object({
    remote_cluster: t.String({
      description: 'The remote cluster containing the leader indices to match against.',
    }),
    follow_index_pattern: t.Optional(TypesIndexPatternSchema),
    leader_index_patterns: t.Optional(TypesIndexPatternsSchema),
    leader_index_exclusion_patterns: t.Optional(TypesIndexPatternsSchema),
    max_outstanding_read_requests: t.Optional(
      t.Number({
        description: 'The maximum number of outstanding reads requests from the remote cluster.',
        default: 12,
      }),
    ),
    settings: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description:
          'Settings to override from the leader index. Note that certain settings can not be overrode (e.g., index.number_of_shards).',
      }),
    ),
    max_outstanding_write_requests: t.Optional(
      t.Number({
        description: 'The maximum number of outstanding reads requests from the remote cluster.',
        default: 9,
      }),
    ),
    read_poll_timeout: t.Optional(TypesDurationSchema),
    max_read_request_operation_count: t.Optional(
      t.Number({
        description: 'The maximum number of operations to pull per read from the remote cluster.',
        default: 5120,
      }),
    ),
    max_read_request_size: t.Optional(TypesByteSizeSchema),
    max_retry_delay: t.Optional(TypesDurationSchema),
    max_write_buffer_count: t.Optional(
      t.Number({
        description:
          'The maximum number of operations that can be queued for writing. When this limit is reached, reads from the remote cluster will be deferred until the number of queued operations goes below the limit.',
        default: 2147483647,
      }),
    ),
    max_write_buffer_size: t.Optional(TypesByteSizeSchema),
    max_write_request_operation_count: t.Optional(
      t.Number({
        description:
          'The maximum number of operations per bulk write request executed on the follower.',
        default: 5120,
      }),
    ),
    max_write_request_size: t.Optional(TypesByteSizeSchema),
  }),
  ccrDeleteAutoFollowPatternParams: t.Object({ name: t.String() }),
  ccrDeleteAutoFollowPatternQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  ccrFollowParams: t.Object({ alias: t.String() }),
  ccrFollowQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    wait_for_active_shards: t.Optional(
      t.Union([t.Number(), t.UnionEnum(['all', 'index-setting'], { default: undefined })]),
    ),
  }),
  ccrFollowBody: t.Object({
    data_stream_name: t.Optional(
      t.String({
        description:
          'If the leader index is part of a data stream, the name to which the local data stream for the followed index should be renamed.',
      }),
    ),
    leader_index: TypesIndexNameSchema,
    max_outstanding_read_requests: t.Optional(
      t.Number({
        description: 'The maximum number of outstanding reads requests from the remote cluster.',
      }),
    ),
    max_outstanding_write_requests: t.Optional(
      t.Number({
        description: 'The maximum number of outstanding write requests on the follower.',
      }),
    ),
    max_read_request_operation_count: t.Optional(
      t.Number({
        description: 'The maximum number of operations to pull per read from the remote cluster.',
      }),
    ),
    max_read_request_size: t.Optional(TypesByteSizeSchema),
    max_retry_delay: t.Optional(TypesDurationSchema),
    max_write_buffer_count: t.Optional(
      t.Number({
        description:
          'The maximum number of operations that can be queued for writing. When this limit is reached, reads from the remote cluster will be\ndeferred until the number of queued operations goes below the limit.',
      }),
    ),
    max_write_buffer_size: t.Optional(TypesByteSizeSchema),
    max_write_request_operation_count: t.Optional(
      t.Number({
        description:
          'The maximum number of operations per bulk write request executed on the follower.',
      }),
    ),
    max_write_request_size: t.Optional(TypesByteSizeSchema),
    read_poll_timeout: t.Optional(TypesDurationSchema),
    remote_cluster: t.String({ description: 'The remote cluster containing the leader index.' }),
    settings: t.Optional(IndicesTypesIndexSettingsSchema),
  }),
  ccrFollowResponse200: t.Object({
    follow_index_created: t.Boolean(),
    follow_index_shards_acked: t.Boolean(),
    index_following_started: t.Boolean(),
  }),
  ccrFollowInfoParams: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  ccrFollowInfoQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  ccrFollowInfoResponse200: t.Object({
    follower_indices: t.Array(CcrFollowInfoFollowerIndexSchema),
  }),
  ccrFollowStatsParams: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  ccrFollowStatsQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  ccrFollowStatsResponse200: t.Object({
    indices: t.Array(CcrTypesFollowIndexStatsSchema, {
      description: 'An array of follower index statistics.',
    }),
  }),
  ccrForgetFollowerParams: t.Object({ alias: t.String() }),
  ccrForgetFollowerQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  ccrForgetFollowerBody: t.Object({
    follower_cluster: t.Optional(t.String()),
    follower_index: t.Optional(TypesIndexNameSchema),
    follower_index_uuid: t.Optional(TypesUuidSchema),
    leader_remote_cluster: t.Optional(t.String()),
  }),
  ccrForgetFollowerResponse200: t.Object({ _shards: TypesShardStatisticsSchema }),
  ccrGetAutoFollowPatternQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  ccrGetAutoFollowPatternResponse200: t.Object({
    patterns: t.Array(CcrGetAutoFollowPatternAutoFollowPatternSchema),
  }),
  ccrPauseAutoFollowPatternParams: t.Object({ name: t.String() }),
  ccrPauseAutoFollowPatternQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  ccrPauseFollowParams: t.Object({ alias: t.String() }),
  ccrPauseFollowQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  ccrResumeAutoFollowPatternParams: t.Object({ name: t.String() }),
  ccrResumeAutoFollowPatternQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  ccrResumeFollowParams: t.Object({ alias: t.String() }),
  ccrResumeFollowQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  ccrResumeFollowBody: t.Object({
    max_outstanding_read_requests: t.Optional(t.Number()),
    max_outstanding_write_requests: t.Optional(t.Number()),
    max_read_request_operation_count: t.Optional(t.Number()),
    max_read_request_size: t.Optional(t.String()),
    max_retry_delay: t.Optional(TypesDurationSchema),
    max_write_buffer_count: t.Optional(t.Number()),
    max_write_buffer_size: t.Optional(t.String()),
    max_write_request_operation_count: t.Optional(t.Number()),
    max_write_request_size: t.Optional(t.String()),
    read_poll_timeout: t.Optional(TypesDurationSchema),
  }),
  ccrStatsQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  ccrStatsResponse200: t.Object({
    auto_follow_stats: CcrStatsAutoFollowStatsSchema,
    follow_stats: CcrStatsFollowStatsSchema,
  }),
  ccrUnfollowParams: t.Object({ alias: t.String() }),
  ccrUnfollowQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
} as const

export type CcrModel = { [k in keyof typeof CcrModel]: UnwrapSchema<(typeof CcrModel)[k]> }
