import { Elysia } from 'elysia'
import {
  GlobalKnnEvalKnnEvalDocsQuerySourceSchema,
  GlobalKnnEvalKnnEvalFailureSchema,
  GlobalKnnEvalKnnEvalQuerySourceSchema,
  GlobalKnnEvalKnnEvalQuerySourceSummarySchema,
  GlobalKnnEvalKnnEvalQuerySourceTypeSchema,
  GlobalKnnEvalKnnEvalQueryVectorSchema,
  GlobalKnnEvalKnnEvalReportedSettingsSchema,
  GlobalKnnEvalKnnEvalResultSchema,
  GlobalKnnEvalKnnEvalSettingsSchema,
  GlobalKnnEvalKnnEvalVectorOpsKindSchema,
  GlobalKnnEvalKnnEvalVectorsQuerySourceSchema,
  TypesDurationValueUnitMillisSchema,
  TypesErrorCauseSchema,
  TypesFieldSchema,
  TypesQueryVectorSchema,
  TypesRescoreVectorSchema,
  TypesTaskIdSchema,
  TypesUnitMillisSchema,
} from '../../components/schemas'
import { KnnEvalModel } from './model'

export const knnEval = new Elysia()
  .model({
    GlobalKnnEvalKnnEvalDocsQuerySource: GlobalKnnEvalKnnEvalDocsQuerySourceSchema,
    GlobalKnnEvalKnnEvalFailure: GlobalKnnEvalKnnEvalFailureSchema,
    GlobalKnnEvalKnnEvalQuerySource: GlobalKnnEvalKnnEvalQuerySourceSchema,
    GlobalKnnEvalKnnEvalQuerySourceSummary: GlobalKnnEvalKnnEvalQuerySourceSummarySchema,
    GlobalKnnEvalKnnEvalQuerySourceType: GlobalKnnEvalKnnEvalQuerySourceTypeSchema,
    GlobalKnnEvalKnnEvalQueryVector: GlobalKnnEvalKnnEvalQueryVectorSchema,
    GlobalKnnEvalKnnEvalReportedSettings: GlobalKnnEvalKnnEvalReportedSettingsSchema,
    GlobalKnnEvalKnnEvalResult: GlobalKnnEvalKnnEvalResultSchema,
    GlobalKnnEvalKnnEvalSettings: GlobalKnnEvalKnnEvalSettingsSchema,
    GlobalKnnEvalKnnEvalVectorOpsKind: GlobalKnnEvalKnnEvalVectorOpsKindSchema,
    GlobalKnnEvalKnnEvalVectorsQuerySource: GlobalKnnEvalKnnEvalVectorsQuerySourceSchema,
    TypesDurationValueUnitMillis: TypesDurationValueUnitMillisSchema,
    TypesErrorCause: TypesErrorCauseSchema,
    TypesField: TypesFieldSchema,
    TypesQueryVector: TypesQueryVectorSchema,
    TypesRescoreVector: TypesRescoreVectorSchema,
    TypesTaskId: TypesTaskIdSchema,
    TypesUnitMillis: TypesUnitMillisSchema,
  })
  .get('/:alias/_knn_eval', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: KnnEvalModel.knnEvalParams,
    query: KnnEvalModel.knnEvalQuery,
    body: KnnEvalModel.knnEvalBody,
    response: { 200: KnnEvalModel.knnEvalResponse200 },
    detail: {
      tags: ['search'],
      summary: 'Evaluate kNN search settings',
      description:
        "Estimate the recall and cost of approximate kNN search configurations on a `dense_vector` field against a more thorough baseline.\nThe field must use the `bbq_disk` index type, and must not be inside a nested object.\n\nEach `knn_settings` entry reports the mean recall of the baseline's top `k`, not of relevance judgments, plus included and excluded query counts and cost totals.\nA query is excluded from the mean recall when the candidate finds a document scoring above the baseline's lowest top `k` score.\nA baseline returning fewer than `k` hits fails that query, because recall at `k` is undefined.\nAll configurations run against one point in time.\n\nThe default baseline uses a `visit_percentage` of 20 and a `rescore_vector.oversample` of 100.\nAn exact full-precision baseline must be requested explicitly with `allow_exact_baseline`, and is limited to 100 million vector-by-query comparisons.\n\nThe request is refused when the `search.knn_eval.enabled` cluster setting or the `index.knn_eval.enabled` index setting is `false`.\n\n## Required authorization\n\n* Index privileges: `read`,`view_index_metadata`\n",
      operationId: 'knn-eval',
    },
  })
  .post('/:alias/_knn_eval', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: KnnEvalModel.knnEval1Params,
    query: KnnEvalModel.knnEval1Query,
    body: KnnEvalModel.knnEval1Body,
    response: { 200: KnnEvalModel.knnEval1Response200 },
    detail: {
      tags: ['search'],
      summary: 'Evaluate kNN search settings',
      description:
        "Estimate the recall and cost of approximate kNN search configurations on a `dense_vector` field against a more thorough baseline.\nThe field must use the `bbq_disk` index type, and must not be inside a nested object.\n\nEach `knn_settings` entry reports the mean recall of the baseline's top `k`, not of relevance judgments, plus included and excluded query counts and cost totals.\nA query is excluded from the mean recall when the candidate finds a document scoring above the baseline's lowest top `k` score.\nA baseline returning fewer than `k` hits fails that query, because recall at `k` is undefined.\nAll configurations run against one point in time.\n\nThe default baseline uses a `visit_percentage` of 20 and a `rescore_vector.oversample` of 100.\nAn exact full-precision baseline must be requested explicitly with `allow_exact_baseline`, and is limited to 100 million vector-by-query comparisons.\n\nThe request is refused when the `search.knn_eval.enabled` cluster setting or the `index.knn_eval.enabled` index setting is `false`.\n\n## Required authorization\n\n* Index privileges: `read`,`view_index_metadata`\n",
      operationId: 'knn-eval-1',
    },
  })
