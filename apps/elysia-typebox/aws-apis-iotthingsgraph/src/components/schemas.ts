import { t } from 'elysia'

export const AssociateEntityToThingResponseSchema = t.Object({})

export const ThingNameSchema = t.String({
  pattern: '[a-zA-Z0-9:_-]+',
  minLength: 1,
  maxLength: 128,
})

export const UrnSchema = t.String({
  pattern:
    '^urn:tdm:(([a-z]{2}-(gov-)?[a-z]{4,9}-[0-9]{1,3}/[0-9]+/)*[\\p{Alnum}_]+(/[\\p{Alnum}_]+)*):([\\p{Alpha}]*):([\\p{Alnum}_]+(/[\\p{Alnum}_]+)*)$',
  maxLength: 160,
})

export const VersionSchema = t.Integer({ maximum: 9007199254740991 })

export const AssociateEntityToThingRequestSchema = t.Object(
  {
    thingName: t.Intersect([ThingNameSchema, t.Unknown()]),
    entityId: t.Intersect([UrnSchema, t.Unknown()]),
    namespaceVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  },
  { title: 'AssociateEntityToThingRequest' },
)

export const InvalidRequestExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const InternalFailureExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const ArnSchema = t.String()

export const TimestampSchema = t.Date()

export const FlowTemplateSummarySchema = t.Object(
  {
    id: t.Optional(t.Intersect([UrnSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    revisionNumber: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'An object that contains summary information about a workflow.' },
)

export const CreateFlowTemplateResponseSchema = t.Object({
  summary: t.Optional(t.Intersect([FlowTemplateSummarySchema, t.Unknown()])),
})

export const DefinitionLanguageSchema = t.Literal('GRAPHQL')

export const DefinitionTextSchema = t.String({ maxLength: 1048576 })

export const DefinitionDocumentSchema = t.Object(
  {
    language: t.Intersect([DefinitionLanguageSchema, t.Unknown()]),
    text: t.Intersect([DefinitionTextSchema, t.Unknown()]),
  },
  { description: 'A document that defines an entity. ' },
)

export const CreateFlowTemplateRequestSchema = t.Object(
  {
    definition: t.Intersect([DefinitionDocumentSchema, t.Unknown()]),
    compatibleNamespaceVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  },
  { title: 'CreateFlowTemplateRequest' },
)

export const ResourceAlreadyExistsExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const SystemInstanceDeploymentStatusSchema = t.UnionEnum(
  [
    'NOT_DEPLOYED',
    'BOOTSTRAP',
    'DEPLOY_IN_PROGRESS',
    'DEPLOYED_IN_TARGET',
    'UNDEPLOY_IN_PROGRESS',
    'FAILED',
    'PENDING_DELETE',
    'DELETED_IN_TARGET',
  ],
  { default: undefined },
)

export const DeploymentTargetSchema = t.UnionEnum(['GREENGRASS', 'CLOUD'], { default: undefined })

export const GroupNameSchema = t.String()

export const GreengrassGroupIdSchema = t.String()

export const GreengrassGroupVersionIdSchema = t.String()

export const SystemInstanceSummarySchema = t.Object(
  {
    id: t.Optional(t.Intersect([UrnSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([SystemInstanceDeploymentStatusSchema, t.Unknown()])),
    target: t.Optional(t.Intersect([DeploymentTargetSchema, t.Unknown()])),
    greengrassGroupName: t.Optional(t.Intersect([GroupNameSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    updatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    greengrassGroupId: t.Optional(t.Intersect([GreengrassGroupIdSchema, t.Unknown()])),
    greengrassGroupVersionId: t.Optional(
      t.Intersect([GreengrassGroupVersionIdSchema, t.Unknown()]),
    ),
  },
  { description: 'An object that contains summary information about a system instance.' },
)

export const CreateSystemInstanceResponseSchema = t.Object({
  summary: t.Optional(t.Intersect([SystemInstanceSummarySchema, t.Unknown()])),
})

export const TagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const TagValueSchema = t.String({ minLength: 1, maxLength: 256 })

export const TagSchema = t.Object(
  {
    key: t.Intersect([TagKeySchema, t.Unknown()]),
    value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      'Metadata assigned to an AWS IoT Things Graph resource consisting of a key-value pair.',
  },
)

export const TagListSchema = t.Array(TagSchema, { minItems: 0, maxItems: 50 })

export const S3BucketNameSchema = t.String()

export const EnabledSchema = t.Boolean()

export const RoleArnSchema = t.String({ minLength: 20, maxLength: 2048 })

export const MetricsConfigurationSchema = t.Object(
  {
    cloudMetricEnabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
    metricRuleRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  },
  {
    description:
      'An object that specifies whether cloud metrics are collected in a deployment and, if so, what role is used to collect metrics.',
  },
)

export const CreateSystemInstanceRequestSchema = t.Object(
  {
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    definition: DefinitionDocumentSchema,
    target: t.Intersect([DeploymentTargetSchema, t.Unknown()]),
    greengrassGroupName: t.Optional(t.Intersect([GroupNameSchema, t.Unknown()])),
    s3BucketName: t.Optional(t.Intersect([S3BucketNameSchema, t.Unknown()])),
    metricsConfiguration: t.Optional(MetricsConfigurationSchema),
    flowActionsRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  },
  { title: 'CreateSystemInstanceRequest' },
)

export const SystemTemplateSummarySchema = t.Object(
  {
    id: t.Optional(t.Intersect([UrnSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    revisionNumber: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'An object that contains information about a system.' },
)

export const CreateSystemTemplateResponseSchema = t.Object({
  summary: t.Optional(t.Intersect([SystemTemplateSummarySchema, t.Unknown()])),
})

export const CreateSystemTemplateRequestSchema = t.Object(
  {
    definition: t.Intersect([DefinitionDocumentSchema, t.Unknown()]),
    compatibleNamespaceVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  },
  { title: 'CreateSystemTemplateRequest' },
)

export const DeleteFlowTemplateResponseSchema = t.Object({})

export const DeleteFlowTemplateRequestSchema = t.Object(
  { id: t.Intersect([UrnSchema, t.Unknown()]) },
  { title: 'DeleteFlowTemplateRequest' },
)

export const ResourceInUseExceptionSchema = t.Unknown()

export const NamespaceNameSchema = t.String({ maxLength: 128 })

export const DeleteNamespaceResponseSchema = t.Object({
  namespaceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  namespaceName: t.Optional(t.Intersect([NamespaceNameSchema, t.Unknown()])),
})

export const DeleteNamespaceRequestSchema = t.Object({}, { title: 'DeleteNamespaceRequest' })

export const DeleteSystemInstanceResponseSchema = t.Object({})

export const DeleteSystemInstanceRequestSchema = t.Object(
  { id: t.Optional(t.Intersect([UrnSchema, t.Unknown()])) },
  { title: 'DeleteSystemInstanceRequest' },
)

export const DeleteSystemTemplateResponseSchema = t.Object({})

export const DeleteSystemTemplateRequestSchema = t.Object(
  { id: t.Intersect([UrnSchema, t.Unknown()]) },
  { title: 'DeleteSystemTemplateRequest' },
)

export const GreengrassDeploymentIdSchema = t.String()

export const DeploySystemInstanceResponseSchema = t.Object({
  summary: t.Intersect([SystemInstanceSummarySchema, t.Unknown()]),
  greengrassDeploymentId: t.Optional(t.Intersect([GreengrassDeploymentIdSchema, t.Unknown()])),
})

export const DeploySystemInstanceRequestSchema = t.Object(
  { id: t.Optional(t.Intersect([UrnSchema, t.Unknown()])) },
  { title: 'DeploySystemInstanceRequest' },
)

export const DeprecateFlowTemplateResponseSchema = t.Object({})

export const DeprecateFlowTemplateRequestSchema = t.Object(
  { id: t.Intersect([UrnSchema, t.Unknown()]) },
  { title: 'DeprecateFlowTemplateRequest' },
)

export const DeprecateSystemTemplateResponseSchema = t.Object({})

export const DeprecateSystemTemplateRequestSchema = t.Object(
  { id: t.Intersect([UrnSchema, t.Unknown()]) },
  { title: 'DeprecateSystemTemplateRequest' },
)

export const DescribeNamespaceResponseSchema = t.Object({
  namespaceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  namespaceName: t.Optional(t.Intersect([NamespaceNameSchema, t.Unknown()])),
  trackingNamespaceName: t.Optional(t.Intersect([NamespaceNameSchema, t.Unknown()])),
  trackingNamespaceVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  namespaceVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
})

export const DescribeNamespaceRequestSchema = t.Object(
  { namespaceName: t.Optional(t.Intersect([NamespaceNameSchema, t.Unknown()])) },
  { title: 'DescribeNamespaceRequest' },
)

export const DissociateEntityFromThingResponseSchema = t.Object({})

export const EntityTypeSchema = t.UnionEnum(
  [
    'DEVICE',
    'SERVICE',
    'DEVICE_MODEL',
    'CAPABILITY',
    'STATE',
    'ACTION',
    'EVENT',
    'PROPERTY',
    'MAPPING',
    'ENUM',
  ],
  { default: undefined },
)

export const DissociateEntityFromThingRequestSchema = t.Object(
  {
    thingName: t.Intersect([ThingNameSchema, t.Unknown()]),
    entityType: t.Intersect([EntityTypeSchema, t.Unknown()]),
  },
  { title: 'DissociateEntityFromThingRequest' },
)

export const EntityDescriptionSchema = t.Object(
  {
    id: t.Optional(t.Intersect([UrnSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([EntityTypeSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    definition: t.Optional(t.Intersect([DefinitionDocumentSchema, t.Unknown()])),
  },
  { description: 'Describes the properties of an entity.' },
)

export const EntityDescriptionsSchema = t.Array(EntityDescriptionSchema)

export const GetEntitiesResponseSchema = t.Object({
  descriptions: t.Optional(t.Intersect([EntityDescriptionsSchema, t.Unknown()])),
})

export const UrnsSchema = t.Array(UrnSchema, { minItems: 0, maxItems: 25 })

export const GetEntitiesRequestSchema = t.Object(
  {
    ids: t.Intersect([UrnsSchema, t.Unknown()]),
    namespaceVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  },
  { title: 'GetEntitiesRequest' },
)

export const FlowTemplateDescriptionSchema = t.Object(
  {
    summary: t.Optional(t.Intersect([FlowTemplateSummarySchema, t.Unknown()])),
    definition: t.Optional(t.Intersect([DefinitionDocumentSchema, t.Unknown()])),
    validatedNamespaceVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  },
  { description: "An object that contains a workflow's definition and summary information." },
)

export const GetFlowTemplateResponseSchema = t.Object({
  description: t.Optional(t.Intersect([FlowTemplateDescriptionSchema, t.Unknown()])),
})

export const GetFlowTemplateRequestSchema = t.Object(
  {
    id: t.Intersect([UrnSchema, t.Unknown()]),
    revisionNumber: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  },
  { title: 'GetFlowTemplateRequest' },
)

export const FlowTemplateSummariesSchema = t.Array(FlowTemplateSummarySchema)

export const NextTokenSchema = t.String()

export const GetFlowTemplateRevisionsResponseSchema = t.Object({
  summaries: t.Optional(t.Intersect([FlowTemplateSummariesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 250 })

export const GetFlowTemplateRevisionsRequestSchema = t.Object(
  {
    id: t.Intersect([UrnSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'GetFlowTemplateRevisionsRequest' },
)

export const NamespaceDeletionStatusSchema = t.UnionEnum(['IN_PROGRESS', 'SUCCEEDED', 'FAILED'], {
  default: undefined,
})

export const NamespaceDeletionStatusErrorCodesSchema = t.Literal('VALIDATION_FAILED')

export const StringSchema = t.String()

export const GetNamespaceDeletionStatusResponseSchema = t.Object({
  namespaceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  namespaceName: t.Optional(t.Intersect([NamespaceNameSchema, t.Unknown()])),
  status: t.Optional(t.Intersect([NamespaceDeletionStatusSchema, t.Unknown()])),
  errorCode: t.Optional(t.Intersect([NamespaceDeletionStatusErrorCodesSchema, t.Unknown()])),
  errorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetNamespaceDeletionStatusRequestSchema = t.Object(
  {},
  { title: 'GetNamespaceDeletionStatusRequest' },
)

export const DependencyRevisionSchema = t.Object(
  {
    id: t.Optional(t.Intersect([UrnSchema, t.Unknown()])),
    revisionNumber: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  },
  {
    description:
      'An object that contains the ID and revision number of a workflow or system that is part of a deployment.',
  },
)

export const DependencyRevisionsSchema = t.Array(DependencyRevisionSchema)

export const SystemInstanceDescriptionSchema = t.Object(
  {
    summary: t.Optional(t.Intersect([SystemInstanceSummarySchema, t.Unknown()])),
    definition: t.Optional(DefinitionDocumentSchema),
    s3BucketName: t.Optional(t.Intersect([S3BucketNameSchema, t.Unknown()])),
    metricsConfiguration: t.Optional(MetricsConfigurationSchema),
    validatedNamespaceVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
    validatedDependencyRevisions: t.Optional(t.Intersect([DependencyRevisionsSchema, t.Unknown()])),
    flowActionsRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  },
  { description: 'An object that contains a system instance definition and summary information.' },
)

export const GetSystemInstanceResponseSchema = t.Object({
  description: t.Optional(t.Intersect([SystemInstanceDescriptionSchema, t.Unknown()])),
})

export const GetSystemInstanceRequestSchema = t.Object(
  { id: t.Intersect([UrnSchema, t.Unknown()]) },
  { title: 'GetSystemInstanceRequest' },
)

export const SystemTemplateDescriptionSchema = t.Object(
  {
    summary: t.Optional(t.Intersect([SystemTemplateSummarySchema, t.Unknown()])),
    definition: t.Optional(t.Intersect([DefinitionDocumentSchema, t.Unknown()])),
    validatedNamespaceVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  },
  {
    description: "An object that contains a system's definition document and summary information.",
  },
)

export const GetSystemTemplateResponseSchema = t.Object({
  description: t.Optional(t.Intersect([SystemTemplateDescriptionSchema, t.Unknown()])),
})

export const GetSystemTemplateRequestSchema = t.Object(
  {
    id: t.Intersect([UrnSchema, t.Unknown()]),
    revisionNumber: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  },
  { title: 'GetSystemTemplateRequest' },
)

export const SystemTemplateSummariesSchema = t.Array(SystemTemplateSummarySchema)

export const GetSystemTemplateRevisionsResponseSchema = t.Object({
  summaries: t.Optional(t.Intersect([SystemTemplateSummariesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const GetSystemTemplateRevisionsRequestSchema = t.Object(
  {
    id: t.Intersect([UrnSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'GetSystemTemplateRevisionsRequest' },
)

export const UploadIdSchema = t.String({ minLength: 1, maxLength: 40 })

export const UploadStatusSchema = t.UnionEnum(['IN_PROGRESS', 'SUCCEEDED', 'FAILED'], {
  default: undefined,
})

export const StringListSchema = t.Array(StringSchema)

export const GetUploadStatusResponseSchema = t.Object({
  uploadId: t.Intersect([UploadIdSchema, t.Unknown()]),
  uploadStatus: t.Intersect([UploadStatusSchema, t.Unknown()]),
  namespaceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  namespaceName: t.Optional(t.Intersect([NamespaceNameSchema, t.Unknown()])),
  namespaceVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  failureReason: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  createdDate: t.Intersect([TimestampSchema, t.Unknown()]),
})

export const GetUploadStatusRequestSchema = t.Object(
  { uploadId: t.Intersect([UploadIdSchema, t.Unknown()]) },
  { title: 'GetUploadStatusRequest' },
)

export const FlowExecutionMessageIdSchema = t.String()

export const FlowExecutionEventTypeSchema = t.UnionEnum(
  [
    'EXECUTION_STARTED',
    'EXECUTION_FAILED',
    'EXECUTION_ABORTED',
    'EXECUTION_SUCCEEDED',
    'STEP_STARTED',
    'STEP_FAILED',
    'STEP_SUCCEEDED',
    'ACTIVITY_SCHEDULED',
    'ACTIVITY_STARTED',
    'ACTIVITY_FAILED',
    'ACTIVITY_SUCCEEDED',
    'START_FLOW_EXECUTION_TASK',
    'SCHEDULE_NEXT_READY_STEPS_TASK',
    'THING_ACTION_TASK',
    'THING_ACTION_TASK_FAILED',
    'THING_ACTION_TASK_SUCCEEDED',
    'ACKNOWLEDGE_TASK_MESSAGE',
  ],
  { default: undefined },
)

export const FlowExecutionMessagePayloadSchema = t.String()

export const FlowExecutionMessageSchema = t.Object(
  {
    messageId: t.Optional(t.Intersect([FlowExecutionMessageIdSchema, t.Unknown()])),
    eventType: t.Optional(t.Intersect([FlowExecutionEventTypeSchema, t.Unknown()])),
    timestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    payload: t.Optional(t.Intersect([FlowExecutionMessagePayloadSchema, t.Unknown()])),
  },
  { description: 'An object that contains information about a flow event.' },
)

export const FlowExecutionMessagesSchema = t.Array(FlowExecutionMessageSchema)

export const ListFlowExecutionMessagesResponseSchema = t.Object({
  messages: t.Optional(t.Intersect([FlowExecutionMessagesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const FlowExecutionIdSchema = t.String()

export const ListFlowExecutionMessagesRequestSchema = t.Object(
  {
    flowExecutionId: t.Intersect([FlowExecutionIdSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListFlowExecutionMessagesRequest' },
)

export const ListTagsForResourceResponseSchema = t.Object({
  tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ResourceArnSchema = t.String({ minLength: 1, maxLength: 2048 })

export const ListTagsForResourceRequestSchema = t.Object(
  {
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    resourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListTagsForResourceRequest' },
)

export const SearchEntitiesResponseSchema = t.Object({
  descriptions: t.Optional(t.Intersect([EntityDescriptionsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const EntityTypesSchema = t.Array(EntityTypeSchema)

export const EntityFilterNameSchema = t.UnionEnum(
  ['NAME', 'NAMESPACE', 'SEMANTIC_TYPE_PATH', 'REFERENCED_ENTITY_ID'],
  { default: undefined },
)

export const EntityFilterValueSchema = t.String()

export const EntityFilterValuesSchema = t.Array(EntityFilterValueSchema)

export const EntityFilterSchema = t.Object(
  {
    name: t.Optional(t.Intersect([EntityFilterNameSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([EntityFilterValuesSchema, t.Unknown()])),
  },
  {
    description:
      'An object that filters an entity search. Multiple filters function as OR criteria in the search. For example a search that includes a <code>NAMESPACE</code> and a <code>REFERENCED_ENTITY_ID</code> filter searches for entities in the specified namespace that use the entity specified by the value of <code>REFERENCED_ENTITY_ID</code>.',
  },
)

export const EntityFiltersSchema = t.Array(EntityFilterSchema)

export const SearchEntitiesRequestSchema = t.Object(
  {
    entityTypes: t.Intersect([EntityTypesSchema, t.Unknown()]),
    filters: t.Optional(t.Intersect([EntityFiltersSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    namespaceVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  },
  { title: 'SearchEntitiesRequest' },
)

export const FlowExecutionStatusSchema = t.UnionEnum(
  ['RUNNING', 'ABORTED', 'SUCCEEDED', 'FAILED'],
  { default: undefined },
)

export const FlowExecutionSummarySchema = t.Object(
  {
    flowExecutionId: t.Optional(t.Intersect([FlowExecutionIdSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([FlowExecutionStatusSchema, t.Unknown()])),
    systemInstanceId: t.Optional(t.Intersect([UrnSchema, t.Unknown()])),
    flowTemplateId: t.Optional(t.Intersect([UrnSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    updatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'An object that contains summary information about a flow execution.' },
)

export const FlowExecutionSummariesSchema = t.Array(FlowExecutionSummarySchema)

export const SearchFlowExecutionsResponseSchema = t.Object({
  summaries: t.Optional(t.Intersect([FlowExecutionSummariesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const SearchFlowExecutionsRequestSchema = t.Object(
  {
    systemInstanceId: t.Intersect([UrnSchema, t.Unknown()]),
    flowExecutionId: t.Optional(t.Intersect([FlowExecutionIdSchema, t.Unknown()])),
    startTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    endTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'SearchFlowExecutionsRequest' },
)

export const SearchFlowTemplatesResponseSchema = t.Object({
  summaries: t.Optional(t.Intersect([FlowTemplateSummariesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const FlowTemplateFilterNameSchema = t.Literal('DEVICE_MODEL_ID')

export const FlowTemplateFilterValueSchema = t.String({
  pattern:
    '^urn:tdm:(([a-z]{2}-(gov-)?[a-z]{4,9}-[0-9]{1,3}/[0-9]+/)*[\\p{Alnum}_]+(/[\\p{Alnum}_]+)*):([\\p{Alpha}]*):([\\p{Alnum}_]+(/[\\p{Alnum}_]+)*)$',
})

export const FlowTemplateFilterValuesSchema = t.Array(FlowTemplateFilterValueSchema)

export const FlowTemplateFilterSchema = t.Object(
  {
    name: t.Intersect([FlowTemplateFilterNameSchema, t.Unknown()]),
    value: t.Intersect([FlowTemplateFilterValuesSchema, t.Unknown()]),
  },
  { description: 'An object that filters a workflow search.' },
)

export const FlowTemplateFiltersSchema = t.Array(FlowTemplateFilterSchema)

export const SearchFlowTemplatesRequestSchema = t.Object(
  {
    filters: t.Optional(t.Intersect([FlowTemplateFiltersSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'SearchFlowTemplatesRequest' },
)

export const SystemInstanceSummariesSchema = t.Array(SystemInstanceSummarySchema)

export const SearchSystemInstancesResponseSchema = t.Object({
  summaries: t.Optional(t.Intersect([SystemInstanceSummariesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const SystemInstanceFilterNameSchema = t.UnionEnum(
  ['SYSTEM_TEMPLATE_ID', 'STATUS', 'GREENGRASS_GROUP_NAME'],
  { default: undefined },
)

export const SystemInstanceFilterValueSchema = t.String()

export const SystemInstanceFilterValuesSchema = t.Array(SystemInstanceFilterValueSchema)

export const SystemInstanceFilterSchema = t.Object(
  {
    name: t.Optional(t.Intersect([SystemInstanceFilterNameSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([SystemInstanceFilterValuesSchema, t.Unknown()])),
  },
  {
    description:
      'An object that filters a system instance search. Multiple filters function as OR criteria in the search. For example a search that includes a GREENGRASS_GROUP_NAME and a STATUS filter searches for system instances in the specified Greengrass group that have the specified status.',
  },
)

export const SystemInstanceFiltersSchema = t.Array(SystemInstanceFilterSchema)

export const SearchSystemInstancesRequestSchema = t.Object(
  {
    filters: t.Optional(t.Intersect([SystemInstanceFiltersSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'SearchSystemInstancesRequest' },
)

export const SearchSystemTemplatesResponseSchema = t.Object({
  summaries: t.Optional(t.Intersect([SystemTemplateSummariesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const SystemTemplateFilterNameSchema = t.Literal('FLOW_TEMPLATE_ID')

export const SystemTemplateFilterValueSchema = t.String({
  pattern:
    '^urn:tdm:(([a-z]{2}-(gov-)?[a-z]{4,9}-[0-9]{1,3}/[0-9]+/)*[\\p{Alnum}_]+(/[\\p{Alnum}_]+)*):([\\p{Alpha}]*):([\\p{Alnum}_]+(/[\\p{Alnum}_]+)*)$',
})

export const SystemTemplateFilterValuesSchema = t.Array(SystemTemplateFilterValueSchema)

export const SystemTemplateFilterSchema = t.Object(
  {
    name: t.Intersect([SystemTemplateFilterNameSchema, t.Unknown()]),
    value: t.Intersect([SystemTemplateFilterValuesSchema, t.Unknown()]),
  },
  { description: 'An object that filters a system search.' },
)

export const SystemTemplateFiltersSchema = t.Array(SystemTemplateFilterSchema)

export const SearchSystemTemplatesRequestSchema = t.Object(
  {
    filters: t.Optional(t.Intersect([SystemTemplateFiltersSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'SearchSystemTemplatesRequest' },
)

export const ThingArnSchema = t.String()

export const ThingSchema = t.Object(
  {
    thingArn: t.Optional(t.Intersect([ThingArnSchema, t.Unknown()])),
    thingName: t.Optional(t.Intersect([ThingNameSchema, t.Unknown()])),
  },
  { description: 'An AWS IoT thing.' },
)

export const ThingsSchema = t.Array(ThingSchema)

export const SearchThingsResponseSchema = t.Object({
  things: t.Optional(t.Intersect([ThingsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const SearchThingsRequestSchema = t.Object(
  {
    entityId: t.Intersect([UrnSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    namespaceVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  },
  { title: 'SearchThingsRequest' },
)

export const TagResourceResponseSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  {
    resourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UndeploySystemInstanceResponseSchema = t.Object({
  summary: t.Optional(t.Intersect([SystemInstanceSummarySchema, t.Unknown()])),
})

export const UndeploySystemInstanceRequestSchema = t.Object(
  { id: t.Optional(t.Intersect([UrnSchema, t.Unknown()])) },
  { title: 'UndeploySystemInstanceRequest' },
)

export const UntagResourceResponseSchema = t.Object({})

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export const UntagResourceRequestSchema = t.Object(
  {
    resourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    tagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateFlowTemplateResponseSchema = t.Object({
  summary: t.Optional(t.Intersect([FlowTemplateSummarySchema, t.Unknown()])),
})

export const UpdateFlowTemplateRequestSchema = t.Object(
  {
    id: t.Intersect([UrnSchema, t.Unknown()]),
    definition: t.Intersect([DefinitionDocumentSchema, t.Unknown()]),
    compatibleNamespaceVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  },
  { title: 'UpdateFlowTemplateRequest' },
)

export const UpdateSystemTemplateResponseSchema = t.Object({
  summary: t.Optional(t.Intersect([SystemTemplateSummarySchema, t.Unknown()])),
})

export const UpdateSystemTemplateRequestSchema = t.Object(
  {
    id: t.Intersect([UrnSchema, t.Unknown()]),
    definition: t.Intersect([DefinitionDocumentSchema, t.Unknown()]),
    compatibleNamespaceVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  },
  { title: 'UpdateSystemTemplateRequest' },
)

export const UploadEntityDefinitionsResponseSchema = t.Object({
  uploadId: t.Intersect([UploadIdSchema, t.Unknown()]),
})

export const SyncWithPublicNamespaceSchema = t.Boolean()

export const DeprecateExistingEntitiesSchema = t.Boolean()

export const UploadEntityDefinitionsRequestSchema = t.Object(
  {
    document: t.Optional(t.Intersect([DefinitionDocumentSchema, t.Unknown()])),
    syncWithPublicNamespace: t.Optional(t.Intersect([SyncWithPublicNamespaceSchema, t.Unknown()])),
    deprecateExistingEntities: t.Optional(
      t.Intersect([DeprecateExistingEntitiesSchema, t.Unknown()]),
    ),
  },
  { title: 'UploadEntityDefinitionsRequest' },
)
