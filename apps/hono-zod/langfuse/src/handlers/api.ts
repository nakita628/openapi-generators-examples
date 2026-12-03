import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AnnotationQueueStatusSchema,
  CreateAnnotationQueueRequestSchema,
  CreateAnnotationQueueItemRequestSchema,
  UpdateAnnotationQueueItemRequestSchema,
  AnnotationQueueAssignmentRequestSchema,
  CreateBlobStorageIntegrationRequestSchema,
  CreateCommentRequestSchema,
  ObservationLevelSchema,
  CreateDatasetItemRequestSchema,
  CreateDatasetRequestSchema,
  CreateEvaluationRuleRequestSchema,
  UpdateEvaluationRuleRequestSchema,
  CreateEvaluatorRequestSchema,
  UpdateEvaluatorRequestSchema,
  SubmitFeedbackRequestSchema,
  UpsertLlmConnectionRequestSchema,
  PatchMediaBodySchema,
  GetMediaUploadUrlRequestSchema,
  CreateModelRequestSchema,
  OtelResourceSpanSchema,
  OrganizationModelScopeFilterSchema,
  UpsertOrganizationModelRequestSchema,
  MembershipRequestSchema,
  DeleteMembershipRequestSchema,
  CreatePromptRequestSchema,
  ScimNameSchema,
  ScimEmailSchema,
  CreateScoreConfigRequestSchema,
  UpdateScoreConfigRequestSchema,
  CreateScoresRequestSchema,
  CreateSkillVersionRequestSchema,
  UpdateSkillRequestSchema,
  UpdateSkillLabelsRequestSchema,
  UnstableBillableUnitsGranularitySchema,
  UnstableCreateDashboardWidgetRequestSchema,
  UnstableUpdateDashboardWidgetRequestSchema,
  UnstableCreateDashboardPlacementRequestSchema,
  UnstableUpdateDashboardPlacementRequestSchema,
  UnstableCreateDashboardRequestSchema,
  UnstableUpdateDashboardRequestSchema,
  UnstableTopicResultsOrderBySchema,
  UnstableTopicsOrderBySchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/public/annotation-queues',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/annotation-queues',
    sValidator('json', CreateAnnotationQueueRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/annotation-queues/:queueId',
    sValidator('param', z.object({ queueId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/annotation-queues/:queueId/items',
    sValidator('param', z.object({ queueId: z.string() })),
    sValidator(
      'query',
      z.object({
        status: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            AnnotationQueueStatusSchema.nullable(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/annotation-queues/:queueId/items',
    sValidator('param', z.object({ queueId: z.string() })),
    sValidator('json', CreateAnnotationQueueItemRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/annotation-queues/:queueId/items/:itemId',
    sValidator('param', z.object({ queueId: z.string(), itemId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/annotation-queues/:queueId/items/:itemId',
    sValidator('param', z.object({ queueId: z.string(), itemId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/annotation-queues/:queueId/items/:itemId',
    sValidator('param', z.object({ queueId: z.string(), itemId: z.string() })),
    sValidator('json', UpdateAnnotationQueueItemRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/annotation-queues/:queueId/assignments',
    sValidator('param', z.object({ queueId: z.string() })),
    sValidator('json', AnnotationQueueAssignmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/annotation-queues/:queueId/assignments',
    sValidator('param', z.object({ queueId: z.string() })),
    sValidator('json', AnnotationQueueAssignmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/public/integrations/blob-storage', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/public/integrations/blob-storage',
    sValidator('json', CreateBlobStorageIntegrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/integrations/blob-storage/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/integrations/blob-storage/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/comments',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        objectType: z.string().nullable().exactOptional(),
        objectId: z.string().nullable().exactOptional(),
        authorUserId: z.string().nullable().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/public/comments', sValidator('json', CreateCommentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/public/comments/:commentId',
    sValidator('param', z.object({ commentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/dataset-items',
    sValidator(
      'query',
      z.object({
        datasetName: z.string().nullable().exactOptional(),
        sourceTraceId: z.string().nullable().exactOptional(),
        sourceObservationId: z.string().nullable().exactOptional(),
        version: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        page: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/public/dataset-items', sValidator('json', CreateDatasetItemRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/public/dataset-items/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/dataset-items/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/datasets',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/public/v2/datasets', sValidator('json', CreateDatasetRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/public/v2/datasets/:datasetName',
    sValidator('param', z.object({ datasetName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/evaluation-rules',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        cursor: z.string().nullable().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/v2/evaluation-rules',
    sValidator('json', CreateEvaluationRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/evaluation-rules/:evaluationRuleId',
    sValidator('param', z.object({ evaluationRuleId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/v2/evaluation-rules/:evaluationRuleId',
    sValidator('param', z.object({ evaluationRuleId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/v2/evaluation-rules/:evaluationRuleId',
    sValidator('param', z.object({ evaluationRuleId: z.string() })),
    sValidator('json', UpdateEvaluationRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/evaluators',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        cursor: z.string().nullable().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/public/v2/evaluators', sValidator('json', CreateEvaluatorRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/public/v2/evaluators/:evaluatorId',
    sValidator('param', z.object({ evaluatorId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/v2/evaluators/:evaluatorId',
    sValidator('param', z.object({ evaluatorId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/v2/evaluators/:evaluatorId',
    sValidator('param', z.object({ evaluatorId: z.string() })),
    sValidator('json', UpdateEvaluatorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/evaluators/:evaluatorId/versions',
    sValidator('param', z.object({ evaluatorId: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        cursor: z.string().nullable().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/experiments',
    sValidator(
      'query',
      z.object({
        fields: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        scoreLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        fromStartTime: z.iso.datetime({ offset: true }),
        toStartTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        id: z.string().nullable().exactOptional(),
        name: z.string().nullable().exactOptional(),
        datasetId: z.string().nullable().exactOptional(),
        filter: z.string().nullable().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/experiment-items',
    sValidator(
      'query',
      z.object({
        fields: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        scoreLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        fromStartTime: z.iso.datetime({ offset: true }),
        toStartTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        experimentId: z.string().nullable().exactOptional(),
        experimentName: z.string().nullable().exactOptional(),
        experimentItemId: z.string().nullable().exactOptional(),
        datasetId: z.string().nullable().exactOptional(),
        filter: z.string().nullable().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/public/feedback', sValidator('json', SubmitFeedbackRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/public/health', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/public/llm-connections',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/public/llm-connections',
    sValidator('json', UpsertLlmConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/llm-connections/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/organizations/llm-connections',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/public/organizations/llm-connections',
    sValidator('json', UpsertLlmConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/organizations/llm-connections/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/media/:mediaId',
    sValidator('param', z.object({ mediaId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/media/:mediaId',
    sValidator('param', z.object({ mediaId: z.string() })),
    sValidator('json', PatchMediaBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/public/media', sValidator('json', GetMediaUploadUrlRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/public/v2/metrics', sValidator('query', z.object({ query: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/public/models',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/public/models', sValidator('json', CreateModelRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/public/models/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/public/models/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', CreateModelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/public/models/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/public/v2/observations',
    sValidator(
      'query',
      z.object({
        fields: z.string().nullable().exactOptional(),
        expandMetadata: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        parseIoAsJson: z
          .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable())
          .exactOptional(),
        name: z.string().nullable().exactOptional(),
        userId: z.string().nullable().exactOptional(),
        sessionId: z.string().nullable().exactOptional(),
        type: z.string().nullable().exactOptional(),
        traceId: z.string().nullable().exactOptional(),
        level: z
          .preprocess((val) => (val === 'null' ? null : val), ObservationLevelSchema.nullable())
          .exactOptional(),
        parentObservationId: z.string().nullable().exactOptional(),
        isRootObservation: z
          .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable())
          .exactOptional(),
        environment: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().nullable()),
          )
          .exactOptional(),
        fromStartTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        toStartTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        version: z.string().nullable().exactOptional(),
        filter: z.string().nullable().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/otel/v1/traces',
    sValidator(
      'json',
      z.object({
        resourceSpans: z
          .array(OtelResourceSpanSchema)
          .meta({
            description:
              'Array of resource spans containing trace data as defined in the OTLP specification',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/organizations/models',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        scope: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            OrganizationModelScopeFilterSchema.nullable(),
          )
          .exactOptional(),
        search: z.string().nullable().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/public/organizations/models',
    sValidator('json', UpsertOrganizationModelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/organizations/models/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/organizations/models/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/public/organizations/memberships', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/public/organizations/memberships',
    sValidator('json', MembershipRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/organizations/memberships',
    sValidator('json', DeleteMembershipRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/projects/:projectId/memberships',
    sValidator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/public/projects/:projectId/memberships',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', MembershipRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/projects/:projectId/memberships',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', DeleteMembershipRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/public/organizations/projects', (c) => { throw new Error('Not implemented') })
  .get('/api/public/organizations/apiKeys', (c) => { throw new Error('Not implemented') })
  .get('/api/public/projects', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/public/projects',
    sValidator(
      'json',
      z.object({
        name: z.string(),
        metadata: z
          .any()
          .nullable()
          .meta({ description: 'Optional metadata for the project' })
          .exactOptional(),
        retention: z
          .int()
          .meta({
            description:
              'Number of days to retain data. Must be 0 or at least 3 days. Requires data-retention entitlement for non-zero values. Optional.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/public/projects/:projectId',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator(
      'json',
      z.object({
        name: z.string(),
        metadata: z
          .any()
          .nullable()
          .meta({ description: 'Optional metadata for the project' })
          .exactOptional(),
        retention: z
          .int()
          .nullable()
          .meta({
            description:
              'Number of days to retain data.\nMust be 0 or at least 3 days.\nRequires data-retention entitlement for non-zero values.\nOptional. Will retain existing retention setting if omitted.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/projects/:projectId',
    sValidator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/projects/:projectId/apiKeys',
    sValidator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/projects/:projectId/apiKeys',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional name for the API key. Cannot be provided together with note, even if either value is an empty string.',
          })
          .exactOptional(),
        note: z
          .string()
          .nullable()
          .meta({
            description:
              'Deprecated alias for name. Cannot be provided together with name, even if either value is an empty string.',
            deprecated: true,
          })
          .exactOptional(),
        expiresAt: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Optional expiration timestamp in ISO 8601 format. Must be in the future. Omit or set to null for a key that does not expire.',
          })
          .exactOptional(),
        publicKey: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional predefined public key. Must start with 'pk-lf-'. If provided, secretKey must also be provided.",
          })
          .exactOptional(),
        secretKey: z
          .string()
          .nullable()
          .meta({
            description:
              "Optional predefined secret key. Must start with 'sk-lf-'. If provided, publicKey must also be provided.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/projects/:projectId/apiKeys/:apiKeyId',
    sValidator('param', z.object({ projectId: z.string(), apiKeyId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/v2/prompts/:name/versions/:version',
    sValidator(
      'param',
      z.object({
        name: z.string(),
        version: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.object({
        newLabels: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'New labels for the prompt version. Labels are unique across versions. The "latest" label is reserved and managed by Langfuse.',
          })
          .exactOptional(),
        removeLabels: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Labels to remove from the prompt version. The "latest" label is reserved and managed by Langfuse.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/prompts/:promptName',
    sValidator('param', z.object({ promptName: z.string() })),
    sValidator(
      'query',
      z.object({
        version: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        label: z.string().nullable().exactOptional(),
        resolve: z
          .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable())
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/v2/prompts/:promptName',
    sValidator('param', z.object({ promptName: z.string() })),
    sValidator(
      'query',
      z.object({
        label: z.string().nullable().exactOptional(),
        version: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v3/prompts',
    sValidator(
      'query',
      z.object({
        name: z.string().nullable().exactOptional(),
        label: z.string().nullable().exactOptional(),
        tag: z.string().nullable().exactOptional(),
        version: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        fromUpdatedAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        toUpdatedAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        filter: z.string().nullable().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/prompts',
    sValidator(
      'query',
      z.object({
        name: z.string().nullable().exactOptional(),
        label: z.string().nullable().exactOptional(),
        tag: z.string().nullable().exactOptional(),
        page: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        fromUpdatedAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        toUpdatedAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        filter: z.string().nullable().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/public/v2/prompts', sValidator('json', CreatePromptRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/public/scim/ServiceProviderConfig', (c) => { throw new Error('Not implemented') })
  .get('/api/public/scim/ResourceTypes', (c) => { throw new Error('Not implemented') })
  .get('/api/public/scim/Schemas', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/public/scim/Users',
    sValidator(
      'query',
      z.object({
        filter: z.string().nullable().exactOptional(),
        startIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/scim/Users',
    sValidator(
      'json',
      z.object({
        userName: z.string().meta({ description: "User's email address (required)" }),
        name: ScimNameSchema.meta({ description: "User's name information" }),
        emails: z
          .array(ScimEmailSchema)
          .nullable()
          .meta({ description: "User's email addresses" })
          .exactOptional(),
        active: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether the user is active' })
          .exactOptional(),
        password: z
          .string()
          .nullable()
          .meta({
            description:
              'Ignored. Accepted only for compatibility with identity providers that always send a password on user creation (Okta sends a placeholder value even when password sync is disabled). No credential is created for the user; provisioned users authenticate via SSO or set a password themselves through the password reset flow.',
            deprecated: true,
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/scim/Users/:userId',
    sValidator('param', z.object({ userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/scim/Users/:userId',
    sValidator('param', z.object({ userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/score-configs',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/public/score-configs', sValidator('json', CreateScoreConfigRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/public/score-configs/:configId',
    sValidator('param', z.object({ configId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/score-configs/:configId',
    sValidator('param', z.object({ configId: z.string() })),
    sValidator('json', UpdateScoreConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/public/scores', sValidator('json', CreateScoresRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/public/scores/:scoreId',
    sValidator('param', z.object({ scoreId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v3/scores',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        fields: z.string().nullable().exactOptional(),
        id: z.string().nullable().exactOptional(),
        name: z.string().nullable().exactOptional(),
        source: z.string().nullable().exactOptional(),
        dataType: z.string().nullable().exactOptional(),
        environment: z.string().nullable().exactOptional(),
        configId: z.string().nullable().exactOptional(),
        queueId: z.string().nullable().exactOptional(),
        authorUserId: z.string().nullable().exactOptional(),
        value: z.string().nullable().exactOptional(),
        valueMin: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable(),
          )
          .exactOptional(),
        valueMax: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable(),
          )
          .exactOptional(),
        traceId: z.string().nullable().exactOptional(),
        sessionId: z.string().nullable().exactOptional(),
        observationId: z.string().nullable().exactOptional(),
        experimentId: z.string().nullable().exactOptional(),
        fromTimestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        toTimestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/skills',
    sValidator(
      'query',
      z.object({
        name: z.string().nullable().exactOptional(),
        search: z.string().nullable().exactOptional(),
        tag: z.string().nullable().exactOptional(),
        page: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        fromUpdatedAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        toUpdatedAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/public/skills', sValidator('json', CreateSkillVersionRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/public/skills/:skillName',
    sValidator('param', z.object({ skillName: z.string() })),
    sValidator(
      'query',
      z.object({
        version: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        label: z.string().nullable().exactOptional(),
        includeContent: z
          .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable())
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/skills/:skillName',
    sValidator('param', z.object({ skillName: z.string() })),
    sValidator('json', UpdateSkillRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/skills/files/content',
    sValidator('query', z.object({ sha256Hashes: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/skills/:skillName/versions/:skillVersion',
    sValidator(
      'param',
      z.object({
        skillName: z.string(),
        skillVersion: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/skills/:skillName/versions/:skillVersion',
    sValidator(
      'param',
      z.object({
        skillName: z.string(),
        skillVersion: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', UpdateSkillLabelsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/traces/:traceId',
    sValidator('param', z.object({ traceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/traces',
    sValidator(
      'json',
      z.object({
        traceIds: z.array(z.string()).meta({ description: 'List of trace IDs to delete' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/organizations/billable-units',
    sValidator(
      'query',
      z.object({
        fromTimestamp: z.iso.datetime({ offset: true }),
        toTimestamp: z.iso.datetime({ offset: true }),
        granularity: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            UnstableBillableUnitsGranularitySchema.nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/dashboard-widgets',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/unstable/dashboard-widgets',
    sValidator('json', UnstableCreateDashboardWidgetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/dashboard-widgets/:widgetId',
    sValidator('param', z.object({ widgetId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/unstable/dashboard-widgets/:widgetId',
    sValidator('param', z.object({ widgetId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/unstable/dashboard-widgets/:widgetId',
    sValidator('param', z.object({ widgetId: z.string() })),
    sValidator('json', UnstableUpdateDashboardWidgetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/dashboards',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/unstable/dashboards',
    sValidator('json', UnstableCreateDashboardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/dashboards/:dashboardId',
    sValidator('param', z.object({ dashboardId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/unstable/dashboards/:dashboardId',
    sValidator('param', z.object({ dashboardId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/unstable/dashboards/:dashboardId',
    sValidator('param', z.object({ dashboardId: z.string() })),
    sValidator('json', UnstableUpdateDashboardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/unstable/dashboards/:dashboardId/placements',
    sValidator('param', z.object({ dashboardId: z.string() })),
    sValidator('json', UnstableCreateDashboardPlacementRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/unstable/dashboards/:dashboardId/placements/:placementId',
    sValidator('param', z.object({ dashboardId: z.string(), placementId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/unstable/dashboards/:dashboardId/placements/:placementId',
    sValidator('param', z.object({ dashboardId: z.string(), placementId: z.string() })),
    sValidator('json', UnstableUpdateDashboardPlacementRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/topic-facets',
    sValidator(
      'query',
      z.object({
        filter: z.string().nullable().exactOptional(),
        page: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/topic-facets/:facetId',
    sValidator('param', z.object({ facetId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/topics',
    sValidator(
      'query',
      z.object({
        fromTimestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        toTimestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        filter: z.string().nullable().exactOptional(),
        orderBy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            UnstableTopicsOrderBySchema.nullable(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/topics/:topicStableId',
    sValidator('param', z.object({ topicStableId: z.string() })),
    sValidator(
      'query',
      z.object({
        fromTimestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        toTimestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/topic-rules',
    sValidator(
      'query',
      z.object({
        filter: z.string().nullable().exactOptional(),
        page: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/topic-rules/:ruleId',
    sValidator('param', z.object({ ruleId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/topic-summaries',
    sValidator(
      'query',
      z.object({
        fromTimestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        toTimestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        filter: z.string().nullable().exactOptional(),
        truncateSummaries: z
          .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable())
          .exactOptional(),
        orderBy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            UnstableTopicResultsOrderBySchema.nullable(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        cursor: z.string().nullable().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/topic-assignments',
    sValidator(
      'query',
      z.object({
        fromTimestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        toTimestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        filter: z.string().nullable().exactOptional(),
        orderBy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            UnstableTopicResultsOrderBySchema.nullable(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        cursor: z.string().nullable().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
