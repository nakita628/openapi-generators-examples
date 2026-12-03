import { Elysia } from 'elysia'
import {
  ErrorResponseSchema,
  JobSourceFileRequestSchema,
  JobSourceFileResponseSchema,
  JobUsageSchema,
  QualityEvaluationApiErrorSchema,
  QualityEvaluationAppliedGlossaryTermPairSchema,
  QualityEvaluationDoneSchema,
  QualityEvaluationFailedSchema,
  QualityEvaluationIssueSchema,
  QualityEvaluationProcessingSchema,
  QualityEvaluationSegmentSchema,
  QualityEvaluationSpanSchema,
  ResultStatusSchema,
  SourceLanguageSchema,
  TargetLanguageSchema,
  VoiceTranslateCreateJobRequestSchema,
  VoiceTranslateCreateJobResponseSchema,
  VoiceTranslateJobParametersRequestSchema,
  VoiceTranslateJobParametersResponseSchema,
  VoiceTranslateJobSourceContentTypeSchema,
  VoiceTranslateJobStatusResponseSchema,
  VoiceTranslateJobTargetOutputTypeSchema,
  VoiceTranslateJobTargetRequestSchema,
  VoiceTranslateJobTargetResponseSchema,
  VoiceTranslateJobTargetResultSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    ErrorResponse: ErrorResponseSchema,
    JobSourceFileRequest: JobSourceFileRequestSchema,
    JobSourceFileResponse: JobSourceFileResponseSchema,
    JobUsage: JobUsageSchema,
    QualityEvaluationApiError: QualityEvaluationApiErrorSchema,
    QualityEvaluationAppliedGlossaryTermPair: QualityEvaluationAppliedGlossaryTermPairSchema,
    QualityEvaluationDone: QualityEvaluationDoneSchema,
    QualityEvaluationFailed: QualityEvaluationFailedSchema,
    QualityEvaluationIssue: QualityEvaluationIssueSchema,
    QualityEvaluationProcessing: QualityEvaluationProcessingSchema,
    QualityEvaluationSegment: QualityEvaluationSegmentSchema,
    QualityEvaluationSpan: QualityEvaluationSpanSchema,
    ResultStatus: ResultStatusSchema,
    SourceLanguage: SourceLanguageSchema,
    TargetLanguage: TargetLanguageSchema,
    VoiceTranslateCreateJobRequest: VoiceTranslateCreateJobRequestSchema,
    VoiceTranslateCreateJobResponse: VoiceTranslateCreateJobResponseSchema,
    VoiceTranslateJobParametersRequest: VoiceTranslateJobParametersRequestSchema,
    VoiceTranslateJobParametersResponse: VoiceTranslateJobParametersResponseSchema,
    VoiceTranslateJobSourceContentType: VoiceTranslateJobSourceContentTypeSchema,
    VoiceTranslateJobStatusResponse: VoiceTranslateJobStatusResponseSchema,
    VoiceTranslateJobTargetOutputType: VoiceTranslateJobTargetOutputTypeSchema,
    VoiceTranslateJobTargetRequest: VoiceTranslateJobTargetRequestSchema,
    VoiceTranslateJobTargetResponse: VoiceTranslateJobTargetResponseSchema,
    VoiceTranslateJobTargetResult: VoiceTranslateJobTargetResultSchema,
  })
  .post('/v1/jobs/voice/translate', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.createVoiceTranslateJobQuery,
    body: 'VoiceTranslateCreateJobRequest',
    response: {
      201: 'VoiceTranslateCreateJobResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      429: 'ErrorResponse',
    },
    detail: {
      tags: ['VoiceTranslateJob'],
      summary: 'Create a voice translation job',
      description:
        'Creates an async voice translation job. The response includes an upload URL for the source audio file.',
      operationId: 'createVoiceTranslateJob',
      security: [{ auth_header: [] }],
    },
  })
  .get('/v1/jobs/voice/translate/:job_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getVoiceTranslateJobStatusParams,
    query: V1Model.getVoiceTranslateJobStatusQuery,
    response: {
      200: 'VoiceTranslateJobStatusResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      429: 'ErrorResponse',
    },
    detail: {
      tags: ['VoiceTranslateJob'],
      summary: 'Get voice translation job status',
      description:
        "Returns the current status of a voice translation job, including per-target result statuses.\n\nWhen a target's status is `complete`, the response includes a `download_url` and `signature` for that target. Results are returned in the same order as the targets in the create request.",
      operationId: 'getVoiceTranslateJobStatus',
      security: [{ auth_header: [] }],
    },
  })
  .get('/v1/quality-evaluations/:job_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.pollQualityEvaluationParams,
    response: {
      200: V1Model.pollQualityEvaluationResponse200,
      202: 'QualityEvaluationProcessing',
      400: 'QualityEvaluationApiError',
      404: 'QualityEvaluationApiError',
      429: 'ErrorResponse',
    },
    detail: {
      tags: ['QualityEvaluation'],
      summary: 'Poll for the evaluation result',
      description:
        'Returns the current state of a quality evaluation. While the evaluation is in progress the response carries only status information; once it completes, the response carries the full report.\n\nEvaluations are requested with `enable_quality_evaluation` on [`POST /v2/document`](/api-reference/document/upload-and-translate-a-document). There is no public endpoint for starting one.',
      operationId: 'pollQualityEvaluation',
      security: [{ auth_header: [] }],
    },
  })
