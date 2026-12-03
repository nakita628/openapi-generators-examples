import { t, type UnwrapSchema } from 'elysia'
import {
  GlobalKnnEvalKnnEvalFailureSchema,
  GlobalKnnEvalKnnEvalQuerySourceSchema,
  GlobalKnnEvalKnnEvalQuerySourceSummarySchema,
  GlobalKnnEvalKnnEvalReportedSettingsSchema,
  GlobalKnnEvalKnnEvalResultSchema,
  GlobalKnnEvalKnnEvalSettingsSchema,
  GlobalKnnEvalKnnEvalVectorOpsKindSchema,
  TypesDurationValueUnitMillisSchema,
  TypesFieldSchema,
  TypesTaskIdSchema,
} from '../../components/schemas'

export const KnnEvalModel = {
  knnEvalParams: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  knnEvalQuery: t.Object({
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    wait_for_completion: t.Optional(t.Boolean({ default: true })),
  }),
  knnEvalBody: t.Object({
    field: TypesFieldSchema,
    k: t.Number({
      description: 'The number of nearest neighbors to compute the recall for, from 1 to 1000.',
    }),
    query_source: GlobalKnnEvalKnnEvalQuerySourceSchema,
    baseline: t.Optional(GlobalKnnEvalKnnEvalSettingsSchema),
    knn_settings: t.Array(GlobalKnnEvalKnnEvalSettingsSchema, {
      description: 'The kNN search settings to evaluate, from 1 to 32 unique entries.',
    }),
    allow_exact_baseline: t.Optional(
      t.Boolean({
        description:
          'If `true`, the `baseline` can be `exact`.\nAn exact baseline compares every vector at full precision, and can severely slow down other searches.',
        default: false,
      }),
    ),
  }),
  knnEvalResponse200: t.Object({
    query_source: t.Optional(GlobalKnnEvalKnnEvalQuerySourceSummarySchema),
    baseline: t.Optional(GlobalKnnEvalKnnEvalReportedSettingsSchema),
    baseline_took_ms: t.Optional(TypesDurationValueUnitMillisSchema),
    baseline_vector_ops: t.Optional(
      t.Number({
        description:
          'The number of vector operations of the baseline searches.\nNot returned when `wait_for_completion` is `false`.',
      }),
    ),
    baseline_vector_ops_kind: t.Optional(GlobalKnnEvalKnnEvalVectorOpsKindSchema),
    results: t.Optional(
      t.Array(GlobalKnnEvalKnnEvalResultSchema, {
        description:
          'The results of each `knn_settings` entry, in the order of the request.\nNot returned when `wait_for_completion` is `false`.',
      }),
    ),
    failures: t.Optional(
      t.Record(t.String(), GlobalKnnEvalKnnEvalFailureSchema, {
        description:
          'The queries that failed, by query identifier.\nNot returned when `wait_for_completion` is `false`.',
      }),
    ),
    task: t.Optional(TypesTaskIdSchema),
  }),
  knnEval1Params: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  knnEval1Query: t.Object({
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    wait_for_completion: t.Optional(t.Boolean({ default: true })),
  }),
  knnEval1Body: t.Object({
    field: TypesFieldSchema,
    k: t.Number({
      description: 'The number of nearest neighbors to compute the recall for, from 1 to 1000.',
    }),
    query_source: GlobalKnnEvalKnnEvalQuerySourceSchema,
    baseline: t.Optional(GlobalKnnEvalKnnEvalSettingsSchema),
    knn_settings: t.Array(GlobalKnnEvalKnnEvalSettingsSchema, {
      description: 'The kNN search settings to evaluate, from 1 to 32 unique entries.',
    }),
    allow_exact_baseline: t.Optional(
      t.Boolean({
        description:
          'If `true`, the `baseline` can be `exact`.\nAn exact baseline compares every vector at full precision, and can severely slow down other searches.',
        default: false,
      }),
    ),
  }),
  knnEval1Response200: t.Object({
    query_source: t.Optional(GlobalKnnEvalKnnEvalQuerySourceSummarySchema),
    baseline: t.Optional(GlobalKnnEvalKnnEvalReportedSettingsSchema),
    baseline_took_ms: t.Optional(TypesDurationValueUnitMillisSchema),
    baseline_vector_ops: t.Optional(
      t.Number({
        description:
          'The number of vector operations of the baseline searches.\nNot returned when `wait_for_completion` is `false`.',
      }),
    ),
    baseline_vector_ops_kind: t.Optional(GlobalKnnEvalKnnEvalVectorOpsKindSchema),
    results: t.Optional(
      t.Array(GlobalKnnEvalKnnEvalResultSchema, {
        description:
          'The results of each `knn_settings` entry, in the order of the request.\nNot returned when `wait_for_completion` is `false`.',
      }),
    ),
    failures: t.Optional(
      t.Record(t.String(), GlobalKnnEvalKnnEvalFailureSchema, {
        description:
          'The queries that failed, by query identifier.\nNot returned when `wait_for_completion` is `false`.',
      }),
    ),
    task: t.Optional(TypesTaskIdSchema),
  }),
} as const

export type KnnEvalModel = {
  [k in keyof typeof KnnEvalModel]: UnwrapSchema<(typeof KnnEvalModel)[k]>
}
