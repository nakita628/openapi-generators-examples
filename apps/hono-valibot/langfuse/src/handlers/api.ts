import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          page: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          limit: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        }),
      ),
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
    sValidator('param', v.object({ queueId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/annotation-queues/:queueId/items',
    sValidator('param', v.object({ queueId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          status: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(AnnotationQueueStatusSchema),
          ),
          page: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          limit: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/annotation-queues/:queueId/items',
    sValidator('param', v.object({ queueId: v.string() })),
    sValidator('json', CreateAnnotationQueueItemRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/annotation-queues/:queueId/items/:itemId',
    sValidator('param', v.object({ queueId: v.string(), itemId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/annotation-queues/:queueId/items/:itemId',
    sValidator('param', v.object({ queueId: v.string(), itemId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/annotation-queues/:queueId/items/:itemId',
    sValidator('param', v.object({ queueId: v.string(), itemId: v.string() })),
    sValidator('json', UpdateAnnotationQueueItemRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/annotation-queues/:queueId/assignments',
    sValidator('param', v.object({ queueId: v.string() })),
    sValidator('json', AnnotationQueueAssignmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/annotation-queues/:queueId/assignments',
    sValidator('param', v.object({ queueId: v.string() })),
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
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/integrations/blob-storage/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/comments',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          limit: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          objectType: v.nullable(v.string()),
          objectId: v.nullable(v.string()),
          authorUserId: v.nullable(v.string()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/public/comments', sValidator('json', CreateCommentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/public/comments/:commentId',
    sValidator('param', v.object({ commentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/dataset-items',
    sValidator(
      'query',
      v.partial(
        v.object({
          datasetName: v.nullable(v.string()),
          sourceTraceId: v.nullable(v.string()),
          sourceObservationId: v.nullable(v.string()),
          version: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          page: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          limit: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/public/dataset-items', sValidator('json', CreateDatasetItemRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/public/dataset-items/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/dataset-items/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/datasets',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          limit: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/public/v2/datasets', sValidator('json', CreateDatasetRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/public/v2/datasets/:datasetName',
    sValidator('param', v.object({ datasetName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/evaluation-rules',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          cursor: v.nullable(v.string()),
        }),
      ),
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
    sValidator('param', v.object({ evaluationRuleId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/v2/evaluation-rules/:evaluationRuleId',
    sValidator('param', v.object({ evaluationRuleId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/v2/evaluation-rules/:evaluationRuleId',
    sValidator('param', v.object({ evaluationRuleId: v.string() })),
    sValidator('json', UpdateEvaluationRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/evaluators',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          cursor: v.nullable(v.string()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/public/v2/evaluators', sValidator('json', CreateEvaluatorRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/public/v2/evaluators/:evaluatorId',
    sValidator('param', v.object({ evaluatorId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/v2/evaluators/:evaluatorId',
    sValidator('param', v.object({ evaluatorId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/v2/evaluators/:evaluatorId',
    sValidator('param', v.object({ evaluatorId: v.string() })),
    sValidator('json', UpdateEvaluatorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/evaluators/:evaluatorId/versions',
    sValidator('param', v.object({ evaluatorId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          cursor: v.nullable(v.string()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/experiments',
    sValidator(
      'query',
      v.object({
        fields: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        scoreLimit: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        fromStartTime: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        toStartTime: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        id: v.optional(v.nullable(v.string())),
        name: v.optional(v.nullable(v.string())),
        datasetId: v.optional(v.nullable(v.string())),
        filter: v.optional(v.nullable(v.string())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/experiment-items',
    sValidator(
      'query',
      v.object({
        fields: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        scoreLimit: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        fromStartTime: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        toStartTime: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        experimentId: v.optional(v.nullable(v.string())),
        experimentName: v.optional(v.nullable(v.string())),
        experimentItemId: v.optional(v.nullable(v.string())),
        datasetId: v.optional(v.nullable(v.string())),
        filter: v.optional(v.nullable(v.string())),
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
      v.partial(
        v.object({
          page: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          limit: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        }),
      ),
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
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/organizations/llm-connections',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          limit: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        }),
      ),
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
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/media/:mediaId',
    sValidator('param', v.object({ mediaId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/media/:mediaId',
    sValidator('param', v.object({ mediaId: v.string() })),
    sValidator('json', PatchMediaBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/public/media', sValidator('json', GetMediaUploadUrlRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/public/v2/metrics', sValidator('query', v.object({ query: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/public/models',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          limit: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/public/models', sValidator('json', CreateModelRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/public/models/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/public/models/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', CreateModelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/public/models/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/public/v2/observations',
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.nullable(v.string()),
          expandMetadata: v.nullable(v.string()),
          limit: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          cursor: v.nullable(v.string()),
          parseIoAsJson: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          name: v.nullable(v.string()),
          userId: v.nullable(v.string()),
          sessionId: v.nullable(v.string()),
          type: v.nullable(v.string()),
          traceId: v.nullable(v.string()),
          level: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(ObservationLevelSchema),
          ),
          parentObservationId: v.nullable(v.string()),
          isRootObservation: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          environment: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.nullable(v.string())),
          ),
          fromStartTime: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          toStartTime: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          version: v.nullable(v.string()),
          filter: v.nullable(v.string()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/otel/v1/traces',
    sValidator(
      'json',
      v.object({
        resourceSpans: v.pipe(
          v.array(OtelResourceSpanSchema),
          v.description(
            'Array of resource spans containing trace data as defined in the OTLP specification',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/organizations/models',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          limit: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          scope: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(OrganizationModelScopeFilterSchema),
          ),
          search: v.nullable(v.string()),
        }),
      ),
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
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/organizations/models/:id',
    sValidator('param', v.object({ id: v.string() })),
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
    sValidator('param', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/public/projects/:projectId/memberships',
    sValidator('param', v.object({ projectId: v.string() })),
    sValidator('json', MembershipRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/projects/:projectId/memberships',
    sValidator('param', v.object({ projectId: v.string() })),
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
      v.object({
        name: v.string(),
        metadata: v.optional(
          v.pipe(v.nullable(v.any()), v.description('Optional metadata for the project')),
        ),
        retention: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Number of days to retain data. Must be 0 or at least 3 days. Requires data-retention entitlement for non-zero values. Optional.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/public/projects/:projectId',
    sValidator('param', v.object({ projectId: v.string() })),
    sValidator(
      'json',
      v.object({
        name: v.string(),
        metadata: v.optional(
          v.pipe(v.nullable(v.any()), v.description('Optional metadata for the project')),
        ),
        retention: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Number of days to retain data.\nMust be 0 or at least 3 days.\nRequires data-retention entitlement for non-zero values.\nOptional. Will retain existing retention setting if omitted.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/projects/:projectId',
    sValidator('param', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/projects/:projectId/apiKeys',
    sValidator('param', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/projects/:projectId/apiKeys',
    sValidator('param', v.object({ projectId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional name for the API key. Cannot be provided together with note, even if either value is an empty string.',
            ),
          ),
          note: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Deprecated alias for name. Cannot be provided together with name, even if either value is an empty string.',
            ),
            v.metadata({ deprecated: true }),
          ),
          expiresAt: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'Optional expiration timestamp in ISO 8601 format. Must be in the future. Omit or set to null for a key that does not expire.',
            ),
          ),
          publicKey: v.pipe(
            v.nullable(v.string()),
            v.description(
              "Optional predefined public key. Must start with 'pk-lf-'. If provided, secretKey must also be provided.",
            ),
          ),
          secretKey: v.pipe(
            v.nullable(v.string()),
            v.description(
              "Optional predefined secret key. Must start with 'sk-lf-'. If provided, publicKey must also be provided.",
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/projects/:projectId/apiKeys/:apiKeyId',
    sValidator('param', v.object({ projectId: v.string(), apiKeyId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/v2/prompts/:name/versions/:version',
    sValidator(
      'param',
      v.object({
        name: v.string(),
        version: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          newLabels: v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'New labels for the prompt version. Labels are unique across versions. The "latest" label is reserved and managed by Langfuse.',
            ),
          ),
          removeLabels: v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Labels to remove from the prompt version. The "latest" label is reserved and managed by Langfuse.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/prompts/:promptName',
    sValidator('param', v.object({ promptName: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          version: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          label: v.nullable(v.string()),
          resolve: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/v2/prompts/:promptName',
    sValidator('param', v.object({ promptName: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          label: v.nullable(v.string()),
          version: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v3/prompts',
    sValidator(
      'query',
      v.partial(
        v.object({
          name: v.nullable(v.string()),
          label: v.nullable(v.string()),
          tag: v.nullable(v.string()),
          version: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          cursor: v.nullable(v.string()),
          limit: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          fromUpdatedAt: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          toUpdatedAt: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          filter: v.nullable(v.string()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/prompts',
    sValidator(
      'query',
      v.partial(
        v.object({
          name: v.nullable(v.string()),
          label: v.nullable(v.string()),
          tag: v.nullable(v.string()),
          page: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          limit: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          fromUpdatedAt: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          toUpdatedAt: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          filter: v.nullable(v.string()),
        }),
      ),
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
      v.partial(
        v.object({
          filter: v.nullable(v.string()),
          startIndex: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          count: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/scim/Users',
    sValidator(
      'json',
      v.object({
        userName: v.pipe(v.string(), v.description("User's email address (required)")),
        name: v.pipe(ScimNameSchema, v.description("User's name information")),
        emails: v.optional(
          v.pipe(v.nullable(v.array(ScimEmailSchema)), v.description("User's email addresses")),
        ),
        active: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Whether the user is active')),
        ),
        password: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Ignored. Accepted only for compatibility with identity providers that always send a password on user creation (Okta sends a placeholder value even when password sync is disabled). No credential is created for the user; provisioned users authenticate via SSO or set a password themselves through the password reset flow.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/scim/Users/:userId',
    sValidator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/scim/Users/:userId',
    sValidator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/score-configs',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          limit: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/public/score-configs', sValidator('json', CreateScoreConfigRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/public/score-configs/:configId',
    sValidator('param', v.object({ configId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/score-configs/:configId',
    sValidator('param', v.object({ configId: v.string() })),
    sValidator('json', UpdateScoreConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/public/scores', sValidator('json', CreateScoresRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/public/scores/:scoreId',
    sValidator('param', v.object({ scoreId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v3/scores',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          cursor: v.nullable(v.string()),
          fields: v.nullable(v.string()),
          id: v.nullable(v.string()),
          name: v.nullable(v.string()),
          source: v.nullable(v.string()),
          dataType: v.nullable(v.string()),
          environment: v.nullable(v.string()),
          configId: v.nullable(v.string()),
          queueId: v.nullable(v.string()),
          authorUserId: v.nullable(v.string()),
          value: v.nullable(v.string()),
          valueMin: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
            ),
          ),
          valueMax: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
            ),
          ),
          traceId: v.nullable(v.string()),
          sessionId: v.nullable(v.string()),
          observationId: v.nullable(v.string()),
          experimentId: v.nullable(v.string()),
          fromTimestamp: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          toTimestamp: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/skills',
    sValidator(
      'query',
      v.partial(
        v.object({
          name: v.nullable(v.string()),
          search: v.nullable(v.string()),
          tag: v.nullable(v.string()),
          page: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          limit: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          fromUpdatedAt: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          toUpdatedAt: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/public/skills', sValidator('json', CreateSkillVersionRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/public/skills/:skillName',
    sValidator('param', v.object({ skillName: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          version: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          label: v.nullable(v.string()),
          includeContent: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/skills/:skillName',
    sValidator('param', v.object({ skillName: v.string() })),
    sValidator('json', UpdateSkillRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/skills/files/content',
    sValidator('query', v.object({ sha256Hashes: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/skills/:skillName/versions/:skillVersion',
    sValidator(
      'param',
      v.object({
        skillName: v.string(),
        skillVersion: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/skills/:skillName/versions/:skillVersion',
    sValidator(
      'param',
      v.object({
        skillName: v.string(),
        skillVersion: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('json', UpdateSkillLabelsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/traces/:traceId',
    sValidator('param', v.object({ traceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/traces',
    sValidator(
      'json',
      v.object({
        traceIds: v.pipe(v.array(v.string()), v.description('List of trace IDs to delete')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/organizations/billable-units',
    sValidator(
      'query',
      v.object({
        fromTimestamp: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        toTimestamp: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        granularity: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(UnstableBillableUnitsGranularitySchema),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/dashboard-widgets',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          limit: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        }),
      ),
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
    sValidator('param', v.object({ widgetId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/unstable/dashboard-widgets/:widgetId',
    sValidator('param', v.object({ widgetId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/unstable/dashboard-widgets/:widgetId',
    sValidator('param', v.object({ widgetId: v.string() })),
    sValidator('json', UnstableUpdateDashboardWidgetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/dashboards',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          limit: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        }),
      ),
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
    sValidator('param', v.object({ dashboardId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/unstable/dashboards/:dashboardId',
    sValidator('param', v.object({ dashboardId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/unstable/dashboards/:dashboardId',
    sValidator('param', v.object({ dashboardId: v.string() })),
    sValidator('json', UnstableUpdateDashboardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/unstable/dashboards/:dashboardId/placements',
    sValidator('param', v.object({ dashboardId: v.string() })),
    sValidator('json', UnstableCreateDashboardPlacementRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/unstable/dashboards/:dashboardId/placements/:placementId',
    sValidator('param', v.object({ dashboardId: v.string(), placementId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/unstable/dashboards/:dashboardId/placements/:placementId',
    sValidator('param', v.object({ dashboardId: v.string(), placementId: v.string() })),
    sValidator('json', UnstableUpdateDashboardPlacementRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/topic-facets',
    sValidator(
      'query',
      v.partial(
        v.object({
          filter: v.nullable(v.string()),
          page: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          limit: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/topic-facets/:facetId',
    sValidator('param', v.object({ facetId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/topics',
    sValidator(
      'query',
      v.partial(
        v.object({
          fromTimestamp: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          toTimestamp: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          filter: v.nullable(v.string()),
          orderBy: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(UnstableTopicsOrderBySchema),
          ),
          page: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          limit: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/topics/:topicStableId',
    sValidator('param', v.object({ topicStableId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fromTimestamp: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          toTimestamp: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/topic-rules',
    sValidator(
      'query',
      v.partial(
        v.object({
          filter: v.nullable(v.string()),
          page: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          limit: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/topic-rules/:ruleId',
    sValidator('param', v.object({ ruleId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/topic-summaries',
    sValidator(
      'query',
      v.partial(
        v.object({
          fromTimestamp: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          toTimestamp: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          filter: v.nullable(v.string()),
          truncateSummaries: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          orderBy: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(UnstableTopicResultsOrderBySchema),
          ),
          limit: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          cursor: v.nullable(v.string()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/topic-assignments',
    sValidator(
      'query',
      v.partial(
        v.object({
          fromTimestamp: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          toTimestamp: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          filter: v.nullable(v.string()),
          orderBy: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(UnstableTopicResultsOrderBySchema),
          ),
          limit: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          cursor: v.nullable(v.string()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
