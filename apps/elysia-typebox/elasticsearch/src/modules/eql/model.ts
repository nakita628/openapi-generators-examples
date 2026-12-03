import { t, type UnwrapSchema } from 'elysia'
import {
  TypesDurationSchema,
  TypesEpochTimeUnitMillisSchema,
  TypesFieldSchema,
  TypesIdSchema,
  TypesMappingRuntimeFieldsSchema,
  TypesQueryDslFieldAndFormatSchema,
  TypesQueryDslQueryContainerSchema,
  TypesUintSchema,
  EqlSearchResultPositionSchema,
} from '../../components/schemas'

export const EqlModel = {
  eqlGetParams: t.Object({ id: t.String() }),
  eqlGetQuery: t.Object({
    keep_alive: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    wait_for_completion_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  eqlDeleteParams: t.Object({ id: t.String() }),
  eqlGetStatusParams: t.Object({ id: t.String() }),
  eqlGetStatusResponse200: t.Object({
    id: TypesIdSchema,
    is_partial: t.Boolean({
      description:
        'If true, the search request is still executing. If false, the search is completed.',
    }),
    is_running: t.Boolean({
      description:
        'If true, the response does not contain complete search results. This could be because either the search is still running (is_running status is false), or because it is already completed (is_running status is true) and results are partial due to failures or timeouts.',
    }),
    start_time_in_millis: t.Optional(TypesEpochTimeUnitMillisSchema),
    expiration_time_in_millis: t.Optional(TypesEpochTimeUnitMillisSchema),
    completion_status: t.Optional(
      t.Number({
        description: 'For a completed search shows the http status code of the completed search.',
      }),
    ),
  }),
  eqlSearchParams: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  eqlSearchQuery: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    allow_partial_search_results: t.Optional(t.Boolean({ default: true })),
    allow_partial_sequence_results: t.Optional(t.Boolean({ default: false })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ccs_minimize_roundtrips: t.Optional(t.Boolean({ default: true })),
    ignore_unavailable: t.Optional(t.Boolean({ default: true })),
    keep_alive: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    keep_on_completion: t.Optional(t.Boolean({ default: false })),
    wait_for_completion_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  eqlSearchBody: t.Object({
    query: t.String({ description: 'EQL query you wish to run.' }),
    case_sensitive: t.Optional(t.Boolean()),
    event_category_field: t.Optional(TypesFieldSchema),
    tiebreaker_field: t.Optional(TypesFieldSchema),
    timestamp_field: t.Optional(TypesFieldSchema),
    fetch_size: t.Optional(TypesUintSchema),
    filter: t.Optional(
      t.Union([TypesQueryDslQueryContainerSchema, t.Array(TypesQueryDslQueryContainerSchema)], {
        description:
          'Query, written in Query DSL, used to filter the events on which the EQL query runs.',
      }),
    ),
    keep_alive: t.Optional(TypesDurationSchema),
    keep_on_completion: t.Optional(t.Boolean()),
    wait_for_completion_timeout: t.Optional(TypesDurationSchema),
    allow_partial_search_results: t.Optional(
      t.Boolean({
        description:
          'Allow query execution also in case of shard failures.\nIf true, the query will keep running and will return results based on the available shards.\nFor sequences, the behavior can be further refined using allow_partial_sequence_results',
        default: true,
      }),
    ),
    allow_partial_sequence_results: t.Optional(
      t.Boolean({
        description:
          'This flag applies only to sequences and has effect only if allow_partial_search_results=true.\nIf true, the sequence query will return results based on the available shards, ignoring the others.\nIf false, the sequence query will return successfully, but will always have empty results.',
        default: false,
      }),
    ),
    size: t.Optional(TypesUintSchema),
    fields: t.Optional(
      t.Union([TypesQueryDslFieldAndFormatSchema, t.Array(TypesQueryDslFieldAndFormatSchema)], {
        description:
          'Array of wildcard (*) patterns. The response returns values for field names matching these patterns in the fields property of each hit.',
      }),
    ),
    result_position: t.Optional(EqlSearchResultPositionSchema),
    runtime_mappings: t.Optional(TypesMappingRuntimeFieldsSchema),
    max_samples_per_key: t.Optional(
      t.Number({
        description:
          'By default, the response of a sample query contains up to `10` samples, with one sample per unique set of join keys. Use the `size`\nparameter to get a smaller or larger set of samples. To retrieve more than one sample per set of join keys, use the\n`max_samples_per_key` parameter. Pipes are not supported for sample queries.',
        default: 1,
      }),
    ),
  }),
  eqlSearch1Params: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  eqlSearch1Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    allow_partial_search_results: t.Optional(t.Boolean({ default: true })),
    allow_partial_sequence_results: t.Optional(t.Boolean({ default: false })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ccs_minimize_roundtrips: t.Optional(t.Boolean({ default: true })),
    ignore_unavailable: t.Optional(t.Boolean({ default: true })),
    keep_alive: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    keep_on_completion: t.Optional(t.Boolean({ default: false })),
    wait_for_completion_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  eqlSearch1Body: t.Object({
    query: t.String({ description: 'EQL query you wish to run.' }),
    case_sensitive: t.Optional(t.Boolean()),
    event_category_field: t.Optional(TypesFieldSchema),
    tiebreaker_field: t.Optional(TypesFieldSchema),
    timestamp_field: t.Optional(TypesFieldSchema),
    fetch_size: t.Optional(TypesUintSchema),
    filter: t.Optional(
      t.Union([TypesQueryDslQueryContainerSchema, t.Array(TypesQueryDslQueryContainerSchema)], {
        description:
          'Query, written in Query DSL, used to filter the events on which the EQL query runs.',
      }),
    ),
    keep_alive: t.Optional(TypesDurationSchema),
    keep_on_completion: t.Optional(t.Boolean()),
    wait_for_completion_timeout: t.Optional(TypesDurationSchema),
    allow_partial_search_results: t.Optional(
      t.Boolean({
        description:
          'Allow query execution also in case of shard failures.\nIf true, the query will keep running and will return results based on the available shards.\nFor sequences, the behavior can be further refined using allow_partial_sequence_results',
        default: true,
      }),
    ),
    allow_partial_sequence_results: t.Optional(
      t.Boolean({
        description:
          'This flag applies only to sequences and has effect only if allow_partial_search_results=true.\nIf true, the sequence query will return results based on the available shards, ignoring the others.\nIf false, the sequence query will return successfully, but will always have empty results.',
        default: false,
      }),
    ),
    size: t.Optional(TypesUintSchema),
    fields: t.Optional(
      t.Union([TypesQueryDslFieldAndFormatSchema, t.Array(TypesQueryDslFieldAndFormatSchema)], {
        description:
          'Array of wildcard (*) patterns. The response returns values for field names matching these patterns in the fields property of each hit.',
      }),
    ),
    result_position: t.Optional(EqlSearchResultPositionSchema),
    runtime_mappings: t.Optional(TypesMappingRuntimeFieldsSchema),
    max_samples_per_key: t.Optional(
      t.Number({
        description:
          'By default, the response of a sample query contains up to `10` samples, with one sample per unique set of join keys. Use the `size`\nparameter to get a smaller or larger set of samples. To retrieve more than one sample per set of join keys, use the\n`max_samples_per_key` parameter. Pipes are not supported for sample queries.',
        default: 1,
      }),
    ),
  }),
} as const

export type EqlModel = { [k in keyof typeof EqlModel]: UnwrapSchema<(typeof EqlModel)[k]> }
