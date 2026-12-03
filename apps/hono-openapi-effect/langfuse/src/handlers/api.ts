import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  AnnotationQueueStatusSchema,
  AnnotationQueueSchema,
  AnnotationQueueItemSchema,
  PaginatedAnnotationQueuesSchema,
  PaginatedAnnotationQueueItemsSchema,
  CreateAnnotationQueueRequestSchema,
  CreateAnnotationQueueItemRequestSchema,
  UpdateAnnotationQueueItemRequestSchema,
  DeleteAnnotationQueueItemResponseSchema,
  AnnotationQueueAssignmentRequestSchema,
  DeleteAnnotationQueueAssignmentResponseSchema,
  CreateAnnotationQueueAssignmentResponseSchema,
  CreateBlobStorageIntegrationRequestSchema,
  BlobStorageIntegrationResponseSchema,
  BlobStorageIntegrationsResponseSchema,
  BlobStorageIntegrationStatusResponseSchema,
  BlobStorageIntegrationDeletionResponseSchema,
  CreateCommentRequestSchema,
  CreateCommentResponseSchema,
  GetCommentsResponseSchema,
  ScoreConfigSchema,
  CommentSchema,
  DatasetSchema,
  DatasetItemSchema,
  ModelSchema,
  ObservationLevelSchema,
  DeleteDatasetItemResponseSchema,
  CreateDatasetItemRequestSchema,
  PaginatedDatasetItemsSchema,
  PaginatedDatasetsSchema,
  CreateDatasetRequestSchema,
  PublicApiErrorSchema,
  EvaluationRuleSchema,
  CreateEvaluationRuleRequestSchema,
  UpdateEvaluationRuleRequestSchema,
  EvaluationRulesPageSchema,
  DeletedEvaluationRuleSchema,
  EvaluatorSchema,
  CreateEvaluatorRequestSchema,
  UpdateEvaluatorRequestSchema,
  EvaluatorsPageSchema,
  EvaluatorVersionsPageSchema,
  DeletedEvaluatorSchema,
  ExperimentsResponseSchema,
  ExperimentItemsResponseSchema,
  SubmitFeedbackRequestSchema,
  SubmitFeedbackResponseSchema,
  HealthResponseSchema,
  LlmConnectionSchema,
  PaginatedLlmConnectionsSchema,
  UpsertLlmConnectionRequestSchema,
  DeleteLlmConnectionResponseSchema,
  GetMediaResponseSchema,
  PatchMediaBodySchema,
  GetMediaUploadUrlRequestSchema,
  GetMediaUploadUrlResponseSchema,
  MetricsV2ResponseSchema,
  PaginatedModelsSchema,
  CreateModelRequestSchema,
  ObservationsV2ResponseSchema,
  OtelResourceSpanSchema,
  OtelTraceResponseSchema,
  OrganizationModelScopeFilterSchema,
  OrganizationModelSchema,
  PaginatedOrganizationModelsSchema,
  UpsertOrganizationModelRequestSchema,
  DeleteOrganizationModelResponseSchema,
  MembershipRequestSchema,
  DeleteMembershipRequestSchema,
  MembershipResponseSchema,
  MembershipDeletionResponseSchema,
  MembershipsResponseSchema,
  OrganizationProjectsResponseSchema,
  OrganizationApiKeysResponseSchema,
  ProjectsSchema,
  ProjectSchema,
  ProjectDeletionResponseSchema,
  ApiKeyListSchema,
  ApiKeyResponseSchema,
  ApiKeyDeletionResponseSchema,
  PromptMetaListResponseSchema,
  PromptMetaListV3ResponseSchema,
  CreatePromptRequestSchema,
  PromptSchema,
  ServiceProviderConfigSchema,
  ResourceTypesResponseSchema,
  SchemasResponseSchema,
  ScimUsersListResponseSchema,
  ScimUserSchema,
  ScimNameSchema,
  ScimEmailSchema,
  EmptyResponseSchema,
  ScoreConfigsSchema,
  CreateScoreConfigRequestSchema,
  UpdateScoreConfigRequestSchema,
  CreateScoresRequestSchema,
  CreateScoresResponseSchema,
  GetScoresV3ResponseSchema,
  SkillMetaListResponseSchema,
  CreateSkillVersionRequestSchema,
  SkillFileContentsResponseSchema,
  SkillVersionSchema,
  UpdateSkillRequestSchema,
  UpdateSkillLabelsRequestSchema,
  DeleteSkillVersionResponseSchema,
  DeleteTraceResponseSchema,
  UnstableBillableUnitsGranularitySchema,
  UnstableBillableUnitsResponseSchema,
  UnstableCreateDashboardWidgetRequestSchema,
  UnstableUpdateDashboardWidgetRequestSchema,
  UnstableDashboardWidgetListSchema,
  UnstableDeleteDashboardWidgetResponseSchema,
  UnstableDashboardWidgetSchema,
  UnstableDashboardPlacementSchema,
  UnstableCreateDashboardPlacementRequestSchema,
  UnstableUpdateDashboardPlacementRequestSchema,
  UnstableDeleteDashboardPlacementResponseSchema,
  UnstableDashboardSchema,
  UnstableDashboardListSchema,
  UnstableCreateDashboardRequestSchema,
  UnstableUpdateDashboardRequestSchema,
  UnstableDeleteDashboardResponseSchema,
  UnstablePublicApiErrorSchema,
  UnstableTopicResultsOrderBySchema,
  UnstableTopicRuleSchema,
  UnstableTopicRuleListSchema,
  UnstableTopicSummaryListSchema,
  UnstableTopicAssignmentListSchema,
  UnstableTopicsOrderBySchema,
  UnstableTopicFacetSchema,
  UnstableTopicFacetListSchema,
  UnstableTopicWithStatusSchema,
  UnstableTopicListSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/public/annotation-queues',
    describeRoute({
      description: 'Get all annotation queues',
      operationId: 'annotationQueues_listQueues',
      tags: ['AnnotationQueues'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedAnnotationQueuesSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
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
    describeRoute({
      description: 'Create an annotation queue',
      operationId: 'annotationQueues_createQueue',
      tags: ['AnnotationQueues'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AnnotationQueueSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateAnnotationQueueRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/annotation-queues/:queueId',
    describeRoute({
      description: 'Get an annotation queue by ID',
      operationId: 'annotationQueues_getQueue',
      tags: ['AnnotationQueues'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AnnotationQueueSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ queueId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/annotation-queues/:queueId/items',
    describeRoute({
      description: 'Get items for a specific annotation queue',
      operationId: 'annotationQueues_listQueueItems',
      tags: ['AnnotationQueues'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedAnnotationQueueItemsSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ queueId: Schema.String }))),
    validator(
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
    describeRoute({
      description: 'Add an item to an annotation queue',
      operationId: 'annotationQueues_createQueueItem',
      tags: ['AnnotationQueues'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AnnotationQueueItemSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ queueId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateAnnotationQueueItemRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/annotation-queues/:queueId/items/:itemId',
    describeRoute({
      description: 'Get a specific item from an annotation queue',
      operationId: 'annotationQueues_getQueueItem',
      tags: ['AnnotationQueues'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AnnotationQueueItemSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ queueId: Schema.String, itemId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/annotation-queues/:queueId/items/:itemId',
    describeRoute({
      description: 'Remove an item from an annotation queue',
      operationId: 'annotationQueues_deleteQueueItem',
      tags: ['AnnotationQueues'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteAnnotationQueueItemResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ queueId: Schema.String, itemId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/annotation-queues/:queueId/items/:itemId',
    describeRoute({
      description: 'Update an annotation queue item',
      operationId: 'annotationQueues_updateQueueItem',
      tags: ['AnnotationQueues'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AnnotationQueueItemSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ queueId: Schema.String, itemId: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateAnnotationQueueItemRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/annotation-queues/:queueId/assignments',
    describeRoute({
      description: 'Create an assignment for a user to an annotation queue',
      operationId: 'annotationQueues_createQueueAssignment',
      tags: ['AnnotationQueues'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CreateAnnotationQueueAssignmentResponseSchema),
              ),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ queueId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(AnnotationQueueAssignmentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/annotation-queues/:queueId/assignments',
    describeRoute({
      description: 'Delete an assignment for a user to an annotation queue',
      operationId: 'annotationQueues_deleteQueueAssignment',
      tags: ['AnnotationQueues'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DeleteAnnotationQueueAssignmentResponseSchema),
              ),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ queueId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(AnnotationQueueAssignmentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/integrations/blob-storage',
    describeRoute({
      description:
        'Get all blob storage integrations for the organization (requires organization-scoped API key)',
      operationId: 'blobStorageIntegrations_getBlobStorageIntegrations',
      tags: ['BlobStorageIntegrations'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BlobStorageIntegrationsResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/public/integrations/blob-storage',
    describeRoute({
      description:
        'Create or update a blob storage integration for a specific project (requires organization-scoped API key). The configuration is validated by performing a test upload to the bucket.',
      operationId: 'blobStorageIntegrations_upsertBlobStorageIntegration',
      tags: ['BlobStorageIntegrations'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BlobStorageIntegrationResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateBlobStorageIntegrationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/integrations/blob-storage/:id',
    describeRoute({
      description:
        'Get the sync status of a blob storage integration by integration ID (requires organization-scoped API key)',
      operationId: 'blobStorageIntegrations_getBlobStorageIntegrationStatus',
      tags: ['BlobStorageIntegrations'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(BlobStorageIntegrationStatusResponseSchema),
              ),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/integrations/blob-storage/:id',
    describeRoute({
      description: 'Delete a blob storage integration by ID (requires organization-scoped API key)',
      operationId: 'blobStorageIntegrations_deleteBlobStorageIntegration',
      tags: ['BlobStorageIntegrations'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(BlobStorageIntegrationDeletionResponseSchema),
              ),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/comments',
    describeRoute({
      description: 'Get all comments',
      operationId: 'comments_get',
      tags: ['Comments'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetCommentsResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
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
    describeRoute({
      description:
        'Create a comment. Comments may be attached to different object types (trace, observation, session, prompt).',
      operationId: 'comments_create',
      tags: ['Comments'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateCommentResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateCommentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/comments/:commentId',
    describeRoute({
      description: 'Get a comment by id',
      operationId: 'comments_get-by-id',
      tags: ['Comments'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CommentSchema)) },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ commentId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/dataset-items',
    describeRoute({
      description:
        'Get dataset items. Optionally specify a version to get the items as they existed at that point in time.\nNote: If version parameter is provided, datasetName must also be provided.',
      operationId: 'datasetItems_list',
      tags: ['DatasetItems'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedDatasetItemsSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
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
    describeRoute({
      description: 'Create a dataset item',
      operationId: 'datasetItems_create',
      tags: ['DatasetItems'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DatasetItemSchema)) },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateDatasetItemRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/dataset-items/:id',
    describeRoute({
      description: 'Get a dataset item',
      operationId: 'datasetItems_get',
      tags: ['DatasetItems'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DatasetItemSchema)) },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/dataset-items/:id',
    describeRoute({
      description: 'Delete a dataset item and all its run items. This action is irreversible.',
      operationId: 'datasetItems_delete',
      tags: ['DatasetItems'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteDatasetItemResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/datasets',
    describeRoute({
      description: 'Get all datasets',
      operationId: 'datasets_list',
      tags: ['Datasets'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedDatasetsSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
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
    describeRoute({
      description: 'Create a dataset',
      operationId: 'datasets_create',
      tags: ['Datasets'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DatasetSchema)) },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateDatasetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/datasets/:datasetName',
    describeRoute({
      description: 'Get a dataset',
      operationId: 'datasets_get',
      tags: ['Datasets'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DatasetSchema)) },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ datasetName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/evaluation-rules',
    describeRoute({
      description:
        'List evaluation rules in newest-first creation order.\n\nThis includes legacy trace and dataset rules so they can be inspected and migrated. Treat the cursor as opaque and return it unchanged.',
      operationId: 'evaluationRules_list',
      tags: ['EvaluationRules'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EvaluationRulesPageSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicApiErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicApiErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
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
    describeRoute({
      description:
        'Create an evaluation rule using stable evaluator identifiers.\n\nAn evaluation rule defines **which** incoming observations should be evaluated and how prompt variables should be populated.\n\nKey behavior:\n- rule names are not identifiers and do not need to be unique\n- rules always use the latest version of each associated evaluator\n- an enabled rule requires at least one evaluator assignment\n- omit `sampling` to evaluate every matching observation\n- omit `filter` to match every incoming observation\n- `datasetId` is the public filter name for selecting experiment datasets',
      operationId: 'evaluationRules_create',
      tags: ['EvaluationRules'],
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EvaluationRuleSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
        '409': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicApiErrorSchema)),
            },
          },
        },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicApiErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicApiErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateEvaluationRuleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/evaluation-rules/:evaluationRuleId',
    describeRoute({
      description:
        'Get one evaluation rule, including a legacy trace or dataset rule, by its stable identifier.',
      operationId: 'evaluationRules_get',
      tags: ['EvaluationRules'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EvaluationRuleSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicApiErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicApiErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ evaluationRuleId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/v2/evaluation-rules/:evaluationRuleId',
    describeRoute({
      description:
        'Delete an evaluation rule.\n\nThis removes the live-ingestion rule only. It does not delete associated evaluators or scores already produced by them.\n\nLegacy trace and dataset rules can also be deleted. Their evaluators and previously produced scores are preserved.',
      operationId: 'evaluationRules_delete',
      tags: ['EvaluationRules'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeletedEvaluationRuleSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicApiErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicApiErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ evaluationRuleId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/v2/evaluation-rules/:evaluationRuleId',
    describeRoute({
      description:
        'Update an evaluation rule by its stable identifier.\n\nProvide only the fields to change. Providing `evaluatorAssignments` replaces the complete assignment list. Replacing the list with an empty array disables the rule. Setting `enabled=true` is rejected when the resulting assignment list is empty, including when both fields are sent in the same request.\n\nLegacy trace and dataset rules follow the existing lifecycle restrictions: they can be deactivated with `enabled=false`, but their name, filters, sampling, and evaluator assignments cannot be changed.',
      operationId: 'evaluationRules_update',
      tags: ['EvaluationRules'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EvaluationRuleSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
        '409': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicApiErrorSchema)),
            },
          },
        },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicApiErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicApiErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ evaluationRuleId: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateEvaluationRuleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/evaluators',
    describeRoute({
      description:
        'List evaluators in newest-first creation order.\n\nEvery evaluator includes its latest definition and version metadata flattened into the evaluator object, plus associated evaluation rules. Treat the cursor as opaque and return it unchanged.',
      operationId: 'evaluators_list',
      tags: ['Evaluators'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EvaluatorsPageSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicApiErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicApiErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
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
    describeRoute({
      description:
        'Create an evaluator in the authenticated project.\n\nAn evaluator defines **how** Langfuse should score data. LLM-as-a-judge evaluators define a prompt, expected structured output, and optional model configuration. Code evaluators define source code and a runtime language. Decision-model evaluators define typed questions, a decision-model configuration, and a mapping from observation data to state keys.\n\nThis always creates a new evaluator with version `1`. Names are not identifiers and do not need to be unique.',
      operationId: 'evaluators_create',
      tags: ['Evaluators'],
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EvaluatorSchema)) },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
        '412': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicApiErrorSchema)),
            },
          },
        },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicApiErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicApiErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateEvaluatorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/evaluators/:evaluatorId',
    describeRoute({
      description:
        "Get one evaluator by its stable identifier.\n\nThe response includes the evaluator's latest definition and version metadata flattened into the evaluator object, plus associated evaluation rules. Use the version-history endpoint when older definitions are needed.",
      operationId: 'evaluators_get',
      tags: ['Evaluators'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EvaluatorSchema)) },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicApiErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicApiErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ evaluatorId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/v2/evaluators/:evaluatorId',
    describeRoute({
      description:
        'Delete an evaluator and all of its stored versions.\n\nAssociated evaluation-rule assignments are also removed. Scores already produced by the evaluator are preserved.',
      operationId: 'evaluators_delete',
      tags: ['Evaluators'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeletedEvaluatorSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicApiErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicApiErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ evaluatorId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/v2/evaluators/:evaluatorId',
    describeRoute({
      description:
        "Update an evaluator by its stable identifier.\n\nProvide only the top-level fields to change. Metadata-only changes do not create a version. Evaluator type cannot change.\n\nDefinition fields are flattened into the request. To replace a definition, include `type` and every definition field for that type. Definition fields are replaced as a complete unit rather than merged. For LLM-as-a-judge evaluators, omitting or setting `modelConfig` to `null` selects the project's default evaluation model. Decision-model evaluators always require `modelConfig`.\n\nReplacing a definition automatically returns an evaluator paused by an invalid or missing model configuration to `active`, while preserving its id and evaluation-rule assignments. Pauses caused by provider authentication, billing, connectivity, account state, or an unknown legacy reason remain paused until the explicit reactivation check succeeds.",
      operationId: 'evaluators_update',
      tags: ['Evaluators'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EvaluatorSchema)) },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
        '409': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicApiErrorSchema)),
            },
          },
        },
        '412': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicApiErrorSchema)),
            },
          },
        },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicApiErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicApiErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ evaluatorId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateEvaluatorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/evaluators/:evaluatorId/versions',
    describeRoute({
      description:
        "List an evaluator's version history in newest-first order.\n\nThis endpoint is intended for history and audit use cases. Ordinary clients can use the flattened `version` and definition fields on the evaluator response.",
      operationId: 'evaluators_listVersions',
      tags: ['Evaluators'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EvaluatorVersionsPageSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicApiErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicApiErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ evaluatorId: Schema.String }))),
    validator(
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
    describeRoute({
      description:
        'List experiments with cursor-based pagination. Results are ordered by\nlatest experiment activity descending.',
      operationId: 'experiments_list',
      tags: ['Experiments'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ExperimentsResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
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
    describeRoute({
      description:
        'List experiment items with cursor-based pagination. Use this endpoint\nto export experiment item inputs, outputs, expected outputs, metadata,\nand optionally item/trace scores. Results are ordered by time\ndescending.',
      operationId: 'experiments_listItems',
      tags: ['Experiments'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ExperimentItemsResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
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
    describeRoute({
      description:
        'Submit explicit user-approved feedback about Langfuse skills, MCP tools, CLI, docs, or public API. Do not include secrets, credentials, customer data, trace payloads, or unrelated use-case details.\n\nNot available in the HIPAA cloud region.',
      operationId: 'feedback_submit',
      tags: ['Feedback'],
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubmitFeedbackResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
        '409': { description: '' },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(SubmitFeedbackRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/health',
    describeRoute({
      description: 'Check health of API and database',
      operationId: 'health_health',
      tags: ['Health'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HealthResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
        '503': { description: '' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/llm-connections',
    describeRoute({
      description: 'Get all LLM connections in a project',
      operationId: 'llmConnections_list',
      tags: ['LlmConnections'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedLlmConnectionsSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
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
    describeRoute({
      description: 'Create or update an LLM connection. The connection is upserted on provider.',
      operationId: 'llmConnections_upsert',
      tags: ['LlmConnections'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LlmConnectionSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(UpsertLlmConnectionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/llm-connections/:id',
    describeRoute({
      description:
        'Delete an LLM connection by id. Evaluators that depend on the deleted connection are automatically paused.',
      operationId: 'llmConnections_delete',
      tags: ['LlmConnections'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteLlmConnectionResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/organizations/llm-connections',
    describeRoute({
      description:
        'Get all organization-level LLM connections. Requires an organization-scoped API key.',
      operationId: 'llmConnections_listOrganization',
      tags: ['LlmConnections'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedLlmConnectionsSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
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
    describeRoute({
      description:
        'Create or update an organization-level LLM connection. The connection is upserted on provider and inherited by projects without a provider override. Requires an organization-scoped API key.',
      operationId: 'llmConnections_upsertOrganization',
      tags: ['LlmConnections'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LlmConnectionSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(UpsertLlmConnectionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/organizations/llm-connections/:id',
    describeRoute({
      description:
        'Delete an organization-level LLM connection by id. Evaluators in projects without an override for the provider are automatically paused. Requires an organization-scoped API key.',
      operationId: 'llmConnections_deleteOrganization',
      tags: ['LlmConnections'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteLlmConnectionResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/media/:mediaId',
    describeRoute({
      description: 'Get a media record',
      operationId: 'media_get',
      tags: ['Media'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetMediaResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ mediaId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/media/:mediaId',
    describeRoute({
      description: 'Patch a media record',
      operationId: 'media_patch',
      tags: ['Media'],
      responses: {
        '204': { description: '' },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ mediaId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(PatchMediaBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/media',
    describeRoute({
      description: 'Get a presigned upload URL for a media record',
      operationId: 'media_getUploadUrl',
      tags: ['Media'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetMediaUploadUrlResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(GetMediaUploadUrlRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/metrics',
    describeRoute({
      description:
        "Get metrics from the Langfuse project using a query object. V2 endpoint with optimized performance.\n\nTogether with OpenTelemetry ingestion and Observations API v2, this is the only real-time read path. Other public API endpoints can delay data by about 10 minutes.\n\n## V2 Differences\n- Supports `observations`, `scores-numeric`, `scores-boolean`, `scores-categorical`, and `billable-units` views only (traces view not supported)\n- Direct access to tags and release fields on observations\n- Semantic-root filtering and grouping through the v2-only `isRootObservation` dimension\n- Backwards-compatible: traceName, traceRelease, traceVersion dimensions are still available on observations view\n- High cardinality dimensions are not supported and will return a 400 error (see below)\n\nFor more details, see the [Metrics API documentation](https://langfuse.com/docs/metrics/features/metrics-api).\n\n## Available Views\n\n### observations\nQuery observation-level data (spans, generations, events).\n\n**Dimensions:**\n- `environment` - Deployment environment (e.g., production, staging)\n- `type` - Type of observation (SPAN, GENERATION, EVENT)\n- `name` - Name of the observation\n- `level` - Logging level of the observation\n- `version` - Version of the observation\n- `tags` - User-defined tags\n- `release` - Release version\n- `traceName` - Name of the parent trace (backwards-compatible)\n- `traceRelease` - Release version of the parent trace (backwards-compatible, maps to release)\n- `traceVersion` - Version of the parent trace (backwards-compatible, maps to version)\n- `providedModelName` - Name of the model used\n- `promptName` - Name of the prompt used\n- `promptVersion` - Version of the prompt used\n- `isRootObservation` - Boolean semantic-root status. `true` includes physical roots and app roots whose SDK parent is external (so `parentObservationId` may be non-null).\n- `startTimeMonth` - Month of start_time in YYYY-MM format\n\n**Measures:**\n- `count` - Total number of observations\n- `latency` - Observation latency (milliseconds)\n- `streamingLatency` - Generation latency from completion start to end (milliseconds)\n- `inputTokens` - Sum of input tokens consumed\n- `outputTokens` - Sum of output tokens produced\n- `totalTokens` - Sum of all tokens consumed\n- `outputTokensPerSecond` - Output tokens per second\n- `tokensPerSecond` - Total tokens per second\n- `inputCost` - Input cost (USD)\n- `outputCost` - Output cost (USD)\n- `totalCost` - Total cost (USD)\n- `timeToFirstToken` - Time to first token (milliseconds)\n- `countScores` - Number of scores attached to the observation\n\n### scores-numeric\nQuery numeric and boolean score data.\n\n**Dimensions:**\n- `environment` - Deployment environment\n- `name` - Name of the score (e.g., accuracy, toxicity)\n- `source` - Origin of the score (API, ANNOTATION, EVAL)\n- `dataType` - Data type (NUMERIC, BOOLEAN)\n- `configId` - Identifier of the score config\n- `timestampMonth` - Month in YYYY-MM format\n- `timestampDay` - Day in YYYY-MM-DD format\n- `value` - Numeric value of the score\n- `traceName` - Name of the parent trace\n- `tags` - Tags\n- `traceRelease` - Release version\n- `traceVersion` - Version\n- `observationName` - Name of the associated observation\n- `observationModelName` - Model name of the associated observation\n- `observationPromptName` - Prompt name of the associated observation\n- `observationPromptVersion` - Prompt version of the associated observation\n\n**Trace dimensions** (`traceName`, `tags`, `userId`, `traceRelease`, `traceVersion`) describe the score's whole trace, across all of its observations in the query time range:\n- `tags` is the union of the tags on every observation of the trace. `traceName`, `userId`, `traceRelease` and `traceVersion` take the most recent non-empty value.\n- A `tags` filter matches if any observation of the trace carries the tag; `none of` matches only when no observation does.\n- Filters on the other trace dimensions compare the trace-level value; `is null` matches when no observation has a value.\n- Filters and groupings read the same trace-level values, so they agree within one query.\n\n**Measures:**\n- `count` - Total number of scores\n- `value` - Score value (for aggregations)\n\n### scores-boolean\nQuery boolean score data. It has the same score and parent trace/observation dimensions as scores-numeric, plus:\n\n**Dimensions:**\n- `booleanValue` - Boolean value for true/false grouping and filtering\n\n**Measures:**\n- `count` - Total number of boolean scores\n- `value` - Numeric 0/1 score value; `avg` returns the true-rate\n\n### scores-categorical\nQuery categorical score data. Same dimensions as scores-numeric except uses `stringValue` instead of `value`.\n\n**Measures:**\n- `count` - Total number of scores\n\n### billable-units\nQuery billable units (traces, observations, scores and topic facet summaries) from the billing ledger.\nUnits are counted by ingestion time (`ingested_at`), and deleting data or data retention does not lower them.\nEach unit counts once per time bucket it appears in, so long-running traces that receive data in several buckets count in each.\nInvoices instead count a unit once unless it was already ingested in the previous 24 hours, so totals can differ slightly from invoiced usage.\nThe ledger is not backfilled: there is no usage before it started recording.\n\n**Dimensions:**\n- `unitType` - Kind of unit: `trace`, `observation`, `score` or `topic_facet_summary`\n- `environment` - Environment the unit was ingested into\n\n**Measures:**\n- `count` - Distinct billable units. `count` and `uniq` aggregations return the same value.\n\nFilters are limited to `unitType`, `environment` and `ingested_at`.\n\n## High Cardinality Dimensions\nThe following dimensions cannot be used as grouping dimensions in v2 metrics API as they can cause performance issues.\nUse them in filters instead.\n\n**observations view:**\n- `id` - Use traceId filter to narrow down results\n- `traceId` - Use traceId filter instead\n- `userId` - Use userId filter instead\n- `sessionId` - Use sessionId filter instead\n- `parentObservationId` - Use parentObservationId filter instead\n\n**scores-numeric / scores-boolean / scores-categorical views:**\n- `id` - Use specific filters to narrow down results\n- `traceId` - Use traceId filter instead\n- `userId` - Use userId filter instead\n- `sessionId` - Use sessionId filter instead\n- `observationId` - Use observationId filter instead\n\n## Aggregations\nAvailable aggregation functions: `sum`, `avg`, `count`, `max`, `min`, `p50`, `p75`, `p90`, `p95`, `p99`, `histogram`\n\n## Time Granularities\nAvailable granularities for timeDimension: `auto`, `minute`, `hour`, `day`, `week`, `month`\n- `auto` bins the data into approximately 50 buckets based on the time range",
      operationId: 'metrics_metrics',
      tags: ['Metrics'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MetricsV2ResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/models',
    describeRoute({
      description: 'Get all models',
      operationId: 'models_list',
      tags: ['Models'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedModelsSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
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
    describeRoute({
      description: 'Create a model',
      operationId: 'models_create',
      tags: ['Models'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ModelSchema)) },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateModelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/models/:id',
    describeRoute({
      description: 'Get a model',
      operationId: 'models_get',
      tags: ['Models'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ModelSchema)) },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/public/models/:id',
    describeRoute({
      description:
        'Create or replace a project-owned model using its id. Organization and built-in models cannot be modified; targeting an organization model returns 403.',
      operationId: 'models_upsert',
      tags: ['Models'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ModelSchema)) },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateModelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/models/:id',
    describeRoute({
      description:
        'Delete a project-owned model. Cannot delete organization models (returns 403) or models managed by Langfuse. You can create your own definition with the same modelName to override the definition though.',
      operationId: 'models_delete',
      tags: ['Models'],
      responses: {
        '204': { description: '' },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v2/observations',
    describeRoute({
      description:
        'Get a list of observations with cursor-based pagination and flexible field selection.\n\nTogether with OpenTelemetry ingestion and Metrics API v2, this is the only real-time read path. Other public API endpoints can delay data by about 10 minutes.\n\n## Cursor-based Pagination\nThis endpoint uses cursor-based pagination for efficient traversal of large datasets.\nThe cursor is returned in the response metadata and should be passed in subsequent requests\nto retrieve the next page of results. The `limit` parameter is a maximum: a page may contain\nfewer items than the requested limit, including zero items, while `meta.cursor` is present.\nContinue requesting pages until `meta.cursor` is absent.\nRequests without a lower start-time bound may search only from January 1, 2020.\n\n## Field Selection\nUse the `fields` parameter to control which observation fields are returned:\n- `core` - Always included: id, traceId, startTime, endTime, projectId, parentObservationId, type\n- `basic` - name, level, statusMessage, version, environment, bookmarked, public, userId, sessionId, isRootObservation\n- `time` - completionStartTime, createdAt, updatedAt\n- `io` - input, output\n- `metadata` - metadata (truncated to 200 chars by default, use `expandMetadata` to get full values)\n- `model` - model, internalModelId, modelParameters\n- `usage` - usageDetails, costDetails, totalCost, usagePricingTierName\n- `prompt` - promptId, promptName, promptVersion\n- `metrics` - latency, timeToFirstToken\n- `trace_context` - tags, release, traceName\n\nIf not specified, `core` and `basic` field groups are returned.\n\n## Filters\nMultiple filtering options are available via query parameters or the structured `filter` parameter.\nA condition in the `filter` parameter replaces the query parameter for the same field. Query parameters for other fields still apply. A `startTime` condition replaces both `fromStartTime` and `toStartTime`.',
      operationId: 'observations_getMany',
      tags: ['Observations'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObservationsV2ResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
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
    describeRoute({
      description:
        '**OpenTelemetry Traces Ingestion Endpoint**\n\nThis endpoint implements the OTLP/HTTP specification for trace ingestion, providing native OpenTelemetry integration for Langfuse Observability.\n\nTogether with Observations API v2 and Metrics API v2, this is the only real-time write path. Other public API endpoints can delay data by about 10 minutes. Direct exporters must send `x-langfuse-ingestion-version: 4`; current Python and JS SDKs already do.\n\n**Supported Formats:**\n- Binary Protobuf: `Content-Type: application/x-protobuf`\n- JSON Protobuf: `Content-Type: application/json`\n- Supports gzip compression via `Content-Encoding: gzip` header\n\n**Specification Compliance:**\n- Conforms to [OTLP/HTTP Trace Export](https://opentelemetry.io/docs/specs/otlp/#otlphttp)\n- Implements `ExportTraceServiceRequest` message format\n\n**Documentation:**\n- Integration guide: https://langfuse.com/integrations/native/opentelemetry\n- Data model: https://langfuse.com/docs/observability/data-model',
      operationId: 'opentelemetry_exportTraces',
      tags: ['Opentelemetry'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OtelTraceResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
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
    describeRoute({
      description:
        "List the model definitions of the organization. Requires an organization-scoped API key.\n\nReturns the organization's own models by default. Pass `scope=LANGFUSE` for the read-only definitions Langfuse maintains, or `scope=ALL` for both. Results are ordered by scope (organization first), then `modelName`.",
      operationId: 'organizationModels_list',
      tags: ['OrganizationModels'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedOrganizationModelsSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicApiErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicApiErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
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
    describeRoute({
      description:
        "Create the organization's model with this `modelName`, or fully replace it. Requires an organization-scoped API key.\n\nReturns `201` with the created model when no organization model has this `modelName`, and `200` with the replaced model otherwise; the id stays the same across replaces. A tokenizer set on the model in the organization settings is kept. Organization models apply to every project of the organization that has no project model matching the same observation. Using the `modelName` of a Langfuse model overrides it.\n\nChanges apply to observations ingested after the write, typically within about 10 seconds. Costs of earlier observations are not recalculated. Pricing tier ids change on every write.\n\nOrganization API keys currently allow every organization action, not only model management.",
      operationId: 'organizationModels_upsert',
      tags: ['OrganizationModels'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationModelSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
        '409': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicApiErrorSchema)),
            },
          },
        },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicApiErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicApiErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(UpsertOrganizationModelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/organizations/models/:id',
    describeRoute({
      description:
        'Get one model definition of the organization, or one maintained by Langfuse. Requires an organization-scoped API key.',
      operationId: 'organizationModels_get',
      tags: ['OrganizationModels'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationModelSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicApiErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicApiErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/organizations/models/:id',
    describeRoute({
      description:
        "Delete a model definition of the organization. Requires an organization-scoped API key.\n\nModels maintained by Langfuse cannot be deleted; override one by creating an organization model with the same `modelName`. A deleted model's id does not come back if you create the name again, so observations that referenced the old id no longer resolve to a model.",
      operationId: 'organizationModels_delete',
      tags: ['OrganizationModels'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteOrganizationModelResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicApiErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicApiErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/organizations/memberships',
    describeRoute({
      description:
        'Get all memberships for the organization associated with the API key (requires organization-scoped API key)',
      operationId: 'organizations_getOrganizationMemberships',
      tags: ['Organizations'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MembershipsResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/public/organizations/memberships',
    describeRoute({
      description:
        'Create or update a membership for the organization associated with the API key (requires organization-scoped API key)',
      operationId: 'organizations_updateOrganizationMembership',
      tags: ['Organizations'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MembershipResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(MembershipRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/organizations/memberships',
    describeRoute({
      description:
        'Delete a membership from the organization associated with the API key (requires organization-scoped API key)',
      operationId: 'organizations_deleteOrganizationMembership',
      tags: ['Organizations'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MembershipDeletionResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(DeleteMembershipRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/projects/:projectId/memberships',
    describeRoute({
      description:
        'Get all memberships for a specific project (requires organization-scoped API key)',
      operationId: 'organizations_getProjectMemberships',
      tags: ['Organizations'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MembershipsResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/public/projects/:projectId/memberships',
    describeRoute({
      description:
        'Create or update a membership for a specific project (requires organization-scoped API key). The user must already be a member of the organization.',
      operationId: 'organizations_updateProjectMembership',
      tags: ['Organizations'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MembershipResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(MembershipRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/projects/:projectId/memberships',
    describeRoute({
      description:
        'Delete a membership from a specific project (requires organization-scoped API key). The user must be a member of the organization.',
      operationId: 'organizations_deleteProjectMembership',
      tags: ['Organizations'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MembershipDeletionResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(DeleteMembershipRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/organizations/projects',
    describeRoute({
      description:
        'Get all projects for the organization associated with the API key (requires organization-scoped API key)',
      operationId: 'organizations_getOrganizationProjects',
      tags: ['Organizations'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationProjectsResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/organizations/apiKeys',
    describeRoute({
      description:
        'Get all API keys for the organization associated with the API key (requires organization-scoped API key)',
      operationId: 'organizations_getOrganizationApiKeys',
      tags: ['Organizations'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationApiKeysResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/projects',
    describeRoute({
      description:
        'Get Project associated with API key (requires project-scoped API key). You can use GET /api/public/organizations/projects to get all projects with an organization-scoped key.',
      operationId: 'projects_get',
      tags: ['Projects'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProjectsSchema)) },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/projects',
    describeRoute({
      description: 'Create a new project (requires organization-scoped API key)',
      operationId: 'projects_create',
      tags: ['Projects'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProjectSchema)) },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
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
    describeRoute({
      description: 'Update a project by ID (requires organization-scoped API key).',
      operationId: 'projects_update',
      tags: ['Projects'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProjectSchema)) },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    validator(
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
    describeRoute({
      description:
        'Delete a project by ID (requires organization-scoped API key). Project deletion is processed asynchronously. Deleting the AI Gateway ingestion project turns off the AI Gateway for the organization until another ingestion project is selected.',
      operationId: 'projects_delete',
      tags: ['Projects'],
      responses: {
        '202': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectDeletionResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/projects/:projectId/apiKeys',
    describeRoute({
      description: 'Get all API keys for a project (requires organization-scoped API key)',
      operationId: 'projects_getApiKeys',
      tags: ['Projects'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiKeyListSchema)) },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/projects/:projectId/apiKeys',
    describeRoute({
      description: 'Create a new API key for a project (requires organization-scoped API key)',
      operationId: 'projects_createApiKey',
      tags: ['Projects'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiKeyResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    validator(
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
    describeRoute({
      description: 'Delete an API key for a project (requires organization-scoped API key)',
      operationId: 'projects_deleteApiKey',
      tags: ['Projects'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiKeyDeletionResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, apiKeyId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/v2/prompts/:name/versions/:version',
    describeRoute({
      description: 'Update labels for a specific prompt version',
      operationId: 'promptVersion_update',
      tags: ['PromptVersion'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PromptSchema)) },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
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
    validator(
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
    describeRoute({
      description: 'Get a prompt',
      operationId: 'prompts_get',
      tags: ['Prompts'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PromptSchema)) },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ promptName: Schema.String }))),
    validator(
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
    describeRoute({
      description:
        'Delete prompt versions. If neither version nor label is specified, all versions of the prompt are deleted.',
      operationId: 'prompts_delete',
      tags: ['Prompts'],
      responses: {
        '204': { description: '' },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ promptName: Schema.String }))),
    validator(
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
    describeRoute({
      description:
        'Get a list of prompts with their latest version, production version and shared tags.',
      operationId: 'prompts_listV3',
      tags: ['Prompts'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PromptMetaListV3ResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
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
    describeRoute({
      description:
        '**Deprecated:** This endpoint will be removed in the next major Langfuse version. Use `GET /api/public/v3/prompts` instead.\n\nGet a list of prompt names with versions and labels',
      operationId: 'prompts_list',
      tags: ['Prompts'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PromptMetaListResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
      deprecated: true,
    }),
    validator(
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
    describeRoute({
      description: 'Create a new version for the prompt with the given `name`',
      operationId: 'prompts_create',
      tags: ['Prompts'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PromptSchema)) },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(CreatePromptRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/scim/ServiceProviderConfig',
    describeRoute({
      description: 'Get SCIM Service Provider Configuration (requires organization-scoped API key)',
      operationId: 'scim_getServiceProviderConfig',
      tags: ['Scim'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceProviderConfigSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/scim/ResourceTypes',
    describeRoute({
      description: 'Get SCIM Resource Types (requires organization-scoped API key)',
      operationId: 'scim_getResourceTypes',
      tags: ['Scim'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceTypesResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/scim/Schemas',
    describeRoute({
      description: 'Get SCIM Schemas (requires organization-scoped API key)',
      operationId: 'scim_getSchemas',
      tags: ['Scim'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SchemasResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/scim/Users',
    describeRoute({
      description: 'List users in the organization (requires organization-scoped API key)',
      operationId: 'scim_listUsers',
      tags: ['Scim'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScimUsersListResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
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
    describeRoute({
      description: 'Create a new user in the organization (requires organization-scoped API key)',
      operationId: 'scim_createUser',
      tags: ['Scim'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ScimUserSchema)) },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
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
    describeRoute({
      description: 'Get a specific user by ID (requires organization-scoped API key)',
      operationId: 'scim_getUser',
      tags: ['Scim'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ScimUserSchema)) },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/scim/Users/:userId',
    describeRoute({
      description:
        'Remove a user from the organization (requires organization-scoped API key). Note that this only removes the user from the organization but does not delete the user entity itself.',
      operationId: 'scim_deleteUser',
      tags: ['Scim'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmptyResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/score-configs',
    describeRoute({
      description: 'Get all score configs',
      operationId: 'scoreConfigs_get',
      tags: ['ScoreConfigs'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ScoreConfigsSchema)) },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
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
    describeRoute({
      description:
        'Create a score configuration (config). Score configs are used to define the structure of scores',
      operationId: 'scoreConfigs_create',
      tags: ['ScoreConfigs'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ScoreConfigSchema)) },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateScoreConfigRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/score-configs/:configId',
    describeRoute({
      description: 'Get a score config',
      operationId: 'scoreConfigs_get-by-id',
      tags: ['ScoreConfigs'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ScoreConfigSchema)) },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ configId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/score-configs/:configId',
    describeRoute({
      description: 'Update a score config',
      operationId: 'scoreConfigs_update',
      tags: ['ScoreConfigs'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ScoreConfigSchema)) },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ configId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateScoreConfigRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/scores',
    describeRoute({
      description:
        'Create scores asynchronously from a list of scores. Returns 202 if all scores are accepted, or 207 with accepted/rejected counts and error messages. Do not automatically retry a 207 batch. The generated reference shows only 200; the endpoint returns 202 or 207.',
      operationId: 'scores_create',
      tags: ['Scores'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateScoresResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateScoresRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/scores/:scoreId',
    describeRoute({
      description: 'Delete a score (supports both trace and session scores)',
      operationId: 'scores_delete',
      tags: ['Scores'],
      responses: {
        '204': { description: '' },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ scoreId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/v3/scores',
    describeRoute({
      description:
        'Get a list of scores with a polymorphic `value` field (v3).\n\nThe `value` field type depends on `dataType`:\n- `NUMERIC` → number\n- `BOOLEAN` → boolean\n- `CATEGORICAL`, `TEXT`, `CORRECTION` → string\n\nThe response always includes the core fields: id, projectId, name,\nvalue, dataType, source, timestamp, environment, createdAt, updatedAt.\n\nAdditional field groups can be requested via the `fields` parameter:\n- `details` — adds comment, configId, metadata\n- `subject` — adds the subject object describing the entity the score\n  is attached to: kind (trace, observation, session, or experiment),\n  id, and traceId for observation-level scores\n- `annotation` — adds authorUserId, queueId\n\nUnknown group names return HTTP 400.',
      operationId: 'scores_getMany',
      tags: ['Scores'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetScoresV3ResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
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
    describeRoute({
      description:
        'List skills with metadata and timestamps from their latest version, shared tags, and the version assigned to production when present.',
      operationId: 'skills_list',
      tags: ['Skills'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SkillMetaListResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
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
    describeRoute({
      description: 'Create skill version',
      operationId: 'skills_createVersion',
      tags: ['Skills'],
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SkillVersionSchema)) },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateSkillVersionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/skills/:skillName',
    describeRoute({
      description:
        "Resolve a skill's metadata and file manifest by version or label. Defaults to the production label. Set includeContent to return file contents inline, or use each file's sha256Hash with getFileContents.",
      operationId: 'skills_get',
      tags: ['Skills'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SkillVersionSchema)) },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ skillName: Schema.String }))),
    validator(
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
    describeRoute({
      description:
        'Replace the shared tags across all versions of a skill. An empty tags list clears all tags. Returns the latest skill version with the updated tags.',
      operationId: 'skills_update',
      tags: ['Skills'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SkillVersionSchema)) },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ skillName: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateSkillRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/skills/files/content',
    describeRoute({
      description: 'Read a batch of text contents by canonical base64-encoded SHA-256 hashes.',
      operationId: 'skills_getFileContents',
      tags: ['Skills'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SkillFileContentsResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ sha256Hashes: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/skills/:skillName/versions/:skillVersion',
    describeRoute({
      description:
        'Delete one immutable skill version. Unreferenced blobs are retained for asynchronous cleanup.',
      operationId: 'skills_deleteVersion',
      tags: ['Skills'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteSkillVersionResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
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
    describeRoute({
      description:
        'Replace the labels on a skill version and atomically move them from other versions.',
      operationId: 'skills_setLabels',
      tags: ['Skills'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SkillVersionSchema)) },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(UpdateSkillLabelsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/traces/:traceId',
    describeRoute({
      description: 'Delete a specific trace',
      operationId: 'trace_delete',
      tags: ['Trace'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteTraceResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ traceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/traces',
    describeRoute({
      description: 'Delete multiple traces',
      operationId: 'trace_deleteMultiple',
      tags: ['Trace'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteTraceResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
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
    describeRoute({
      description:
        "Unstable: the shape may change without notice.\n\nBillable units of the organization's projects, per UTC time bucket and\nproject. These are the numbers of the organization's Usage settings\ntab. Requires an organization-scoped API key.\n\nUnits are counted by ingestion time in `[fromTimestamp, toTimestamp)`\nas approximate distinct units per bucket (about 0.3% error on large\ncounts, small counts are exact). A unit counts once in every bucket it\nappears in, so the counts stay close to, but are not exactly, what is\nbilled. Deployments still in the v3 `legacy` write mode count the rows\nof the traces, observations and scores tables instead.\n\nBuckets start at UTC hour, day, Monday or month boundaries. The first\nand last bucket cover only the part inside the range, and a\n`toTimestamp` in the future is cut off at now. Buckets and projects\nwithout usage are left out, and so are deleted projects.",
      operationId: 'unstable_billableUnits_get',
      tags: ['UnstableBillableUnits'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstableBillableUnitsResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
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
    describeRoute({
      description:
        'List dashboard widgets in the project, ordered by most recently\nupdated first.\n\nResponses may include legacy `traces` widgets created before this\nAPI existed. New widgets cannot be created with `view: traces`.',
      operationId: 'unstable_dashboardWidgets_list',
      tags: ['UnstableDashboardWidgets'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstableDashboardWidgetListSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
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
    describeRoute({
      description:
        'Create a dashboard widget (a standalone chart definition you place on\nany dashboard).\n\nThis endpoint creates the widget only; place it on a dashboard via\n`POST /dashboards/{dashboardId}/placements`.\n\nSupported views are `observations`, `scores-numeric`, `scores-boolean`, `scores-categorical`, and `billable-units`.\nThe legacy `traces` view is not supported by this unstable API.\nWidgets are created as v2 internally.\n\n`chartConfig` is optional and defaults to the plain config for\n`chartType`; when `chartConfig.type` is given it must match\n`chartType`.\n\nUnstable API note:\n- This surface may evolve while dashboard/widget APIs are being finalized.',
      operationId: 'unstable_dashboardWidgets_create',
      tags: ['UnstableDashboardWidgets'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstableDashboardWidgetSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(UnstableCreateDashboardWidgetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/dashboard-widgets/:widgetId',
    describeRoute({
      description:
        'Get a dashboard widget by id.\n\nThe response may use `view: traces` for legacy widgets.',
      operationId: 'unstable_dashboardWidgets_get',
      tags: ['UnstableDashboardWidgets'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstableDashboardWidgetSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ widgetId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/unstable/dashboard-widgets/:widgetId',
    describeRoute({
      description:
        'Delete a dashboard widget.\n\nThe API returns `409` while the widget is still placed on a dashboard.\nRemove those placements first.',
      operationId: 'unstable_dashboardWidgets_delete',
      tags: ['UnstableDashboardWidgets'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnstableDeleteDashboardWidgetResponseSchema),
              ),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
        '409': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ widgetId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/unstable/dashboard-widgets/:widgetId',
    describeRoute({
      description:
        "Update a dashboard widget.\n\nAll fields are optional; at least one field is required.\nChanging `chartType` without sending `chartConfig` resets the config\nto the new chart type's defaults. When `chartConfig.type` is given\nit must match the widget's (possibly updated) `chartType`.\n\n`view` cannot be changed to the legacy `traces` value. Existing\n`traces` widgets may be updated on other fields.",
      operationId: 'unstable_dashboardWidgets_update',
      tags: ['UnstableDashboardWidgets'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstableDashboardWidgetSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ widgetId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UnstableUpdateDashboardWidgetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/dashboards',
    describeRoute({
      description: 'List dashboards in the project, ordered by most recently updated\nfirst.',
      operationId: 'unstable_dashboards_list',
      tags: ['UnstableDashboards'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstableDashboardListSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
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
    describeRoute({
      description: 'Create a dashboard.',
      operationId: 'unstable_dashboards_create',
      tags: ['UnstableDashboards'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstableDashboardSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(UnstableCreateDashboardRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/dashboards/:dashboardId',
    describeRoute({
      description: 'Get a dashboard by id.',
      operationId: 'unstable_dashboards_get',
      tags: ['UnstableDashboards'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstableDashboardSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ dashboardId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/unstable/dashboards/:dashboardId',
    describeRoute({
      description: 'Delete a dashboard.',
      operationId: 'unstable_dashboards_delete',
      tags: ['UnstableDashboards'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstableDeleteDashboardResponseSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ dashboardId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/unstable/dashboards/:dashboardId',
    describeRoute({
      description: "Update a dashboard's name, description, definition, or filters.",
      operationId: 'unstable_dashboards_update',
      tags: ['UnstableDashboards'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstableDashboardSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ dashboardId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UnstableUpdateDashboardRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/public/unstable/dashboards/:dashboardId/placements',
    describeRoute({
      description:
        'Add a placement to a dashboard grid (see `DashboardPlacement` for\ngrid semantics).\n\n`id` and the position fields are optional: when omitted, the\nplacement gets a server-generated id and is appended below all\nexisting tiles as a 6x6 tile. Returns the created placement.\n\nThe referenced widget must exist in the same project or be a\nLangfuse-managed widget. The API returns `409` if a placement with\nthe same `id` already exists on the dashboard.',
      operationId: 'unstable_dashboards_addPlacement',
      tags: ['UnstableDashboards'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstableDashboardPlacementSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
        '409': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ dashboardId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UnstableCreateDashboardPlacementRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/public/unstable/dashboards/:dashboardId/placements/:placementId',
    describeRoute({
      description:
        'Remove a placement from a dashboard grid without deleting the referenced widget.',
      operationId: 'unstable_dashboards_deletePlacement',
      tags: ['UnstableDashboards'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UnstableDeleteDashboardPlacementResponseSchema),
              ),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ dashboardId: Schema.String, placementId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/public/unstable/dashboards/:dashboardId/placements/:placementId',
    describeRoute({
      description:
        "Move or resize a placement. All fields are optional; at least one is\nrequired. Omitted fields keep their current value. The placement's\ncontent (widget/preset reference) and id cannot change — delete and\nre-add the placement to swap content. Returns the updated placement.",
      operationId: 'unstable_dashboards_updatePlacement',
      tags: ['UnstableDashboards'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstableDashboardPlacementSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ dashboardId: Schema.String, placementId: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UnstableUpdateDashboardPlacementRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/topic-facets',
    describeRoute({
      description:
        "Unstable: Topics is in public beta. The shape may change without notice.\n\nList the project's Topics facets. Only active facets (run by a Topics\nrule, or all facets if the project has no rule) are returned unless\n`filter` contains an `active` condition.\n\n`filter` is a JSON array of filter conditions combined with AND.\nString matching is case-insensitive. Columns: `id` (stringOptions),\n`name` (string, stringOptions), `description` (string), `isBuiltIn`\n(boolean), `active` (boolean).",
      operationId: 'unstable_topics_listFacets',
      tags: ['UnstableTopics'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstableTopicFacetListSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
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
    describeRoute({
      description:
        'Unstable: Topics is in public beta. The shape may change without notice.\n\nGet one Topics facet by id, including inactive facets.',
      operationId: 'unstable_topics_getFacet',
      tags: ['UnstableTopics'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstableTopicFacetSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ facetId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/topics',
    describeRoute({
      description:
        "Unstable: Topics is in public beta. The shape may change without notice.\n\nList the topics of each active facet's live map, with\nthe number of traces currently assigned to each topic in the window.\nRetired topics are not listed. `facets` holds per-facet trace counts\nby topic status.\n\nThe window applies to the trace start time. It defaults to the last\n7 days and can span at most 93 days.\n\n`filter` is a JSON array of filter conditions combined with AND.\nString matching is case-insensitive. Columns: `facetId`\n(stringOptions), `facetName` (string, stringOptions), `ruleId`\n(stringOptions), `stableId` (stringOptions), `name` (string, stringOptions).\nFacet and rule conditions also restrict `facets`.",
      operationId: 'unstable_topics_list',
      tags: ['UnstableTopics'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstableTopicListSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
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
    describeRoute({
      description:
        "Unstable: Topics is in public beta. The shape may change without notice.\n\nGet one topic of a facet's current map by its stable id. Retired\ntopics are not found.",
      operationId: 'unstable_topics_get',
      tags: ['UnstableTopics'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstableTopicWithStatusSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ topicStableId: Schema.String }))),
    validator(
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
    describeRoute({
      description:
        "Unstable: Topics is in public beta. The shape may change without notice.\n\nList the project's Topics rules. A rule selects traces with an\nobservation filter and a sampling rate, runs the facets in `facetIds`\nand keeps its own live topic map.\n\n`filter` is a JSON array of filter conditions combined with AND.\nString matching is case-insensitive. Columns: `id` (stringOptions),\n`name` (string, stringOptions).",
      operationId: 'unstable_topics_listRules',
      tags: ['UnstableTopics'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstableTopicRuleListSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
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
    describeRoute({
      description:
        'Unstable: Topics is in public beta. The shape may change without notice.\n\nGet one Topics rule by id.',
      operationId: 'unstable_topics_getRule',
      tags: ['UnstableTopics'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstableTopicRuleSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ruleId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/unstable/topic-summaries',
    describeRoute({
      description:
        'Unstable: Topics is in public beta. The shape may change without notice.\n\nList the current Topics summary per trace and facet: what the trace\nis about from the facet\'s perspective. Summaries are shared by all\nrules. A trace that was re-summarized lists only its latest summary.\n\nThe window applies to the trace start time. It defaults to the last\n7 days and can span at most 30 days, starting no earlier than the\nplan\'s data access window. Without `fromTimestamp` and `toTimestamp`,\na `traceId` `any of` filter reads the listed traces at their own start\ntime within the last 93 days. Rows are ordered by trace start time.\n\nEach request scans a bounded number of candidate rows. A page shorter\nthan `limit` (even an empty one) with a `meta.cursor` does not\nindicate completion; continue with the cursor until it is null.\n\nOnly active facets (attached to a Topics rule, or all facets if the\nproject has no rule) are read. Traces Topics never processed are not\nlisted.\n\n`filter` is a JSON array of filter conditions combined with AND, with\nat most 100 `traceId` values. Columns: `traceId`, `facetId`, `facetName`, `ruleId`, `environment`\n(stringOptions), `timestamp`, `createdAt` (datetime), `state`,\n`topicStableId`, `topicName` (stringOptions), `assignmentStatus`\n(stringOptions, `any of` only). An unknown `topicName` matches nothing under `any of`\nand is ignored under `none of`.\n\n`state` values: `complete` (summarized), `not_applicable` (the facet\ndoes not apply to the trace), `insufficient_input` (too little input\nto summarize), `empty_input` (no usable text in the trace),\n`input_too_large` (trace text exceeded the Topics input limit).\n`assignmentStatus` values: `assigned`, `outlier` (no\ntopic fits), `awaiting_map` (summarized, not yet assigned).\n\nCommon questions:\n- Summaries of specific traces: `traceId` `any of` the trace ids.\n- Summaries of a topic\'s traces: `topicStableId` or `topicName`.\n- Traces without a topic yet: `assignmentStatus` `any of` `["awaiting_map", "outlier"]`.',
      operationId: 'unstable_topics_listSummaries',
      tags: ['UnstableTopics'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstableTopicSummaryListSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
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
    describeRoute({
      description:
        "Unstable: Topics is in public beta. The shape may change without notice.\n\nList the current topic per trace, facet and rule on each rule's live\nmap: `assigned` with its topic, or `outlier` when no topic fits.\nSummarized traces that are not assigned yet are not listed; find\nthem through `GET /topic-summaries` with `assignmentStatus`.\n\nThe window applies to the trace start time. It defaults to the last\n7 days and can span at most 30 days, starting no earlier than the\nplan's data access window. Without `fromTimestamp` and `toTimestamp`,\na `traceId` `any of` filter reads the listed traces at their own start\ntime within the last 93 days. Rows are ordered by trace start time.\n\nEach request scans a bounded number of candidate rows. A page shorter\nthan `limit` (even an empty one) with a `meta.cursor` does not\nindicate completion; continue with the cursor until it is null.\n\nOnly active facets (attached to a Topics rule, or all facets if the\nproject has no rule) are read. Traces Topics never processed are not\nlisted.\n\n`filter` is a JSON array of filter conditions combined with AND, with\nat most 100 `traceId` values. Columns: `traceId`, `facetId`, `facetName`, `ruleId`, `environment`,\n`topicStableId`, `topicName` (stringOptions), `status` (stringOptions,\n`any of` only: `assigned`, `outlier`), `timestamp`, `createdAt` (datetime). An\nunknown `topicName` matches nothing under `any of` and is ignored\nunder `none of`.\n\nCommon questions:\n- Topics of specific traces: `traceId` `any of` the trace ids.\n- Traces in a topic: `topicStableId` or `topicName`.",
      operationId: 'unstable_topics_listAssignments',
      tags: ['UnstableTopics'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstableTopicAssignmentListSchema)),
            },
          },
        },
        '400': { description: '', content: { 'application/json': { schema: {} } } },
        '401': { description: '', content: { 'application/json': { schema: {} } } },
        '403': { description: '', content: { 'application/json': { schema: {} } } },
        '404': { description: '', content: { 'application/json': { schema: {} } } },
        '405': { description: '', content: { 'application/json': { schema: {} } } },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnstablePublicApiErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }],
    }),
    validator(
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
