import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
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
    sValidator('json', Schema.toStandardSchemaV1(CreateAnnotationQueueRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/annotation-queues/:queueId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ queueId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/annotation-queues/:queueId/items',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ queueId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.NullOr(AnnotationQueueStatusSchema)),
            ),
          ),
          page: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ queueId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateAnnotationQueueItemRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/annotation-queues/:queueId/items/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ queueId: Schema.String, itemId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/annotation-queues/:queueId/items/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ queueId: Schema.String, itemId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/annotation-queues/:queueId/items/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ queueId: Schema.String, itemId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateAnnotationQueueItemRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/annotation-queues/:queueId/assignments',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ queueId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AnnotationQueueAssignmentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/annotation-queues/:queueId/assignments',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ queueId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AnnotationQueueAssignmentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/public/integrations/blob-storage', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/public/integrations/blob-storage',
    sValidator('json', Schema.toStandardSchemaV1(CreateBlobStorageIntegrationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/integrations/blob-storage/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/integrations/blob-storage/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/comments',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          objectType: Schema.optionalKey(Schema.NullOr(Schema.String)),
          objectId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          authorUserId: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/comments',
    sValidator('json', Schema.toStandardSchemaV1(CreateCommentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/comments/:commentId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ commentId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/dataset-items',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasetName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          sourceTraceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          sourceObservationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          version: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          page: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/dataset-items',
    sValidator('json', Schema.toStandardSchemaV1(CreateDatasetItemRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/dataset-items/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/dataset-items/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/datasets',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/v2/datasets',
    sValidator('json', Schema.toStandardSchemaV1(CreateDatasetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/datasets/:datasetName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ datasetName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/evaluation-rules',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/v2/evaluation-rules',
    sValidator('json', Schema.toStandardSchemaV1(CreateEvaluationRuleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/evaluation-rules/:evaluationRuleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ evaluationRuleId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/v2/evaluation-rules/:evaluationRuleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ evaluationRuleId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/v2/evaluation-rules/:evaluationRuleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ evaluationRuleId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateEvaluationRuleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/evaluators',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/v2/evaluators',
    sValidator('json', Schema.toStandardSchemaV1(CreateEvaluatorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/evaluators/:evaluatorId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ evaluatorId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/v2/evaluators/:evaluatorId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ evaluatorId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/v2/evaluators/:evaluatorId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ evaluatorId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateEvaluatorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/evaluators/:evaluatorId/versions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ evaluatorId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/experiments',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          scoreLimit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fromStartTime: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          toStartTime: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          id: Schema.optionalKey(Schema.NullOr(Schema.String)),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          datasetId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/experiment-items',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          scoreLimit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fromStartTime: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          toStartTime: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          experimentId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          experimentName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          experimentItemId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          datasetId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/feedback',
    sValidator('json', Schema.toStandardSchemaV1(SubmitFeedbackRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/public/health', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/public/llm-connections',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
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
    sValidator('json', Schema.toStandardSchemaV1(UpsertLlmConnectionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/llm-connections/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/organizations/llm-connections',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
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
    sValidator('json', Schema.toStandardSchemaV1(UpsertLlmConnectionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/organizations/llm-connections/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/media/:mediaId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ mediaId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/media/:mediaId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ mediaId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PatchMediaBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/media',
    sValidator('json', Schema.toStandardSchemaV1(GetMediaUploadUrlRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/metrics',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/models',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/models',
    sValidator('json', Schema.toStandardSchemaV1(CreateModelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/models/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/public/models/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateModelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/models/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/observations',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
          expandMetadata: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          parseIoAsJson: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          userId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          sessionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          traceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          level: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.NullOr(ObservationLevelSchema)),
            ),
          ),
          parentObservationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          isRootObservation: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
          environment: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.NullOr(Schema.String))),
            ),
          ),
          fromStartTime: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          toStartTime: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          version: Schema.optionalKey(Schema.NullOr(Schema.String)),
          filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/otel/v1/traces',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resourceSpans: Schema.Array(OtelResourceSpanSchema).annotate({
            description:
              'Array of resource spans containing trace data as defined in the OTLP specification',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/organizations/models',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          scope: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.NullOr(OrganizationModelScopeFilterSchema)),
            ),
          ),
          search: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/public/organizations/models',
    sValidator('json', Schema.toStandardSchemaV1(UpsertOrganizationModelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/organizations/models/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/organizations/models/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/public/organizations/memberships', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/public/organizations/memberships',
    sValidator('json', Schema.toStandardSchemaV1(MembershipRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/organizations/memberships',
    sValidator('json', Schema.toStandardSchemaV1(DeleteMembershipRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/projects/:projectId/memberships',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/public/projects/:projectId/memberships',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(MembershipRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/projects/:projectId/memberships',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(DeleteMembershipRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/public/organizations/projects', (c) => { throw new Error('Not implemented') })
  .get('/api/public/organizations/apiKeys', (c) => { throw new Error('Not implemented') })
  .get('/api/public/projects', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/public/projects',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          metadata: Schema.optionalKey(
            Schema.NullOr(Schema.Unknown).annotate({
              description: 'Optional metadata for the project',
            }),
          ),
          retention: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Number of days to retain data. Must be 0 or at least 3 days. Requires data-retention entitlement for non-zero values. Optional.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/public/projects/:projectId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          metadata: Schema.optionalKey(
            Schema.NullOr(Schema.Unknown).annotate({
              description: 'Optional metadata for the project',
            }),
          ),
          retention: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'Number of days to retain data.\nMust be 0 or at least 3 days.\nRequires data-retention entitlement for non-zero values.\nOptional. Will retain existing retention setting if omitted.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/projects/:projectId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/projects/:projectId/apiKeys',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/projects/:projectId/apiKeys',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional name for the API key. Cannot be provided together with note, even if either value is an empty string.',
            }),
          ),
          note: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Deprecated alias for name. Cannot be provided together with name, even if either value is an empty string.',
              jsonSchemaDeprecated: true,
            }),
          ),
          expiresAt: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'Optional expiration timestamp in ISO 8601 format. Must be in the future. Omit or set to null for a key that does not expire.',
            }),
          ),
          publicKey: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Optional predefined public key. Must start with 'pk-lf-'. If provided, secretKey must also be provided.",
            }),
          ),
          secretKey: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Optional predefined secret key. Must start with 'sk-lf-'. If provided, publicKey must also be provided.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/projects/:projectId/apiKeys/:apiKeyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, apiKeyId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/v2/prompts/:name/versions/:version',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          newLabels: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'New labels for the prompt version. Labels are unique across versions. The "latest" label is reserved and managed by Langfuse.',
            }),
          ),
          removeLabels: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Labels to remove from the prompt version. The "latest" label is reserved and managed by Langfuse.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/prompts/:promptName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ promptName: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          label: Schema.optionalKey(Schema.NullOr(Schema.String)),
          resolve: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  ),
                ),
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ promptName: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          label: Schema.optionalKey(Schema.NullOr(Schema.String)),
          version: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          label: Schema.optionalKey(Schema.NullOr(Schema.String)),
          tag: Schema.optionalKey(Schema.NullOr(Schema.String)),
          version: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          fromUpdatedAt: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          toUpdatedAt: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/prompts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          label: Schema.optionalKey(Schema.NullOr(Schema.String)),
          tag: Schema.optionalKey(Schema.NullOr(Schema.String)),
          page: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          fromUpdatedAt: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          toUpdatedAt: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/v2/prompts',
    sValidator('json', Schema.toStandardSchemaV1(CreatePromptRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/public/scim/ServiceProviderConfig', (c) => { throw new Error('Not implemented') })
  .get('/api/public/scim/ResourceTypes', (c) => { throw new Error('Not implemented') })
  .get('/api/public/scim/Schemas', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/public/scim/Users',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
          startIndex: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          count: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userName: Schema.String.annotate({ description: "User's email address (required)" }),
          name: ScimNameSchema.annotate({ description: "User's name information" }),
          emails: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ScimEmailSchema)).annotate({
              description: "User's email addresses",
            }),
          ),
          active: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ description: 'Whether the user is active' }),
          ),
          password: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Ignored. Accepted only for compatibility with identity providers that always send a password on user creation (Okta sends a placeholder value even when password sync is disabled). No credential is created for the user; provisioned users authenticate via SSO or set a password themselves through the password reset flow.',
              jsonSchemaDeprecated: true,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/scim/Users/:userId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/scim/Users/:userId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/score-configs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/score-configs',
    sValidator('json', Schema.toStandardSchemaV1(CreateScoreConfigRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/score-configs/:configId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ configId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/score-configs/:configId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ configId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateScoreConfigRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/scores',
    sValidator('json', Schema.toStandardSchemaV1(CreateScoresRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/scores/:scoreId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ scoreId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v3/scores',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
          id: Schema.optionalKey(Schema.NullOr(Schema.String)),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          source: Schema.optionalKey(Schema.NullOr(Schema.String)),
          dataType: Schema.optionalKey(Schema.NullOr(Schema.String)),
          environment: Schema.optionalKey(Schema.NullOr(Schema.String)),
          configId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          queueId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          authorUserId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          value: Schema.optionalKey(Schema.NullOr(Schema.String)),
          valueMin: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
          valueMax: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
          traceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          sessionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          observationId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          experimentId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fromTimestamp: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          toTimestamp: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          search: Schema.optionalKey(Schema.NullOr(Schema.String)),
          tag: Schema.optionalKey(Schema.NullOr(Schema.String)),
          page: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          fromUpdatedAt: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          toUpdatedAt: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/skills',
    sValidator('json', Schema.toStandardSchemaV1(CreateSkillVersionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/skills/:skillName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ skillName: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          label: Schema.optionalKey(Schema.NullOr(Schema.String)),
          includeContent: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  ),
                ),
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ skillName: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateSkillRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/skills/files/content',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ sha256Hashes: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/skills/:skillName/versions/:skillVersion',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skillName: Schema.String,
          skillVersion: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/skills/:skillName/versions/:skillVersion',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skillName: Schema.String,
          skillVersion: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateSkillLabelsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/traces/:traceId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ traceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/traces',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          traceIds: Schema.Array(Schema.String).annotate({
            description: 'List of trace IDs to delete',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/organizations/billable-units',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromTimestamp: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          toTimestamp: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          granularity: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.NullOr(UnstableBillableUnitsGranularitySchema)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/dashboard-widgets',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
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
    sValidator('json', Schema.toStandardSchemaV1(UnstableCreateDashboardWidgetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/dashboard-widgets/:widgetId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ widgetId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/unstable/dashboard-widgets/:widgetId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ widgetId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/unstable/dashboard-widgets/:widgetId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ widgetId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UnstableUpdateDashboardWidgetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/dashboards',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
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
    sValidator('json', Schema.toStandardSchemaV1(UnstableCreateDashboardRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/dashboards/:dashboardId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ dashboardId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/unstable/dashboards/:dashboardId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ dashboardId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/unstable/dashboards/:dashboardId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ dashboardId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UnstableUpdateDashboardRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/unstable/dashboards/:dashboardId/placements',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ dashboardId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UnstableCreateDashboardPlacementRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/unstable/dashboards/:dashboardId/placements/:placementId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ dashboardId: Schema.String, placementId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/unstable/dashboards/:dashboardId/placements/:placementId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ dashboardId: Schema.String, placementId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UnstableUpdateDashboardPlacementRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/topic-facets',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
          page: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ facetId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/topics',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromTimestamp: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          toTimestamp: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
          orderBy: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.NullOr(UnstableTopicsOrderBySchema)),
            ),
          ),
          page: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ topicStableId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromTimestamp: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          toTimestamp: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
          page: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ruleId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/topic-summaries',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromTimestamp: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          toTimestamp: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
          truncateSummaries: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
          orderBy: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.NullOr(UnstableTopicResultsOrderBySchema)),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/topic-assignments',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromTimestamp: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          toTimestamp: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
          orderBy: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.NullOr(UnstableTopicResultsOrderBySchema)),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
