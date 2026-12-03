import { t, type UnwrapSchema } from 'elysia'
import {
  TypesTaskIdSchema,
  EnrichTypesPolicySchema,
  EnrichTypesSummarySchema,
  EnrichExecutePolicyExecuteEnrichPolicyStatusSchema,
  EnrichStatsCacheStatsSchema,
  EnrichStatsCoordinatorStatsSchema,
  EnrichStatsExecutingPolicySchema,
} from '../../components/schemas'

export const EnrichModel = {
  enrichGetPolicyParams: t.Object({ name: t.Union([t.String(), t.Array(t.String())]) }),
  enrichGetPolicyQuery: t.Object({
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
  enrichGetPolicyResponse200: t.Object({ policies: t.Array(EnrichTypesSummarySchema) }),
  enrichPutPolicyParams: t.Object({ name: t.String() }),
  enrichPutPolicyQuery: t.Object({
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
  enrichPutPolicyBody: t.Object({
    geo_match: t.Optional(EnrichTypesPolicySchema),
    match: t.Optional(EnrichTypesPolicySchema),
    range: t.Optional(EnrichTypesPolicySchema),
  }),
  enrichDeletePolicyParams: t.Object({ name: t.String() }),
  enrichDeletePolicyQuery: t.Object({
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
  enrichExecutePolicyParams: t.Object({ name: t.String() }),
  enrichExecutePolicyQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    wait_for_completion: t.Optional(t.Boolean({ default: true })),
  }),
  enrichExecutePolicyResponse200: t.Object({
    status: t.Optional(EnrichExecutePolicyExecuteEnrichPolicyStatusSchema),
    task: t.Optional(TypesTaskIdSchema),
  }),
  enrichGetPolicy1Query: t.Object({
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
  enrichGetPolicy1Response200: t.Object({ policies: t.Array(EnrichTypesSummarySchema) }),
  enrichStatsQuery: t.Object({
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
  enrichStatsResponse200: t.Object({
    coordinator_stats: t.Array(EnrichStatsCoordinatorStatsSchema, {
      description:
        'Objects containing information about each coordinating ingest node for configured enrich processors.',
    }),
    executing_policies: t.Array(EnrichStatsExecutingPolicySchema, {
      description:
        'Objects containing information about each enrich policy that is currently executing.',
    }),
    cache_stats: t.Optional(
      t.Array(EnrichStatsCacheStatsSchema, {
        description:
          'Objects containing information about the enrich cache stats on each ingest node.',
      }),
    ),
  }),
} as const

export type EnrichModel = { [k in keyof typeof EnrichModel]: UnwrapSchema<(typeof EnrichModel)[k]> }
