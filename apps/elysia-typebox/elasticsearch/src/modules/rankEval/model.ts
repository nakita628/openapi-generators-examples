import { t, type UnwrapSchema } from 'elysia'
import {
  GlobalRankEvalRankEvalMetricSchema,
  GlobalRankEvalRankEvalMetricDetailSchema,
  GlobalRankEvalRankEvalRequestItemSchema,
  GlobalRankEvalRankEvalTemplateSchema,
} from '../../components/schemas'

export const RankEvalModel = {
  rankEvalQuery: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    search_type: t.Optional(
      t.UnionEnum(['query_then_fetch', 'dfs_query_then_fetch'], { default: undefined }),
    ),
  }),
  rankEvalBody: t.Object({
    requests: t.Array(GlobalRankEvalRankEvalRequestItemSchema, {
      description: 'A set of typical search requests, together with their provided ratings.',
    }),
    metric: t.Optional(GlobalRankEvalRankEvalMetricSchema),
    templates: t.Optional(
      t.Array(GlobalRankEvalRankEvalTemplateSchema, {
        description:
          "Query templates that the rated requests can refer to by their `template_id`.\nThis way, queries that differ only in their parameters don't have to be repeated in `requests`.",
      }),
    ),
  }),
  rankEvalResponse200: t.Object({
    metric_score: t.Number({
      description: 'The overall evaluation quality calculated by the defined metric',
    }),
    details: t.Record(t.String(), GlobalRankEvalRankEvalMetricDetailSchema, {
      description:
        'The details section contains one entry for every query in the original requests section, keyed by the search request id',
    }),
    failures: t.Record(t.String(), t.Object({})),
  }),
  rankEval1Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    search_type: t.Optional(
      t.UnionEnum(['query_then_fetch', 'dfs_query_then_fetch'], { default: undefined }),
    ),
  }),
  rankEval1Body: t.Object({
    requests: t.Array(GlobalRankEvalRankEvalRequestItemSchema, {
      description: 'A set of typical search requests, together with their provided ratings.',
    }),
    metric: t.Optional(GlobalRankEvalRankEvalMetricSchema),
    templates: t.Optional(
      t.Array(GlobalRankEvalRankEvalTemplateSchema, {
        description:
          "Query templates that the rated requests can refer to by their `template_id`.\nThis way, queries that differ only in their parameters don't have to be repeated in `requests`.",
      }),
    ),
  }),
  rankEval1Response200: t.Object({
    metric_score: t.Number({
      description: 'The overall evaluation quality calculated by the defined metric',
    }),
    details: t.Record(t.String(), GlobalRankEvalRankEvalMetricDetailSchema, {
      description:
        'The details section contains one entry for every query in the original requests section, keyed by the search request id',
    }),
    failures: t.Record(t.String(), t.Object({})),
  }),
  rankEval2Params: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  rankEval2Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    search_type: t.Optional(
      t.UnionEnum(['query_then_fetch', 'dfs_query_then_fetch'], { default: undefined }),
    ),
  }),
  rankEval2Body: t.Object({
    requests: t.Array(GlobalRankEvalRankEvalRequestItemSchema, {
      description: 'A set of typical search requests, together with their provided ratings.',
    }),
    metric: t.Optional(GlobalRankEvalRankEvalMetricSchema),
    templates: t.Optional(
      t.Array(GlobalRankEvalRankEvalTemplateSchema, {
        description:
          "Query templates that the rated requests can refer to by their `template_id`.\nThis way, queries that differ only in their parameters don't have to be repeated in `requests`.",
      }),
    ),
  }),
  rankEval2Response200: t.Object({
    metric_score: t.Number({
      description: 'The overall evaluation quality calculated by the defined metric',
    }),
    details: t.Record(t.String(), GlobalRankEvalRankEvalMetricDetailSchema, {
      description:
        'The details section contains one entry for every query in the original requests section, keyed by the search request id',
    }),
    failures: t.Record(t.String(), t.Object({})),
  }),
  rankEval3Params: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  rankEval3Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    search_type: t.Optional(
      t.UnionEnum(['query_then_fetch', 'dfs_query_then_fetch'], { default: undefined }),
    ),
  }),
  rankEval3Body: t.Object({
    requests: t.Array(GlobalRankEvalRankEvalRequestItemSchema, {
      description: 'A set of typical search requests, together with their provided ratings.',
    }),
    metric: t.Optional(GlobalRankEvalRankEvalMetricSchema),
    templates: t.Optional(
      t.Array(GlobalRankEvalRankEvalTemplateSchema, {
        description:
          "Query templates that the rated requests can refer to by their `template_id`.\nThis way, queries that differ only in their parameters don't have to be repeated in `requests`.",
      }),
    ),
  }),
  rankEval3Response200: t.Object({
    metric_score: t.Number({
      description: 'The overall evaluation quality calculated by the defined metric',
    }),
    details: t.Record(t.String(), GlobalRankEvalRankEvalMetricDetailSchema, {
      description:
        'The details section contains one entry for every query in the original requests section, keyed by the search request id',
    }),
    failures: t.Record(t.String(), t.Object({})),
  }),
} as const

export type RankEvalModel = {
  [k in keyof typeof RankEvalModel]: UnwrapSchema<(typeof RankEvalModel)[k]>
}
