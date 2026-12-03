import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AnnotationQueueItemSchema,
  AnnotationQueueObjectTypeSchema,
  AnnotationQueueSchema,
  AnnotationQueueStatusSchema,
  ApiKeyDeletionResponseSchema,
  ApiKeyListSchema,
  ApiKeyResponseSchema,
  BlobStorageIntegrationDeletionResponseSchema,
  BlobStorageIntegrationResponseSchema,
  BlobStorageIntegrationStatusResponseSchema,
  BlobStorageIntegrationsResponseSchema,
  CommentSchema,
  ConfigCategorySchema,
  CreateAnnotationQueueAssignmentResponseSchema,
  CreateAnnotationQueueRequestSchema,
  CreateBlobStorageIntegrationRequestSchema,
  CreateCommentRequestSchema,
  CreateCommentResponseSchema,
  CreateDatasetItemRequestSchema,
  CreateDatasetRequestSchema,
  CreateEvaluationRuleRequestSchema,
  CreateEvaluatorRequestSchema,
  CreateModelRequestSchema,
  CreatePromptRequestSchema,
  CreateScoreConfigRequestSchema,
  CreateScoresRequestSchema,
  CreateScoresResponseSchema,
  CreateSkillVersionRequestSchema,
  DatasetItemSchema,
  DatasetSchema,
  DeleteAnnotationQueueAssignmentResponseSchema,
  DeleteAnnotationQueueItemResponseSchema,
  DeleteDatasetItemResponseSchema,
  DeleteLlmConnectionResponseSchema,
  DeleteMembershipRequestSchema,
  DeleteOrganizationModelResponseSchema,
  DeleteSkillVersionResponseSchema,
  DeleteTraceResponseSchema,
  DeletedEvaluationRuleSchema,
  DeletedEvaluatorSchema,
  EmptyResponseSchema,
  EvaluationRuleEvaluatorAssignmentInputSchema,
  EvaluationRuleFilterSchema,
  EvaluationRuleSchema,
  EvaluationRulesPageSchema,
  EvaluatorSchema,
  EvaluatorVersionsPageSchema,
  EvaluatorsPageSchema,
  ExperimentItemsResponseSchema,
  ExperimentsResponseSchema,
  GetCommentsResponseSchema,
  GetMediaResponseSchema,
  GetMediaUploadUrlRequestSchema,
  GetMediaUploadUrlResponseSchema,
  GetScoresV3ResponseSchema,
  HealthResponseSchema,
  LlmConnectionSchema,
  MembershipDeletionResponseSchema,
  MembershipRequestSchema,
  MembershipResponseSchema,
  MembershipRoleSchema,
  MembershipsResponseSchema,
  MetricsV2ResponseSchema,
  ModelSchema,
  ModelTokenizerIdSchema,
  ModelUsageUnitSchema,
  ObservationLevelSchema,
  ObservationsV2ResponseSchema,
  OrganizationApiKeysResponseSchema,
  OrganizationModelSchema,
  OrganizationModelScopeFilterSchema,
  OrganizationProjectsResponseSchema,
  OtelResourceSpanSchema,
  OtelTraceResponseSchema,
  PaginatedAnnotationQueueItemsSchema,
  PaginatedAnnotationQueuesSchema,
  PaginatedDatasetItemsSchema,
  PaginatedDatasetsSchema,
  PaginatedLlmConnectionsSchema,
  PaginatedModelsSchema,
  PaginatedOrganizationModelsSchema,
  PricingTierInputSchema,
  ProjectDeletionResponseSchema,
  ProjectSchema,
  ProjectsSchema,
  PromptMetaListResponseSchema,
  PromptMetaListV3ResponseSchema,
  PromptSchema,
  ResourceTypesResponseSchema,
  SchemasResponseSchema,
  ScimEmailSchema,
  ScimNameSchema,
  ScimUserSchema,
  ScimUsersListResponseSchema,
  ScoreConfigSchema,
  ScoreConfigsSchema,
  ServiceProviderConfigSchema,
  SkillFileContentsResponseSchema,
  SkillMetaListResponseSchema,
  SkillVersionSchema,
  SubmitFeedbackRequestSchema,
  SubmitFeedbackResponseSchema,
  UnstableBillableUnitsGranularitySchema,
  UnstableBillableUnitsResponseSchema,
  UnstableCreateDashboardPlacementRequestSchema,
  UnstableCreateDashboardRequestSchema,
  UnstableCreateDashboardWidgetRequestSchema,
  UnstableDashboardDefinitionSchema,
  UnstableDashboardListSchema,
  UnstableDashboardPlacementSchema,
  UnstableDashboardSchema,
  UnstableDashboardWidgetChartConfigInputSchema,
  UnstableDashboardWidgetChartTypeSchema,
  UnstableDashboardWidgetDimensionSchema,
  UnstableDashboardWidgetFilterSchema,
  UnstableDashboardWidgetListSchema,
  UnstableDashboardWidgetMetricSchema,
  UnstableDashboardWidgetSchema,
  UnstableDashboardWidgetViewSchema,
  UnstableDeleteDashboardPlacementResponseSchema,
  UnstableDeleteDashboardResponseSchema,
  UnstableDeleteDashboardWidgetResponseSchema,
  UnstableTopicAssignmentListSchema,
  UnstableTopicFacetListSchema,
  UnstableTopicFacetSchema,
  UnstableTopicListSchema,
  UnstableTopicResultsOrderBySchema,
  UnstableTopicRuleListSchema,
  UnstableTopicRuleSchema,
  UnstableTopicSummaryListSchema,
  UnstableTopicWithStatusSchema,
  UnstableTopicsOrderBySchema,
  UpdateEvaluatorRequestSchema,
  UpsertLlmConnectionRequestSchema,
  UpsertOrganizationModelRequestSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiPublicAnnotationQueues: t.procedure
    .input(type({ 'page?': 'number.integer | null', 'limit?': 'number.integer | null' }))
    .output(PaginatedAnnotationQueuesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicAnnotationQueues: t.procedure
    .input(CreateAnnotationQueueRequestSchema)
    .output(AnnotationQueueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicAnnotationQueuesQueueId: t.procedure
    .input(type({ queueId: 'string' }))
    .output(AnnotationQueueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicAnnotationQueuesQueueIdItems: t.procedure
    .input(
      type({
        queueId: 'string',
        'status?': type(AnnotationQueueStatusSchema).or('null'),
        'page?': 'number.integer | null',
        'limit?': 'number.integer | null',
      }),
    )
    .output(PaginatedAnnotationQueueItemsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicAnnotationQueuesQueueIdItems: t.procedure
    .input(
      type({
        queueId: 'string',
        objectId: 'string',
        objectType: AnnotationQueueObjectTypeSchema,
        'status?': type(AnnotationQueueStatusSchema)
          .or('null')
          .describe('Defaults to PENDING for new queue items'),
      }),
    )
    .output(AnnotationQueueItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicAnnotationQueuesQueueIdItemsItemId: t.procedure
    .input(type({ queueId: 'string', itemId: 'string' }))
    .output(AnnotationQueueItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicAnnotationQueuesQueueIdItemsItemId: t.procedure
    .input(type({ queueId: 'string', itemId: 'string' }))
    .output(DeleteAnnotationQueueItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicAnnotationQueuesQueueIdItemsItemId: t.procedure
    .input(
      type({
        queueId: 'string',
        itemId: 'string',
        'status?': type(AnnotationQueueStatusSchema).or('null'),
      }),
    )
    .output(AnnotationQueueItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicAnnotationQueuesQueueIdAssignments: t.procedure
    .input(type({ queueId: 'string', userId: 'string' }))
    .output(CreateAnnotationQueueAssignmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicAnnotationQueuesQueueIdAssignments: t.procedure
    .input(type({ queueId: 'string', userId: 'string' }))
    .output(DeleteAnnotationQueueAssignmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicIntegrationsBlobStorage: t.procedure
    .output(BlobStorageIntegrationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPublicIntegrationsBlobStorage: t.procedure
    .input(CreateBlobStorageIntegrationRequestSchema)
    .output(BlobStorageIntegrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicIntegrationsBlobStorageId: t.procedure
    .input(type({ id: 'string' }))
    .output(BlobStorageIntegrationStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicIntegrationsBlobStorageId: t.procedure
    .input(type({ id: 'string' }))
    .output(BlobStorageIntegrationDeletionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicComments: t.procedure
    .input(
      type({
        'page?': 'number.integer | null',
        'limit?': 'number.integer | null',
        'objectType?': 'string | null',
        'objectId?': 'string | null',
        'authorUserId?': 'string | null',
      }),
    )
    .output(GetCommentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicComments: t.procedure
    .input(CreateCommentRequestSchema)
    .output(CreateCommentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicCommentsCommentId: t.procedure
    .input(type({ commentId: 'string' }))
    .output(CommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicDatasetItems: t.procedure
    .input(
      type({
        'datasetName?': 'string | null',
        'sourceTraceId?': 'string | null',
        'sourceObservationId?': 'string | null',
        'version?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'page?': 'number.integer | null',
        'limit?': 'number.integer | null',
      }),
    )
    .output(PaginatedDatasetItemsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicDatasetItems: t.procedure
    .input(CreateDatasetItemRequestSchema)
    .output(DatasetItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicDatasetItemsId: t.procedure
    .input(type({ id: 'string' }))
    .output(DatasetItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicDatasetItemsId: t.procedure
    .input(type({ id: 'string' }))
    .output(DeleteDatasetItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV2Datasets: t.procedure
    .input(type({ 'page?': 'number.integer | null', 'limit?': 'number.integer | null' }))
    .output(PaginatedDatasetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicV2Datasets: t.procedure
    .input(CreateDatasetRequestSchema)
    .output(DatasetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV2DatasetsDatasetName: t.procedure
    .input(type({ datasetName: 'string' }))
    .output(DatasetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV2EvaluationRules: t.procedure
    .input(type({ 'limit?': 'number.integer | null', 'cursor?': 'string | null' }))
    .output(EvaluationRulesPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicV2EvaluationRules: t.procedure
    .input(CreateEvaluationRuleRequestSchema)
    .output(EvaluationRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV2EvaluationRulesEvaluationRuleId: t.procedure
    .input(type({ evaluationRuleId: 'string' }))
    .output(EvaluationRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicV2EvaluationRulesEvaluationRuleId: t.procedure
    .input(type({ evaluationRuleId: 'string' }))
    .output(DeletedEvaluationRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicV2EvaluationRulesEvaluationRuleId: t.procedure
    .input(
      type({
        evaluationRuleId: 'string',
        'name?': type('string | null').describe('New human-readable rule name.'),
        'enabled?': type('boolean | null').describe('New desired live-execution state.'),
        'sampling?': type('number | null').describe(
          'New fraction of matching observations to evaluate. Omit to keep the current value.',
        ),
        'filter?': type(type(EvaluationRuleFilterSchema).array())
          .or('null')
          .describe(
            'Complete replacement filter list. An empty list matches every incoming observation.',
          ),
        'evaluatorAssignments?': type(type(EvaluationRuleEvaluatorAssignmentInputSchema).array())
          .or('null')
          .describe('Complete replacement assignment list. An empty list disables the rule.'),
      }),
    )
    .output(EvaluationRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV2Evaluators: t.procedure
    .input(type({ 'limit?': 'number.integer | null', 'cursor?': 'string | null' }))
    .output(EvaluatorsPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicV2Evaluators: t.procedure
    .input(CreateEvaluatorRequestSchema)
    .output(EvaluatorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV2EvaluatorsEvaluatorId: t.procedure
    .input(type({ evaluatorId: 'string' }))
    .output(EvaluatorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicV2EvaluatorsEvaluatorId: t.procedure
    .input(type({ evaluatorId: 'string' }))
    .output(DeletedEvaluatorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicV2EvaluatorsEvaluatorId: t.procedure
    .input(type({ evaluatorId: 'string', body: UpdateEvaluatorRequestSchema }))
    .output(EvaluatorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV2EvaluatorsEvaluatorIdVersions: t.procedure
    .input(
      type({
        evaluatorId: 'string',
        'limit?': 'number.integer | null',
        'cursor?': 'string | null',
      }),
    )
    .output(EvaluatorVersionsPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicExperiments: t.procedure
    .input(
      type({
        'fields?': 'string | null',
        'limit?': 'number.integer | null',
        'scoreLimit?': 'number.integer | null',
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
    )
    .output(ExperimentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicExperimentItems: t.procedure
    .input(
      type({
        'fields?': 'string | null',
        'limit?': 'number.integer | null',
        'scoreLimit?': 'number.integer | null',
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
    )
    .output(ExperimentItemsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicFeedback: t.procedure
    .input(SubmitFeedbackRequestSchema)
    .output(SubmitFeedbackResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicHealth: t.procedure.output(HealthResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPublicLlmConnections: t.procedure
    .input(type({ 'page?': 'number.integer | null', 'limit?': 'number.integer | null' }))
    .output(PaginatedLlmConnectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPublicLlmConnections: t.procedure
    .input(UpsertLlmConnectionRequestSchema)
    .output(LlmConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicLlmConnectionsId: t.procedure
    .input(type({ id: 'string' }))
    .output(DeleteLlmConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicOrganizationsLlmConnections: t.procedure
    .input(type({ 'page?': 'number.integer | null', 'limit?': 'number.integer | null' }))
    .output(PaginatedLlmConnectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPublicOrganizationsLlmConnections: t.procedure
    .input(UpsertLlmConnectionRequestSchema)
    .output(LlmConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicOrganizationsLlmConnectionsId: t.procedure
    .input(type({ id: 'string' }))
    .output(DeleteLlmConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicMediaMediaId: t.procedure
    .input(type({ mediaId: 'string' }))
    .output(GetMediaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicMediaMediaId: t.procedure
    .input(
      type({
        mediaId: 'string',
        uploadedAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time when the media record was uploaded'),
        uploadHttpStatus: type('number.integer').describe('The HTTP status code of the upload'),
        'uploadHttpError?': type('string | null').describe('The HTTP error message of the upload'),
        'uploadTimeMs?': type('number.integer | null').describe(
          'The time in milliseconds it took to upload the media record',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicMedia: t.procedure
    .input(GetMediaUploadUrlRequestSchema)
    .output(GetMediaUploadUrlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV2Metrics: t.procedure
    .input(type({ query: 'string' }))
    .output(MetricsV2ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicModels: t.procedure
    .input(type({ 'page?': 'number.integer | null', 'limit?': 'number.integer | null' }))
    .output(PaginatedModelsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicModels: t.procedure
    .input(CreateModelRequestSchema)
    .output(ModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicModelsId: t.procedure
    .input(type({ id: 'string' }))
    .output(ModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPublicModelsId: t.procedure
    .input(
      type({
        id: 'string',
        modelName: type('string').describe(
          'Name of the model definition. If multiple with the same name exist, they are applied in the following order: (1) custom over built-in, (2) newest according to startTime where model.startTime<observation.startTime',
        ),
        matchPattern: type('string').describe(
          'Regex pattern which matches this model definition to generation.model. Useful in case of fine-tuned models. If you want to exact match, use `(?i)^modelname$`',
        ),
        'startDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Apply only to generations which are newer than this ISO date.'),
        unit: ModelUsageUnitSchema.describe('Unit used by this model.'),
        'inputPrice?': type('number | null').describe(
          "Deprecated. Use 'pricingTiers' instead. Price (USD) per input unit. Creates a default tier if pricingTiers not provided.",
        ),
        'outputPrice?': type('number | null').describe(
          "Deprecated. Use 'pricingTiers' instead. Price (USD) per output unit. Creates a default tier if pricingTiers not provided.",
        ),
        'totalPrice?': type('number | null').describe(
          "Deprecated. Use 'pricingTiers' instead. Price (USD) per total units. Cannot be set if input or output price is set. Creates a default tier if pricingTiers not provided.",
        ),
        'pricingTiers?': type(type(PricingTierInputSchema).array())
          .or('null')
          .describe(
            'Optional. Array of pricing tiers for this model.\n\nUse pricing tiers for all models - both those with threshold-based pricing variations and those with simple flat pricing:\n\n- For models with standard flat pricing: Create a single default tier with your prices\n  (e.g., one tier with isDefault=true, priority=0, conditions=[], and your standard prices)\n\n- For models with threshold-based pricing: Create a default tier plus additional conditional tiers\n  (e.g., default tier for standard usage + high-volume tier for usage above certain thresholds)\n\nRequirements:\n- Cannot be provided with flat prices (inputPrice/outputPrice/totalPrice) - use one approach or the other\n- Must include exactly one default tier with isDefault=true, priority=0, and conditions=[]\n- All tier names and priorities must be unique within the model\n- Each tier must define at least one price\n\nIf omitted, you must provide flat prices instead (inputPrice/outputPrice/totalPrice),\nwhich will automatically create a single default tier named "Standard".',
          ),
        'tokenizerId?': type(ModelTokenizerIdSchema)
          .or('null')
          .describe(
            'Legacy tokenizer identifier retained for API compatibility. Ingestion no longer uses it to infer observation usage.',
          ),
        'tokenizerConfig?': type('unknown | null').describe(
          'Legacy tokenizer configuration retained for API compatibility. Ingestion no longer uses it to infer observation usage.',
        ),
      }),
    )
    .output(ModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicModelsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPublicV2Observations: t.procedure
    .input(
      type({
        'fields?': 'string | null',
        'expandMetadata?': 'string | null',
        'limit?': 'number.integer | null',
        'cursor?': 'string | null',
        'parseIoAsJson?': 'boolean | null',
        'name?': 'string | null',
        'userId?': 'string | null',
        'sessionId?': 'string | null',
        'type?': 'string | null',
        'traceId?': 'string | null',
        'level?': type(ObservationLevelSchema).or('null'),
        'parentObservationId?': 'string | null',
        'isRootObservation?': 'boolean | null',
        'environment?': type('string | null').array(),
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
    )
    .output(ObservationsV2ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicOtelV1Traces: t.procedure
    .input(
      type({
        resourceSpans: type(OtelResourceSpanSchema)
          .array()
          .describe(
            'Array of resource spans containing trace data as defined in the OTLP specification',
          ),
      }),
    )
    .output(OtelTraceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicOrganizationsModels: t.procedure
    .input(
      type({
        'page?': 'number.integer | null',
        'limit?': 'number.integer | null',
        'scope?': type(OrganizationModelScopeFilterSchema).or('null'),
        'search?': 'string | null',
      }),
    )
    .output(PaginatedOrganizationModelsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPublicOrganizationsModels: t.procedure
    .input(UpsertOrganizationModelRequestSchema)
    .output(OrganizationModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicOrganizationsModelsId: t.procedure
    .input(type({ id: 'string' }))
    .output(OrganizationModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicOrganizationsModelsId: t.procedure
    .input(type({ id: 'string' }))
    .output(DeleteOrganizationModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicOrganizationsMemberships: t.procedure.output(MembershipsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiPublicOrganizationsMemberships: t.procedure
    .input(MembershipRequestSchema)
    .output(MembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicOrganizationsMemberships: t.procedure
    .input(DeleteMembershipRequestSchema)
    .output(MembershipDeletionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicProjectsProjectIdMemberships: t.procedure
    .input(type({ projectId: 'string' }))
    .output(MembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPublicProjectsProjectIdMemberships: t.procedure
    .input(type({ projectId: 'string', userId: 'string', role: MembershipRoleSchema }))
    .output(MembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicProjectsProjectIdMemberships: t.procedure
    .input(type({ projectId: 'string', userId: 'string' }))
    .output(MembershipDeletionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicOrganizationsProjects: t.procedure
    .output(OrganizationProjectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicOrganizationsApiKeys: t.procedure
    .output(OrganizationApiKeysResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicProjects: t.procedure.output(ProjectsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiPublicProjects: t.procedure
    .input(
      type({
        name: 'string',
        'metadata?': type('unknown | null').describe('Optional metadata for the project'),
        retention: type('number.integer').describe(
          'Number of days to retain data. Must be 0 or at least 3 days. Requires data-retention entitlement for non-zero values. Optional.',
        ),
      }),
    )
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPublicProjectsProjectId: t.procedure
    .input(
      type({
        projectId: 'string',
        name: 'string',
        'metadata?': type('unknown | null').describe('Optional metadata for the project'),
        'retention?': type('number.integer | null').describe(
          'Number of days to retain data.\nMust be 0 or at least 3 days.\nRequires data-retention entitlement for non-zero values.\nOptional. Will retain existing retention setting if omitted.',
        ),
      }),
    )
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicProjectsProjectId: t.procedure
    .input(type({ projectId: 'string' }))
    .output(ProjectDeletionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicProjectsProjectIdApiKeys: t.procedure
    .input(type({ projectId: 'string' }))
    .output(ApiKeyListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicProjectsProjectIdApiKeys: t.procedure
    .input(
      type({
        projectId: 'string',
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
    )
    .output(ApiKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicProjectsProjectIdApiKeysApiKeyId: t.procedure
    .input(type({ projectId: 'string', apiKeyId: 'string' }))
    .output(ApiKeyDeletionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicV2PromptsNameVersionsVersion: t.procedure
    .input(
      type({
        name: 'string',
        version: 'number.integer',
        'newLabels?': type('string[] | null').describe(
          'New labels for the prompt version. Labels are unique across versions. The "latest" label is reserved and managed by Langfuse.',
        ),
        'removeLabels?': type('string[] | null').describe(
          'Labels to remove from the prompt version. The "latest" label is reserved and managed by Langfuse.',
        ),
      }),
    )
    .output(PromptSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV2PromptsPromptName: t.procedure
    .input(
      type({
        promptName: 'string',
        'version?': 'number.integer | null',
        'label?': 'string | null',
        'resolve?': 'boolean | null',
      }),
    )
    .output(PromptSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicV2PromptsPromptName: t.procedure
    .input(
      type({
        promptName: 'string',
        'label?': 'string | null',
        'version?': 'number.integer | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV3Prompts: t.procedure
    .input(
      type({
        'name?': 'string | null',
        'label?': 'string | null',
        'tag?': 'string | null',
        'version?': 'number.integer | null',
        'cursor?': 'string | null',
        'limit?': 'number.integer | null',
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
    )
    .output(PromptMetaListV3ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicV2Prompts: t.procedure
    .input(
      type({
        'name?': 'string | null',
        'label?': 'string | null',
        'tag?': 'string | null',
        'page?': 'number.integer | null',
        'limit?': 'number.integer | null',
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
    )
    .output(PromptMetaListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicV2Prompts: t.procedure
    .input(CreatePromptRequestSchema)
    .output(PromptSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicScimServiceProviderConfig: t.procedure
    .output(ServiceProviderConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicScimResourceTypes: t.procedure.output(ResourceTypesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPublicScimSchemas: t.procedure.output(SchemasResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPublicScimUsers: t.procedure
    .input(
      type({
        'filter?': 'string | null',
        'startIndex?': 'number.integer | null',
        'count?': 'number.integer | null',
      }),
    )
    .output(ScimUsersListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicScimUsers: t.procedure
    .input(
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
    )
    .output(ScimUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicScimUsersUserId: t.procedure
    .input(type({ userId: 'string' }))
    .output(ScimUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicScimUsersUserId: t.procedure
    .input(type({ userId: 'string' }))
    .output(EmptyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicScoreConfigs: t.procedure
    .input(type({ 'page?': 'number.integer | null', 'limit?': 'number.integer | null' }))
    .output(ScoreConfigsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicScoreConfigs: t.procedure
    .input(CreateScoreConfigRequestSchema)
    .output(ScoreConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicScoreConfigsConfigId: t.procedure
    .input(type({ configId: 'string' }))
    .output(ScoreConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicScoreConfigsConfigId: t.procedure
    .input(
      type({
        configId: 'string',
        'isArchived?': type('boolean | null').describe(
          'The status of the score config showing if it is archived or not',
        ),
        'name?': type('string | null').describe(
          'Name of the score config. Max 80 characters. Only letters, numbers, underscores, spaces, periods, parentheses, and hyphens are allowed.',
        ),
        'categories?': type(type(ConfigCategorySchema).array())
          .or('null')
          .describe(
            'Configure custom categories for categorical scores. Pass a list of objects with `label` and `value` properties. Categories are autogenerated for boolean configs and cannot be passed',
          ),
        'minValue?': type('number | null').describe(
          'Configure a minimum value for numerical scores. If not set, the minimum value defaults to -∞',
        ),
        'maxValue?': type('number | null').describe(
          'Configure a maximum value for numerical scores. If not set, the maximum value defaults to +∞',
        ),
        'description?': type('string | null').describe(
          'Description is shown across the Langfuse UI and can be used to e.g. explain the config categories in detail, why a numeric range was set, or provide additional context on config name or usage',
        ),
      }),
    )
    .output(ScoreConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicScores: t.procedure
    .input(CreateScoresRequestSchema)
    .output(CreateScoresResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicScoresScoreId: t.procedure.input(type({ scoreId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPublicV3Scores: t.procedure
    .input(
      type({
        'limit?': 'number.integer | null',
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
        'valueMin?': 'number | null',
        'valueMax?': 'number | null',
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
    )
    .output(GetScoresV3ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicSkills: t.procedure
    .input(
      type({
        'name?': 'string | null',
        'search?': 'string | null',
        'tag?': 'string | null',
        'page?': 'number.integer | null',
        'limit?': 'number.integer | null',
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
    )
    .output(SkillMetaListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicSkills: t.procedure
    .input(CreateSkillVersionRequestSchema)
    .output(SkillVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicSkillsSkillName: t.procedure
    .input(
      type({
        skillName: 'string',
        'version?': 'number.integer | null',
        'label?': 'string | null',
        'includeContent?': 'boolean | null',
      }),
    )
    .output(SkillVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicSkillsSkillName: t.procedure
    .input(
      type({
        skillName: 'string',
        tags: type('string[]').describe(
          'The complete set of tags to apply to every version of the skill. Pass an empty list to clear all tags.',
        ),
      }),
    )
    .output(SkillVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicSkillsFilesContent: t.procedure
    .input(type({ sha256Hashes: 'string' }))
    .output(SkillFileContentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicSkillsSkillNameVersionsSkillVersion: t.procedure
    .input(type({ skillName: 'string', skillVersion: 'number.integer' }))
    .output(DeleteSkillVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicSkillsSkillNameVersionsSkillVersion: t.procedure
    .input(type({ skillName: 'string', skillVersion: 'number.integer', labels: 'string[]' }))
    .output(SkillVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicTracesTraceId: t.procedure
    .input(type({ traceId: 'string' }))
    .output(DeleteTraceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicTraces: t.procedure
    .input(type({ traceIds: type('string[]').describe('List of trace IDs to delete') }))
    .output(DeleteTraceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableOrganizationsBillableUnits: t.procedure
    .input(
      type({
        fromTimestamp: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        toTimestamp: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'granularity?': type(UnstableBillableUnitsGranularitySchema).or('null'),
      }),
    )
    .output(UnstableBillableUnitsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableDashboardWidgets: t.procedure
    .input(type({ 'page?': 'number.integer | null', 'limit?': 'number.integer | null' }))
    .output(UnstableDashboardWidgetListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicUnstableDashboardWidgets: t.procedure
    .input(UnstableCreateDashboardWidgetRequestSchema)
    .output(UnstableDashboardWidgetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableDashboardWidgetsWidgetId: t.procedure
    .input(type({ widgetId: 'string' }))
    .output(UnstableDashboardWidgetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicUnstableDashboardWidgetsWidgetId: t.procedure
    .input(type({ widgetId: 'string' }))
    .output(UnstableDeleteDashboardWidgetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicUnstableDashboardWidgetsWidgetId: t.procedure
    .input(
      type({
        widgetId: 'string',
        'name?': 'string | null',
        'description?': 'string | null',
        'view?': type(UnstableDashboardWidgetViewSchema).or('null'),
        'dimensions?': type(type(UnstableDashboardWidgetDimensionSchema).array()).or('null'),
        'metrics?': type(type(UnstableDashboardWidgetMetricSchema).array()).or('null'),
        'filters?': type(type(UnstableDashboardWidgetFilterSchema).array()).or('null'),
        'chartType?': type(UnstableDashboardWidgetChartTypeSchema).or('null'),
        'chartConfig?': type(UnstableDashboardWidgetChartConfigInputSchema).or('null'),
      }),
    )
    .output(UnstableDashboardWidgetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableDashboards: t.procedure
    .input(type({ 'page?': 'number.integer | null', 'limit?': 'number.integer | null' }))
    .output(UnstableDashboardListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicUnstableDashboards: t.procedure
    .input(UnstableCreateDashboardRequestSchema)
    .output(UnstableDashboardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableDashboardsDashboardId: t.procedure
    .input(type({ dashboardId: 'string' }))
    .output(UnstableDashboardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicUnstableDashboardsDashboardId: t.procedure
    .input(type({ dashboardId: 'string' }))
    .output(UnstableDeleteDashboardResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicUnstableDashboardsDashboardId: t.procedure
    .input(
      type({
        dashboardId: 'string',
        'name?': 'string | null',
        'description?': 'string | null',
        'definition?': type(UnstableDashboardDefinitionSchema).or('null'),
        'filters?': type(type(UnstableDashboardWidgetFilterSchema).array()).or('null'),
      }),
    )
    .output(UnstableDashboardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPublicUnstableDashboardsDashboardIdPlacements: t.procedure
    .input(type({ dashboardId: 'string', body: UnstableCreateDashboardPlacementRequestSchema }))
    .output(UnstableDashboardPlacementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPublicUnstableDashboardsDashboardIdPlacementsPlacementId: t.procedure
    .input(type({ dashboardId: 'string', placementId: 'string' }))
    .output(UnstableDeleteDashboardPlacementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPublicUnstableDashboardsDashboardIdPlacementsPlacementId: t.procedure
    .input(
      type({
        dashboardId: 'string',
        placementId: 'string',
        'x?': type('number.integer | null').describe('Grid column (12-column grid).'),
        'y?': type('number.integer | null').describe('Grid row.'),
        'width?': type('number.integer | null').describe('Width in grid columns.'),
        'height?': type('number.integer | null').describe('Height in grid rows.'),
      }),
    )
    .output(UnstableDashboardPlacementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableTopicFacets: t.procedure
    .input(
      type({
        'filter?': 'string | null',
        'page?': 'number.integer | null',
        'limit?': 'number.integer | null',
      }),
    )
    .output(UnstableTopicFacetListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableTopicFacetsFacetId: t.procedure
    .input(type({ facetId: 'string' }))
    .output(UnstableTopicFacetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableTopics: t.procedure
    .input(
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
        'orderBy?': type(UnstableTopicsOrderBySchema).or('null'),
        'page?': 'number.integer | null',
        'limit?': 'number.integer | null',
      }),
    )
    .output(UnstableTopicListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableTopicsTopicStableId: t.procedure
    .input(
      type({
        topicStableId: 'string',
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
    )
    .output(UnstableTopicWithStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableTopicRules: t.procedure
    .input(
      type({
        'filter?': 'string | null',
        'page?': 'number.integer | null',
        'limit?': 'number.integer | null',
      }),
    )
    .output(UnstableTopicRuleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableTopicRulesRuleId: t.procedure
    .input(type({ ruleId: 'string' }))
    .output(UnstableTopicRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableTopicSummaries: t.procedure
    .input(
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
        'truncateSummaries?': 'boolean | null',
        'orderBy?': type(UnstableTopicResultsOrderBySchema).or('null'),
        'limit?': 'number.integer | null',
        'cursor?': 'string | null',
      }),
    )
    .output(UnstableTopicSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicUnstableTopicAssignments: t.procedure
    .input(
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
        'orderBy?': type(UnstableTopicResultsOrderBySchema).or('null'),
        'limit?': 'number.integer | null',
        'cursor?': 'string | null',
      }),
    )
    .output(UnstableTopicAssignmentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
