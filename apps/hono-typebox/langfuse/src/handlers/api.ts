import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/annotation-queues',
    tbValidator('json', CreateAnnotationQueueRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/annotation-queues/:queueId',
    tbValidator('param', Type.Object({ queueId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/annotation-queues/:queueId/items',
    tbValidator('param', Type.Object({ queueId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(Type.Union([AnnotationQueueStatusSchema, Type.Null()])),
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/annotation-queues/:queueId/items',
    tbValidator('param', Type.Object({ queueId: Type.String() })),
    tbValidator('json', CreateAnnotationQueueItemRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/annotation-queues/:queueId/items/:itemId',
    tbValidator('param', Type.Object({ queueId: Type.String(), itemId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/annotation-queues/:queueId/items/:itemId',
    tbValidator('param', Type.Object({ queueId: Type.String(), itemId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/annotation-queues/:queueId/items/:itemId',
    tbValidator('param', Type.Object({ queueId: Type.String(), itemId: Type.String() })),
    tbValidator('json', UpdateAnnotationQueueItemRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/annotation-queues/:queueId/assignments',
    tbValidator('param', Type.Object({ queueId: Type.String() })),
    tbValidator('json', AnnotationQueueAssignmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/annotation-queues/:queueId/assignments',
    tbValidator('param', Type.Object({ queueId: Type.String() })),
    tbValidator('json', AnnotationQueueAssignmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/public/integrations/blob-storage', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/public/integrations/blob-storage',
    tbValidator('json', CreateBlobStorageIntegrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/integrations/blob-storage/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/integrations/blob-storage/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/comments',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        objectType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        objectId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        authorUserId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/public/comments', tbValidator('json', CreateCommentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/public/comments/:commentId',
    tbValidator('param', Type.Object({ commentId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/dataset-items',
    tbValidator(
      'query',
      Type.Object({
        datasetName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        sourceTraceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        sourceObservationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        version: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/public/dataset-items', tbValidator('json', CreateDatasetItemRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/public/dataset-items/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/dataset-items/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/datasets',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/public/v2/datasets', tbValidator('json', CreateDatasetRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/public/v2/datasets/:datasetName',
    tbValidator('param', Type.Object({ datasetName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/evaluation-rules',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/v2/evaluation-rules',
    tbValidator('json', CreateEvaluationRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/evaluation-rules/:evaluationRuleId',
    tbValidator('param', Type.Object({ evaluationRuleId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/v2/evaluation-rules/:evaluationRuleId',
    tbValidator('param', Type.Object({ evaluationRuleId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/v2/evaluation-rules/:evaluationRuleId',
    tbValidator('param', Type.Object({ evaluationRuleId: Type.String() })),
    tbValidator('json', UpdateEvaluationRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/evaluators',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/public/v2/evaluators', tbValidator('json', CreateEvaluatorRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/public/v2/evaluators/:evaluatorId',
    tbValidator('param', Type.Object({ evaluatorId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/v2/evaluators/:evaluatorId',
    tbValidator('param', Type.Object({ evaluatorId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/v2/evaluators/:evaluatorId',
    tbValidator('param', Type.Object({ evaluatorId: Type.String() })),
    tbValidator('json', UpdateEvaluatorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/evaluators/:evaluatorId/versions',
    tbValidator('param', Type.Object({ evaluatorId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/experiments',
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        scoreLimit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        fromStartTime: Type.String({ format: 'date-time' }),
        toStartTime: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        datasetId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        filter: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/experiment-items',
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        scoreLimit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        fromStartTime: Type.String({ format: 'date-time' }),
        toStartTime: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        experimentId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        experimentName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        experimentItemId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        datasetId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        filter: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/public/feedback', tbValidator('json', SubmitFeedbackRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/public/health', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/public/llm-connections',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/public/llm-connections',
    tbValidator('json', UpsertLlmConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/llm-connections/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/organizations/llm-connections',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/public/organizations/llm-connections',
    tbValidator('json', UpsertLlmConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/organizations/llm-connections/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/media/:mediaId',
    tbValidator('param', Type.Object({ mediaId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/media/:mediaId',
    tbValidator('param', Type.Object({ mediaId: Type.String() })),
    tbValidator('json', PatchMediaBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/public/media', tbValidator('json', GetMediaUploadUrlRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/public/v2/metrics',
    tbValidator('query', Type.Object({ query: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/models',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/public/models', tbValidator('json', CreateModelRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/public/models/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/public/models/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', CreateModelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/models/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/observations',
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        expandMetadata: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        parseIoAsJson: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        userId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        sessionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        traceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        level: Type.Optional(Type.Union([ObservationLevelSchema, Type.Null()])),
        parentObservationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        isRootObservation: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
        environment: Type.Optional(Type.Array(Type.Union([Type.String(), Type.Null()]))),
        fromStartTime: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        toStartTime: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        version: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        filter: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/otel/v1/traces',
    tbValidator(
      'json',
      Type.Object({
        resourceSpans: Type.Array(OtelResourceSpanSchema, {
          description:
            'Array of resource spans containing trace data as defined in the OTLP specification',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/organizations/models',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        scope: Type.Optional(Type.Union([OrganizationModelScopeFilterSchema, Type.Null()])),
        search: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/public/organizations/models',
    tbValidator('json', UpsertOrganizationModelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/organizations/models/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/organizations/models/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/public/organizations/memberships', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/public/organizations/memberships',
    tbValidator('json', MembershipRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/organizations/memberships',
    tbValidator('json', DeleteMembershipRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/projects/:projectId/memberships',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/public/projects/:projectId/memberships',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', MembershipRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/projects/:projectId/memberships',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', DeleteMembershipRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/public/organizations/projects', (c) => { throw new Error('Not implemented') })
  .get('/api/public/organizations/apiKeys', (c) => { throw new Error('Not implemented') })
  .get('/api/public/projects', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/public/projects',
    tbValidator(
      'json',
      Type.Object({
        name: Type.String(),
        metadata: Type.Optional(
          Type.Union([Type.Any({ description: 'Optional metadata for the project' }), Type.Null()]),
        ),
        retention: Type.Integer({
          description:
            'Number of days to retain data. Must be 0 or at least 3 days. Requires data-retention entitlement for non-zero values. Optional.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/public/projects/:projectId',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String(),
        metadata: Type.Optional(
          Type.Union([Type.Any({ description: 'Optional metadata for the project' }), Type.Null()]),
        ),
        retention: Type.Optional(
          Type.Union([
            Type.Integer({
              description:
                'Number of days to retain data.\nMust be 0 or at least 3 days.\nRequires data-retention entitlement for non-zero values.\nOptional. Will retain existing retention setting if omitted.',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/projects/:projectId',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/projects/:projectId/apiKeys',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/projects/:projectId/apiKeys',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Optional name for the API key. Cannot be provided together with note, even if either value is an empty string.',
            }),
            Type.Null(),
          ]),
        ),
        note: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Deprecated alias for name. Cannot be provided together with name, even if either value is an empty string.',
              deprecated: true,
            }),
            Type.Null(),
          ]),
        ),
        expiresAt: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description:
                'Optional expiration timestamp in ISO 8601 format. Must be in the future. Omit or set to null for a key that does not expire.',
            }),
            Type.Null(),
          ]),
        ),
        publicKey: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "Optional predefined public key. Must start with 'pk-lf-'. If provided, secretKey must also be provided.",
            }),
            Type.Null(),
          ]),
        ),
        secretKey: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "Optional predefined secret key. Must start with 'sk-lf-'. If provided, publicKey must also be provided.",
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/projects/:projectId/apiKeys/:apiKeyId',
    tbValidator('param', Type.Object({ projectId: Type.String(), apiKeyId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/v2/prompts/:name/versions/:version',
    tbValidator(
      'param',
      Type.Object({
        name: Type.String(),
        version: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        newLabels: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), {
              description:
                'New labels for the prompt version. Labels are unique across versions. The "latest" label is reserved and managed by Langfuse.',
            }),
            Type.Null(),
          ]),
        ),
        removeLabels: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), {
              description:
                'Labels to remove from the prompt version. The "latest" label is reserved and managed by Langfuse.',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/prompts/:promptName',
    tbValidator('param', Type.Object({ promptName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        version: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        label: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        resolve: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/v2/prompts/:promptName',
    tbValidator('param', Type.Object({ promptName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        label: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        version: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v3/prompts',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        label: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        tag: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        version: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        fromUpdatedAt: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        toUpdatedAt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        filter: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/prompts',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        label: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        tag: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        fromUpdatedAt: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        toUpdatedAt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        filter: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/public/v2/prompts', tbValidator('json', CreatePromptRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/public/scim/ServiceProviderConfig', (c) => { throw new Error('Not implemented') })
  .get('/api/public/scim/ResourceTypes', (c) => { throw new Error('Not implemented') })
  .get('/api/public/scim/Schemas', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/public/scim/Users',
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        startIndex: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        count: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/scim/Users',
    tbValidator(
      'json',
      Type.Object({
        userName: Type.String({ description: "User's email address (required)" }),
        name: ScimNameSchema,
        emails: Type.Optional(
          Type.Union([
            Type.Array(ScimEmailSchema, { description: "User's email addresses" }),
            Type.Null(),
          ]),
        ),
        active: Type.Optional(
          Type.Union([Type.Boolean({ description: 'Whether the user is active' }), Type.Null()]),
        ),
        password: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Ignored. Accepted only for compatibility with identity providers that always send a password on user creation (Okta sends a placeholder value even when password sync is disabled). No credential is created for the user; provisioned users authenticate via SSO or set a password themselves through the password reset flow.',
              deprecated: true,
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/scim/Users/:userId',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/scim/Users/:userId',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/score-configs',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/public/score-configs', tbValidator('json', CreateScoreConfigRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/public/score-configs/:configId',
    tbValidator('param', Type.Object({ configId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/score-configs/:configId',
    tbValidator('param', Type.Object({ configId: Type.String() })),
    tbValidator('json', UpdateScoreConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/public/scores', tbValidator('json', CreateScoresRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/public/scores/:scoreId',
    tbValidator('param', Type.Object({ scoreId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v3/scores',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        fields: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        source: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        dataType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        environment: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        configId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        queueId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        authorUserId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        valueMin: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        valueMax: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        traceId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        sessionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        observationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        experimentId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        fromTimestamp: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        toTimestamp: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/skills',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        search: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        tag: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        fromUpdatedAt: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        toUpdatedAt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/public/skills', tbValidator('json', CreateSkillVersionRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/public/skills/:skillName',
    tbValidator('param', Type.Object({ skillName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        version: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        label: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        includeContent: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/skills/:skillName',
    tbValidator('param', Type.Object({ skillName: Type.String() })),
    tbValidator('json', UpdateSkillRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/skills/files/content',
    tbValidator('query', Type.Object({ sha256Hashes: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/skills/:skillName/versions/:skillVersion',
    tbValidator(
      'param',
      Type.Object({
        skillName: Type.String(),
        skillVersion: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/skills/:skillName/versions/:skillVersion',
    tbValidator(
      'param',
      Type.Object({
        skillName: Type.String(),
        skillVersion: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', UpdateSkillLabelsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/traces/:traceId',
    tbValidator('param', Type.Object({ traceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/traces',
    tbValidator(
      'json',
      Type.Object({
        traceIds: Type.Array(Type.String(), { description: 'List of trace IDs to delete' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/organizations/billable-units',
    tbValidator(
      'query',
      Type.Object({
        fromTimestamp: Type.String({ format: 'date-time' }),
        toTimestamp: Type.String({ format: 'date-time' }),
        granularity: Type.Optional(
          Type.Union([UnstableBillableUnitsGranularitySchema, Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/dashboard-widgets',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/unstable/dashboard-widgets',
    tbValidator('json', UnstableCreateDashboardWidgetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/dashboard-widgets/:widgetId',
    tbValidator('param', Type.Object({ widgetId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/unstable/dashboard-widgets/:widgetId',
    tbValidator('param', Type.Object({ widgetId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/unstable/dashboard-widgets/:widgetId',
    tbValidator('param', Type.Object({ widgetId: Type.String() })),
    tbValidator('json', UnstableUpdateDashboardWidgetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/dashboards',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/unstable/dashboards',
    tbValidator('json', UnstableCreateDashboardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/dashboards/:dashboardId',
    tbValidator('param', Type.Object({ dashboardId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/unstable/dashboards/:dashboardId',
    tbValidator('param', Type.Object({ dashboardId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/unstable/dashboards/:dashboardId',
    tbValidator('param', Type.Object({ dashboardId: Type.String() })),
    tbValidator('json', UnstableUpdateDashboardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/unstable/dashboards/:dashboardId/placements',
    tbValidator('param', Type.Object({ dashboardId: Type.String() })),
    tbValidator('json', UnstableCreateDashboardPlacementRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/unstable/dashboards/:dashboardId/placements/:placementId',
    tbValidator('param', Type.Object({ dashboardId: Type.String(), placementId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/unstable/dashboards/:dashboardId/placements/:placementId',
    tbValidator('param', Type.Object({ dashboardId: Type.String(), placementId: Type.String() })),
    tbValidator('json', UnstableUpdateDashboardPlacementRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/topic-facets',
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/topic-facets/:facetId',
    tbValidator('param', Type.Object({ facetId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/topics',
    tbValidator(
      'query',
      Type.Object({
        fromTimestamp: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        toTimestamp: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        filter: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        orderBy: Type.Optional(Type.Union([UnstableTopicsOrderBySchema, Type.Null()])),
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/topics/:topicStableId',
    tbValidator('param', Type.Object({ topicStableId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fromTimestamp: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        toTimestamp: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/topic-rules',
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        page: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/topic-rules/:ruleId',
    tbValidator('param', Type.Object({ ruleId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/topic-summaries',
    tbValidator(
      'query',
      Type.Object({
        fromTimestamp: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        toTimestamp: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        filter: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        truncateSummaries: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
        orderBy: Type.Optional(Type.Union([UnstableTopicResultsOrderBySchema, Type.Null()])),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/topic-assignments',
    tbValidator(
      'query',
      Type.Object({
        fromTimestamp: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        toTimestamp: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        filter: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        orderBy: Type.Optional(Type.Union([UnstableTopicResultsOrderBySchema, Type.Null()])),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
