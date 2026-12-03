import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'page?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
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
    sValidator('param', type({ queueId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/annotation-queues/:queueId/items',
    sValidator('param', type({ queueId: 'string' })),
    sValidator(
      'query',
      type({
        'status?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(AnnotationQueueStatusSchema).or('null'),
        ),
        'page?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/annotation-queues/:queueId/items',
    sValidator('param', type({ queueId: 'string' })),
    sValidator('json', CreateAnnotationQueueItemRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/annotation-queues/:queueId/items/:itemId',
    sValidator('param', type({ queueId: 'string', itemId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/annotation-queues/:queueId/items/:itemId',
    sValidator('param', type({ queueId: 'string', itemId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/annotation-queues/:queueId/items/:itemId',
    sValidator('param', type({ queueId: 'string', itemId: 'string' })),
    sValidator('json', UpdateAnnotationQueueItemRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/annotation-queues/:queueId/assignments',
    sValidator('param', type({ queueId: 'string' })),
    sValidator('json', AnnotationQueueAssignmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/annotation-queues/:queueId/assignments',
    sValidator('param', type({ queueId: 'string' })),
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
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/integrations/blob-storage/:id',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/comments',
    sValidator(
      'query',
      type({
        'page?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'objectType?': 'string | null',
        'objectId?': 'string | null',
        'authorUserId?': 'string | null',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/public/comments', sValidator('json', CreateCommentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/public/comments/:commentId',
    sValidator('param', type({ commentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/dataset-items',
    sValidator(
      'query',
      type({
        'datasetName?': 'string | null',
        'sourceTraceId?': 'string | null',
        'sourceObservationId?': 'string | null',
        'version?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'page?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/public/dataset-items', sValidator('json', CreateDatasetItemRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/public/dataset-items/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/api/public/dataset-items/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/public/v2/datasets',
    sValidator(
      'query',
      type({
        'page?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/public/v2/datasets', sValidator('json', CreateDatasetRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/public/v2/datasets/:datasetName',
    sValidator('param', type({ datasetName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/evaluation-rules',
    sValidator(
      'query',
      type({
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'cursor?': 'string | null',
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
    sValidator('param', type({ evaluationRuleId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/v2/evaluation-rules/:evaluationRuleId',
    sValidator('param', type({ evaluationRuleId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/v2/evaluation-rules/:evaluationRuleId',
    sValidator('param', type({ evaluationRuleId: 'string' })),
    sValidator('json', UpdateEvaluationRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/evaluators',
    sValidator(
      'query',
      type({
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'cursor?': 'string | null',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/public/v2/evaluators', sValidator('json', CreateEvaluatorRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/public/v2/evaluators/:evaluatorId',
    sValidator('param', type({ evaluatorId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/v2/evaluators/:evaluatorId',
    sValidator('param', type({ evaluatorId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/v2/evaluators/:evaluatorId',
    sValidator('param', type({ evaluatorId: 'string' })),
    sValidator('json', UpdateEvaluatorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/evaluators/:evaluatorId/versions',
    sValidator('param', type({ evaluatorId: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'cursor?': 'string | null',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/experiments',
    sValidator(
      'query',
      type({
        'fields?': 'string | null',
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'scoreLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'cursor?': 'string | null',
        fromStartTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'toStartTime?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'id?': 'string | null',
        'name?': 'string | null',
        'datasetId?': 'string | null',
        'filter?': 'string | null',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/experiment-items',
    sValidator(
      'query',
      type({
        'fields?': 'string | null',
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'scoreLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'cursor?': 'string | null',
        fromStartTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'toStartTime?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'experimentId?': 'string | null',
        'experimentName?': 'string | null',
        'experimentItemId?': 'string | null',
        'datasetId?': 'string | null',
        'filter?': 'string | null',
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
      type({
        'page?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/public/llm-connections',
    sValidator('json', UpsertLlmConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/public/llm-connections/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/public/organizations/llm-connections',
    sValidator(
      'query',
      type({
        'page?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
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
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/public/media/:mediaId', sValidator('param', type({ mediaId: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/public/media/:mediaId',
    sValidator('param', type({ mediaId: 'string' })),
    sValidator('json', PatchMediaBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/public/media', sValidator('json', GetMediaUploadUrlRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/public/v2/metrics', sValidator('query', type({ query: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/public/models',
    sValidator(
      'query',
      type({
        'page?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/public/models', sValidator('json', CreateModelRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/public/models/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/public/models/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', CreateModelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/public/models/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/public/v2/observations',
    sValidator(
      'query',
      type({
        'fields?': 'string | null',
        'expandMetadata?': 'string | null',
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'cursor?': 'string | null',
        'parseIoAsJson?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).or('null'),
        ),
        'name?': 'string | null',
        'userId?': 'string | null',
        'sessionId?': 'string | null',
        'type?': 'string | null',
        'traceId?': 'string | null',
        'level?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(ObservationLevelSchema).or('null'),
        ),
        'parentObservationId?': 'string | null',
        'isRootObservation?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).or('null'),
        ),
        'environment?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string | null').array(),
        ),
        'fromStartTime?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'toStartTime?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'version?': 'string | null',
        'filter?': 'string | null',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/otel/v1/traces',
    sValidator(
      'json',
      type({
        resourceSpans: type(OtelResourceSpanSchema)
          .array()
          .describe(
            'Array of resource spans containing trace data as defined in the OTLP specification',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/organizations/models',
    sValidator(
      'query',
      type({
        'page?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'scope?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(OrganizationModelScopeFilterSchema).or('null'),
        ),
        'search?': 'string | null',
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
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/organizations/models/:id',
    sValidator('param', type({ id: 'string' })),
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
    sValidator('param', type({ projectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/public/projects/:projectId/memberships',
    sValidator('param', type({ projectId: 'string' })),
    sValidator('json', MembershipRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/projects/:projectId/memberships',
    sValidator('param', type({ projectId: 'string' })),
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
      type({
        name: 'string',
        'metadata?': type('unknown | null').describe('Optional metadata for the project'),
        retention: type('number.integer').describe(
          'Number of days to retain data. Must be 0 or at least 3 days. Requires data-retention entitlement for non-zero values. Optional.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/public/projects/:projectId',
    sValidator('param', type({ projectId: 'string' })),
    sValidator(
      'json',
      type({
        name: 'string',
        'metadata?': type('unknown | null').describe('Optional metadata for the project'),
        'retention?': type('number.integer | null').describe(
          'Number of days to retain data.\nMust be 0 or at least 3 days.\nRequires data-retention entitlement for non-zero values.\nOptional. Will retain existing retention setting if omitted.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/projects/:projectId',
    sValidator('param', type({ projectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/projects/:projectId/apiKeys',
    sValidator('param', type({ projectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/projects/:projectId/apiKeys',
    sValidator('param', type({ projectId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string | null').describe(
          'Optional name for the API key. Cannot be provided together with note, even if either value is an empty string.',
        ),
        'note?': type('string | null').describe(
          'Deprecated alias for name. Cannot be provided together with name, even if either value is an empty string.',
        ),
        'expiresAt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Optional expiration timestamp in ISO 8601 format. Must be in the future. Omit or set to null for a key that does not expire.',
          ),
        'publicKey?': type('string | null').describe(
          "Optional predefined public key. Must start with 'pk-lf-'. If provided, secretKey must also be provided.",
        ),
        'secretKey?': type('string | null').describe(
          "Optional predefined secret key. Must start with 'sk-lf-'. If provided, publicKey must also be provided.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/projects/:projectId/apiKeys/:apiKeyId',
    sValidator('param', type({ projectId: 'string', apiKeyId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/v2/prompts/:name/versions/:version',
    sValidator(
      'param',
      type({
        name: 'string',
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        'newLabels?': type('string[] | null').describe(
          'New labels for the prompt version. Labels are unique across versions. The "latest" label is reserved and managed by Langfuse.',
        ),
        'removeLabels?': type('string[] | null').describe(
          'Labels to remove from the prompt version. The "latest" label is reserved and managed by Langfuse.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/prompts/:promptName',
    sValidator('param', type({ promptName: 'string' })),
    sValidator(
      'query',
      type({
        'version?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'label?': 'string | null',
        'resolve?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).or('null'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/v2/prompts/:promptName',
    sValidator('param', type({ promptName: 'string' })),
    sValidator(
      'query',
      type({
        'label?': 'string | null',
        'version?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v3/prompts',
    sValidator(
      'query',
      type({
        'name?': 'string | null',
        'label?': 'string | null',
        'tag?': 'string | null',
        'version?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'cursor?': 'string | null',
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'fromUpdatedAt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'toUpdatedAt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'filter?': 'string | null',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/prompts',
    sValidator(
      'query',
      type({
        'name?': 'string | null',
        'label?': 'string | null',
        'tag?': 'string | null',
        'page?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'fromUpdatedAt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'toUpdatedAt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'filter?': 'string | null',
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
      type({
        'filter?': 'string | null',
        'startIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'count?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/scim/Users',
    sValidator(
      'json',
      type({
        userName: type('string').describe("User's email address (required)"),
        name: ScimNameSchema.describe("User's name information"),
        'emails?': type(type(ScimEmailSchema).array())
          .or('null')
          .describe("User's email addresses"),
        'active?': type('boolean | null').describe('Whether the user is active'),
        'password?': type('string | null').describe(
          'Ignored. Accepted only for compatibility with identity providers that always send a password on user creation (Okta sends a placeholder value even when password sync is disabled). No credential is created for the user; provisioned users authenticate via SSO or set a password themselves through the password reset flow.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/public/scim/Users/:userId', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/public/scim/Users/:userId',
    sValidator('param', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/score-configs',
    sValidator(
      'query',
      type({
        'page?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/public/score-configs', sValidator('json', CreateScoreConfigRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/public/score-configs/:configId',
    sValidator('param', type({ configId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/score-configs/:configId',
    sValidator('param', type({ configId: 'string' })),
    sValidator('json', UpdateScoreConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/public/scores', sValidator('json', CreateScoresRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/public/scores/:scoreId',
    sValidator('param', type({ scoreId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v3/scores',
    sValidator(
      'query',
      type({
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'cursor?': 'string | null',
        'fields?': 'string | null',
        'id?': 'string | null',
        'name?': 'string | null',
        'source?': 'string | null',
        'dataType?': 'string | null',
        'environment?': 'string | null',
        'configId?': 'string | null',
        'queueId?': 'string | null',
        'authorUserId?': 'string | null',
        'value?': 'string | null',
        'valueMin?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).or('null'),
        ),
        'valueMax?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).or('null'),
        ),
        'traceId?': 'string | null',
        'sessionId?': 'string | null',
        'observationId?': 'string | null',
        'experimentId?': 'string | null',
        'fromTimestamp?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'toTimestamp?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/skills',
    sValidator(
      'query',
      type({
        'name?': 'string | null',
        'search?': 'string | null',
        'tag?': 'string | null',
        'page?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'fromUpdatedAt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'toUpdatedAt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/public/skills', sValidator('json', CreateSkillVersionRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/public/skills/:skillName',
    sValidator('param', type({ skillName: 'string' })),
    sValidator(
      'query',
      type({
        'version?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'label?': 'string | null',
        'includeContent?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).or('null'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/skills/:skillName',
    sValidator('param', type({ skillName: 'string' })),
    sValidator('json', UpdateSkillRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/skills/files/content',
    sValidator('query', type({ sha256Hashes: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/skills/:skillName/versions/:skillVersion',
    sValidator(
      'param',
      type({
        skillName: 'string',
        skillVersion: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/skills/:skillName/versions/:skillVersion',
    sValidator(
      'param',
      type({
        skillName: 'string',
        skillVersion: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', UpdateSkillLabelsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/traces/:traceId',
    sValidator('param', type({ traceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/traces',
    sValidator(
      'json',
      type({ traceIds: type('string[]').describe('List of trace IDs to delete') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/organizations/billable-units',
    sValidator(
      'query',
      type({
        fromTimestamp: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        toTimestamp: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'granularity?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(UnstableBillableUnitsGranularitySchema).or('null'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/dashboard-widgets',
    sValidator(
      'query',
      type({
        'page?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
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
    sValidator('param', type({ widgetId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/unstable/dashboard-widgets/:widgetId',
    sValidator('param', type({ widgetId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/unstable/dashboard-widgets/:widgetId',
    sValidator('param', type({ widgetId: 'string' })),
    sValidator('json', UnstableUpdateDashboardWidgetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/dashboards',
    sValidator(
      'query',
      type({
        'page?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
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
    sValidator('param', type({ dashboardId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/unstable/dashboards/:dashboardId',
    sValidator('param', type({ dashboardId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/unstable/dashboards/:dashboardId',
    sValidator('param', type({ dashboardId: 'string' })),
    sValidator('json', UnstableUpdateDashboardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/unstable/dashboards/:dashboardId/placements',
    sValidator('param', type({ dashboardId: 'string' })),
    sValidator('json', UnstableCreateDashboardPlacementRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/unstable/dashboards/:dashboardId/placements/:placementId',
    sValidator('param', type({ dashboardId: 'string', placementId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/unstable/dashboards/:dashboardId/placements/:placementId',
    sValidator('param', type({ dashboardId: 'string', placementId: 'string' })),
    sValidator('json', UnstableUpdateDashboardPlacementRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/topic-facets',
    sValidator(
      'query',
      type({
        'filter?': 'string | null',
        'page?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/topic-facets/:facetId',
    sValidator('param', type({ facetId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/topics',
    sValidator(
      'query',
      type({
        'fromTimestamp?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'toTimestamp?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'filter?': 'string | null',
        'orderBy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(UnstableTopicsOrderBySchema).or('null'),
        ),
        'page?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/topics/:topicStableId',
    sValidator('param', type({ topicStableId: 'string' })),
    sValidator(
      'query',
      type({
        'fromTimestamp?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'toTimestamp?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/topic-rules',
    sValidator(
      'query',
      type({
        'filter?': 'string | null',
        'page?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/topic-rules/:ruleId',
    sValidator('param', type({ ruleId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/topic-summaries',
    sValidator(
      'query',
      type({
        'fromTimestamp?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'toTimestamp?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'filter?': 'string | null',
        'truncateSummaries?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).or('null'),
        ),
        'orderBy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(UnstableTopicResultsOrderBySchema).or('null'),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'cursor?': 'string | null',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/topic-assignments',
    sValidator(
      'query',
      type({
        'fromTimestamp?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'toTimestamp?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'filter?': 'string | null',
        'orderBy?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(UnstableTopicResultsOrderBySchema).or('null'),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'cursor?': 'string | null',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
