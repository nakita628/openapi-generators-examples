import { t } from 'elysia'

export const AssociateConfigurationItemsToApplicationResponseSchema = t.Object({})

export const ApplicationIdSchema = t.String({ pattern: '\\S+', maxLength: 200 })

export const ConfigurationIdSchema = t.String({ pattern: '\\S*', maxLength: 200 })

export const ConfigurationIdListSchema = t.Array(ConfigurationIdSchema)

export const AssociateConfigurationItemsToApplicationRequestSchema = t.Object(
  {
    applicationConfigurationId: t.Intersect([ApplicationIdSchema, t.Unknown()]),
    configurationIds: t.Intersect([ConfigurationIdListSchema, t.Unknown()]),
  },
  { title: 'AssociateConfigurationItemsToApplicationRequest' },
)

export const AuthorizationErrorExceptionSchema = t.Unknown()

export const InvalidParameterExceptionSchema = t.Unknown()

export const InvalidParameterValueExceptionSchema = t.Unknown()

export const ServerInternalErrorExceptionSchema = t.Unknown()

export const HomeRegionNotSetExceptionSchema = t.Unknown()

export const ImportTaskIdentifierSchema = t.String({ pattern: '\\S*', maxLength: 200 })

export const BatchDeleteImportDataErrorCodeSchema = t.UnionEnum(
  ['NOT_FOUND', 'INTERNAL_SERVER_ERROR', 'OVER_LIMIT'],
  { default: undefined },
)

export const BatchDeleteImportDataErrorDescriptionSchema = t.String()

export const BatchDeleteImportDataErrorSchema = t.Object(
  {
    importTaskId: t.Optional(t.Intersect([ImportTaskIdentifierSchema, t.Unknown()])),
    errorCode: t.Optional(t.Intersect([BatchDeleteImportDataErrorCodeSchema, t.Unknown()])),
    errorDescription: t.Optional(
      t.Intersect([BatchDeleteImportDataErrorDescriptionSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Error messages returned for each import task that you deleted as a response for this command.',
  },
)

export const BatchDeleteImportDataErrorListSchema = t.Array(BatchDeleteImportDataErrorSchema)

export const BatchDeleteImportDataResponseSchema = t.Object({
  errors: t.Optional(t.Intersect([BatchDeleteImportDataErrorListSchema, t.Unknown()])),
})

export const ToDeleteIdentifierListSchema = t.Array(ImportTaskIdentifierSchema, {
  minItems: 1,
  maxItems: 10,
})

export const BatchDeleteImportDataRequestSchema = t.Object(
  { importTaskIds: t.Intersect([ToDeleteIdentifierListSchema, t.Unknown()]) },
  { title: 'BatchDeleteImportDataRequest' },
)

export const StringSchema = t.String({ pattern: '[\\s\\S]*', maxLength: 10000 })

export const CreateApplicationResponseSchema = t.Object({
  configurationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ApplicationNameSchema = t.String({ pattern: '[\\s\\S]*\\S[\\s\\S]*', maxLength: 127 })

export const ApplicationDescriptionSchema = t.String({
  pattern: '(^$|[\\s\\S]*\\S[\\s\\S]*)',
  maxLength: 1000,
})

export const CreateApplicationRequestSchema = t.Object(
  {
    name: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([ApplicationDescriptionSchema, t.Unknown()])),
  },
  { title: 'CreateApplicationRequest' },
)

export const CreateTagsResponseSchema = t.Object({})

export const TagKeySchema = t.String()

export const TagValueSchema = t.String()

export const TagSchema = t.Object(
  {
    key: t.Intersect([TagKeySchema, t.Unknown()]),
    value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Metadata that help you categorize IT assets.</p> <important> <p>Do not store sensitive information (like personal data) in tags.</p> </important>',
  },
)

export const TagSetSchema = t.Array(TagSchema)

export const CreateTagsRequestSchema = t.Object(
  {
    configurationIds: t.Intersect([ConfigurationIdListSchema, t.Unknown()]),
    tags: t.Intersect([TagSetSchema, t.Unknown()]),
  },
  { title: 'CreateTagsRequest' },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const DeleteApplicationsResponseSchema = t.Object({})

export const ApplicationIdsListSchema = t.Array(ApplicationIdSchema)

export const DeleteApplicationsRequestSchema = t.Object(
  { configurationIds: t.Intersect([ApplicationIdsListSchema, t.Unknown()]) },
  { title: 'DeleteApplicationsRequest' },
)

export const DeleteTagsResponseSchema = t.Object({})

export const DeleteTagsRequestSchema = t.Object(
  {
    configurationIds: t.Intersect([ConfigurationIdListSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagSetSchema, t.Unknown()])),
  },
  { title: 'DeleteTagsRequest' },
)

export const AgentIdSchema = t.String({ pattern: '\\S+', minLength: 10, maxLength: 20 })

export const AgentNetworkInfoSchema = t.Object(
  {
    ipAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    macAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Network details about the host where the agent/connector resides.' },
)

export const AgentNetworkInfoListSchema = t.Array(AgentNetworkInfoSchema)

export const AgentStatusSchema = t.UnionEnum(
  ['HEALTHY', 'UNHEALTHY', 'RUNNING', 'UNKNOWN', 'BLACKLISTED', 'SHUTDOWN'],
  { default: undefined },
)

export const AgentInfoSchema = t.Object(
  {
    agentId: t.Optional(t.Intersect([AgentIdSchema, t.Unknown()])),
    hostName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    agentNetworkInfoList: t.Optional(t.Intersect([AgentNetworkInfoListSchema, t.Unknown()])),
    connectorId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    health: t.Optional(t.Intersect([AgentStatusSchema, t.Unknown()])),
    lastHealthPingTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    collectionStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    agentType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    registeredTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Information about agents or connectors associated with the user’s Amazon Web Services account. Information includes agent or connector IDs, IP addresses, media access control (MAC) addresses, agent or connector health, hostname where the agent or connector resides, and agent version for each agent.',
  },
)

export const AgentsInfoSchema = t.Array(AgentInfoSchema)

export const NextTokenSchema = t.String()

export const DescribeAgentsResponseSchema = t.Object({
  agentsInfo: t.Optional(t.Intersect([AgentsInfoSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AgentIdsSchema = t.Array(AgentIdSchema)

export const FilterValueSchema = t.String({
  pattern: '(^$|[\\s\\S]*\\S[\\s\\S]*)',
  maxLength: 1000,
})

export const FilterValuesSchema = t.Array(FilterValueSchema)

export const ConditionSchema = t.String({ pattern: '\\S+', maxLength: 200 })

export const FilterSchema = t.Object(
  {
    name: t.Intersect([StringSchema, t.Unknown()]),
    values: t.Intersect([FilterValuesSchema, t.Unknown()]),
    condition: t.Intersect([ConditionSchema, t.Unknown()]),
  },
  {
    description:
      '<p>A filter that can use conditional operators.</p> <p>For more information about filters, see <a href="https://docs.aws.amazon.com/application-discovery/latest/userguide/discovery-api-queries.html">Querying Discovered Configuration Items</a> in the <i>Amazon Web Services Application Discovery Service User Guide</i>. </p>',
  },
)

export const FiltersSchema = t.Array(FilterSchema)

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const DescribeAgentsRequestSchema = t.Object(
  {
    agentIds: t.Optional(t.Intersect([AgentIdsSchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeAgentsRequest' },
)

export const DescribeConfigurationsAttributeSchema = t.Record(t.String(), StringSchema)

export const DescribeConfigurationsAttributesSchema = t.Array(DescribeConfigurationsAttributeSchema)

export const DescribeConfigurationsResponseSchema = t.Object({
  configurations: t.Optional(t.Intersect([DescribeConfigurationsAttributesSchema, t.Unknown()])),
})

export const DescribeConfigurationsRequestSchema = t.Object(
  { configurationIds: t.Intersect([ConfigurationIdListSchema, t.Unknown()]) },
  { title: 'DescribeConfigurationsRequest' },
)

export const ConfigurationsExportIdSchema = t.String({ pattern: '\\S*', maxLength: 200 })

export const ContinuousExportStatusSchema = t.UnionEnum(
  [
    'START_IN_PROGRESS',
    'START_FAILED',
    'ACTIVE',
    'ERROR',
    'STOP_IN_PROGRESS',
    'STOP_FAILED',
    'INACTIVE',
  ],
  { default: undefined },
)

export const StringMax255Schema = t.String({
  pattern: '[\\s\\S]*\\S[\\s\\S]*',
  minLength: 1,
  maxLength: 255,
})

export const S3BucketSchema = t.String()

export const TimeStampSchema = t.Date()

export const DataSourceSchema = t.Literal('AGENT')

export const SchemaStorageConfigSchema = t.Record(t.String(), StringSchema)

export const ContinuousExportDescriptionSchema = t.Object(
  {
    exportId: t.Optional(t.Intersect([ConfigurationsExportIdSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([ContinuousExportStatusSchema, t.Unknown()])),
    statusDetail: t.Optional(t.Intersect([StringMax255Schema, t.Unknown()])),
    s3Bucket: t.Optional(t.Intersect([S3BucketSchema, t.Unknown()])),
    startTime: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
    stopTime: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
    dataSource: t.Optional(t.Intersect([DataSourceSchema, t.Unknown()])),
    schemaStorageConfig: t.Optional(t.Intersect([SchemaStorageConfigSchema, t.Unknown()])),
  },
  { description: 'A list of continuous export descriptions.' },
)

export const ContinuousExportDescriptionsSchema = t.Array(ContinuousExportDescriptionSchema)

export const DescribeContinuousExportsResponseSchema = t.Object({
  descriptions: t.Optional(t.Intersect([ContinuousExportDescriptionsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ContinuousExportIdsSchema = t.Array(ConfigurationsExportIdSchema)

export const DescribeContinuousExportsMaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const DescribeContinuousExportsRequestSchema = t.Object(
  {
    exportIds: t.Optional(t.Intersect([ContinuousExportIdsSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([DescribeContinuousExportsMaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeContinuousExportsRequest' },
)

export const OperationNotPermittedExceptionSchema = t.Unknown()

export const ExportStatusSchema = t.UnionEnum(['FAILED', 'SUCCEEDED', 'IN_PROGRESS'], {
  default: undefined,
})

export const ExportStatusMessageSchema = t.String()

export const ConfigurationsDownloadUrlSchema = t.String()

export const ExportRequestTimeSchema = t.Date()

export const BooleanSchema = t.Boolean()

export const ExportInfoSchema = t.Object(
  {
    exportId: t.Intersect([ConfigurationsExportIdSchema, t.Unknown()]),
    exportStatus: t.Intersect([ExportStatusSchema, t.Unknown()]),
    statusMessage: t.Intersect([ExportStatusMessageSchema, t.Unknown()]),
    configurationsDownloadUrl: t.Optional(
      t.Intersect([ConfigurationsDownloadUrlSchema, t.Unknown()]),
    ),
    exportRequestTime: t.Intersect([ExportRequestTimeSchema, t.Unknown()]),
    isTruncated: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    requestedStartTime: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
    requestedEndTime: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
  },
  {
    description:
      'Information regarding the export status of discovered data. The value is an array of objects.',
  },
)

export const ExportsInfoSchema = t.Array(ExportInfoSchema)

export const DescribeExportConfigurationsResponseSchema = t.Object({
  exportsInfo: t.Optional(t.Intersect([ExportsInfoSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ExportIdsSchema = t.Array(ConfigurationsExportIdSchema)

export const DescribeExportConfigurationsRequestSchema = t.Object(
  {
    exportIds: t.Optional(t.Intersect([ExportIdsSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeExportConfigurationsRequest' },
)

export const DescribeExportTasksResponseSchema = t.Object({
  exportsInfo: t.Optional(t.Intersect([ExportsInfoSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const FilterNameSchema = t.String({ pattern: '[\\s\\S]*\\S[\\s\\S]*', maxLength: 1000 })

export const ExportFilterSchema = t.Object(
  {
    name: t.Intersect([FilterNameSchema, t.Unknown()]),
    values: t.Intersect([FilterValuesSchema, t.Unknown()]),
    condition: t.Intersect([ConditionSchema, t.Unknown()]),
  },
  {
    description:
      'Used to select which agent\'s data is to be exported. A single agent ID may be selected for export using the <a href="http://docs.aws.amazon.com/application-discovery/latest/APIReference/API_StartExportTask.html">StartExportTask</a> action.',
  },
)

export const ExportFiltersSchema = t.Array(ExportFilterSchema)

export const DescribeExportTasksRequestSchema = t.Object(
  {
    exportIds: t.Optional(t.Intersect([ExportIdsSchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([ExportFiltersSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeExportTasksRequest' },
)

export const ClientRequestTokenSchema = t.String({ minLength: 1, maxLength: 100 })

export const ImportTaskNameSchema = t.String({
  pattern: '[\\s\\S]*\\S[\\s\\S]*',
  minLength: 1,
  maxLength: 255,
})

export const ImportURLSchema = t.String({
  pattern: '\\S+://\\S+/[\\s\\S]*\\S[\\s\\S]*',
  minLength: 1,
  maxLength: 4000,
})

export const ImportStatusSchema = t.UnionEnum(
  [
    'IMPORT_IN_PROGRESS',
    'IMPORT_COMPLETE',
    'IMPORT_COMPLETE_WITH_ERRORS',
    'IMPORT_FAILED',
    'IMPORT_FAILED_SERVER_LIMIT_EXCEEDED',
    'IMPORT_FAILED_RECORD_LIMIT_EXCEEDED',
    'DELETE_IN_PROGRESS',
    'DELETE_COMPLETE',
    'DELETE_FAILED',
    'DELETE_FAILED_LIMIT_EXCEEDED',
    'INTERNAL_ERROR',
  ],
  { default: undefined },
)

export const S3PresignedUrlSchema = t.String()

export const ImportTaskSchema = t.Object(
  {
    importTaskId: t.Optional(t.Intersect([ImportTaskIdentifierSchema, t.Unknown()])),
    clientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([ImportTaskNameSchema, t.Unknown()])),
    importUrl: t.Optional(t.Intersect([ImportURLSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([ImportStatusSchema, t.Unknown()])),
    importRequestTime: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
    importCompletionTime: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
    importDeletedTime: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
    serverImportSuccess: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    serverImportFailure: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    applicationImportSuccess: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    applicationImportFailure: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    errorsAndFailedEntriesZip: t.Optional(t.Intersect([S3PresignedUrlSchema, t.Unknown()])),
  },
  {
    description:
      'An array of information related to the import task request that includes status information, times, IDs, the Amazon S3 Object URL for the import file, and more.',
  },
)

export const ImportTaskListSchema = t.Array(ImportTaskSchema)

export const DescribeImportTasksResponseSchema = t.Object({
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  tasks: t.Optional(t.Intersect([ImportTaskListSchema, t.Unknown()])),
})

export const ImportTaskFilterNameSchema = t.UnionEnum(['IMPORT_TASK_ID', 'STATUS', 'NAME'], {
  default: undefined,
})

export const ImportTaskFilterValueSchema = t.String({ minLength: 1, maxLength: 255 })

export const ImportTaskFilterValueListSchema = t.Array(ImportTaskFilterValueSchema, {
  minItems: 1,
  maxItems: 100,
})

export const ImportTaskFilterSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ImportTaskFilterNameSchema, t.Unknown()])),
    values: t.Optional(t.Intersect([ImportTaskFilterValueListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A name-values pair of elements you can use to filter the results when querying your import tasks. Currently, wildcards are not supported for filters.</p> <note> <p>When filtering by import status, all other filter values are ignored.</p> </note>',
  },
)

export const DescribeImportTasksFilterListSchema = t.Array(ImportTaskFilterSchema)

export const DescribeImportTasksMaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const DescribeImportTasksRequestSchema = t.Object(
  {
    filters: t.Optional(t.Intersect([DescribeImportTasksFilterListSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([DescribeImportTasksMaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeImportTasksRequest' },
)

export const ConfigurationItemTypeSchema = t.UnionEnum(
  ['SERVER', 'PROCESS', 'CONNECTION', 'APPLICATION'],
  { default: undefined },
)

export const ConfigurationTagSchema = t.Object(
  {
    configurationType: t.Optional(t.Intersect([ConfigurationItemTypeSchema, t.Unknown()])),
    configurationId: t.Optional(t.Intersect([ConfigurationIdSchema, t.Unknown()])),
    key: t.Optional(t.Intersect([TagKeySchema, t.Unknown()])),
    value: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
    timeOfCreation: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
  },
  {
    description:
      'Tags for a configuration item. Tags are metadata that help you categorize IT assets.',
  },
)

export const ConfigurationTagSetSchema = t.Array(ConfigurationTagSchema)

export const DescribeTagsResponseSchema = t.Object({
  tags: t.Optional(t.Intersect([ConfigurationTagSetSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const TagFilterSchema = t.Object(
  {
    name: t.Intersect([FilterNameSchema, t.Unknown()]),
    values: t.Intersect([FilterValuesSchema, t.Unknown()]),
  },
  {
    description:
      'The tag filter. Valid names are: <code>tagKey</code>, <code>tagValue</code>, <code>configurationId</code>.',
  },
)

export const TagFiltersSchema = t.Array(TagFilterSchema)

export const DescribeTagsRequestSchema = t.Object(
  {
    filters: t.Optional(t.Intersect([TagFiltersSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeTagsRequest' },
)

export const DisassociateConfigurationItemsFromApplicationResponseSchema = t.Object({})

export const DisassociateConfigurationItemsFromApplicationRequestSchema = t.Object(
  {
    applicationConfigurationId: t.Intersect([ApplicationIdSchema, t.Unknown()]),
    configurationIds: t.Intersect([ConfigurationIdListSchema, t.Unknown()]),
  },
  { title: 'DisassociateConfigurationItemsFromApplicationRequest' },
)

export const ExportConfigurationsResponseSchema = t.Object({
  exportId: t.Optional(t.Intersect([ConfigurationsExportIdSchema, t.Unknown()])),
})

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const CustomerAgentInfoSchema = t.Object(
  {
    activeAgents: t.Intersect([IntegerSchema, t.Unknown()]),
    healthyAgents: t.Intersect([IntegerSchema, t.Unknown()]),
    blackListedAgents: t.Intersect([IntegerSchema, t.Unknown()]),
    shutdownAgents: t.Intersect([IntegerSchema, t.Unknown()]),
    unhealthyAgents: t.Intersect([IntegerSchema, t.Unknown()]),
    totalAgents: t.Intersect([IntegerSchema, t.Unknown()]),
    unknownAgents: t.Intersect([IntegerSchema, t.Unknown()]),
  },
  { description: 'Inventory data for installed discovery agents.' },
)

export const CustomerConnectorInfoSchema = t.Object(
  {
    activeConnectors: t.Intersect([IntegerSchema, t.Unknown()]),
    healthyConnectors: t.Intersect([IntegerSchema, t.Unknown()]),
    blackListedConnectors: t.Intersect([IntegerSchema, t.Unknown()]),
    shutdownConnectors: t.Intersect([IntegerSchema, t.Unknown()]),
    unhealthyConnectors: t.Intersect([IntegerSchema, t.Unknown()]),
    totalConnectors: t.Intersect([IntegerSchema, t.Unknown()]),
    unknownConnectors: t.Intersect([IntegerSchema, t.Unknown()]),
  },
  { description: 'Inventory data for installed discovery connectors.' },
)

export const CustomerMeCollectorInfoSchema = t.Object(
  {
    activeMeCollectors: t.Intersect([IntegerSchema, t.Unknown()]),
    healthyMeCollectors: t.Intersect([IntegerSchema, t.Unknown()]),
    denyListedMeCollectors: t.Intersect([IntegerSchema, t.Unknown()]),
    shutdownMeCollectors: t.Intersect([IntegerSchema, t.Unknown()]),
    unhealthyMeCollectors: t.Intersect([IntegerSchema, t.Unknown()]),
    totalMeCollectors: t.Intersect([IntegerSchema, t.Unknown()]),
    unknownMeCollectors: t.Intersect([IntegerSchema, t.Unknown()]),
  },
  { description: ' The inventory data for installed Migration Evaluator collectors. ' },
)

export const CustomerAgentlessCollectorInfoSchema = t.Object({
  activeAgentlessCollectors: IntegerSchema,
  healthyAgentlessCollectors: IntegerSchema,
  denyListedAgentlessCollectors: IntegerSchema,
  shutdownAgentlessCollectors: IntegerSchema,
  unhealthyAgentlessCollectors: IntegerSchema,
  totalAgentlessCollectors: IntegerSchema,
  unknownAgentlessCollectors: IntegerSchema,
})

export const GetDiscoverySummaryResponseSchema = t.Object({
  servers: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  applications: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  serversMappedToApplications: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  serversMappedtoTags: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  agentSummary: t.Optional(t.Intersect([CustomerAgentInfoSchema, t.Unknown()])),
  connectorSummary: t.Optional(t.Intersect([CustomerConnectorInfoSchema, t.Unknown()])),
  meCollectorSummary: t.Optional(t.Intersect([CustomerMeCollectorInfoSchema, t.Unknown()])),
  agentlessCollectorSummary: t.Optional(CustomerAgentlessCollectorInfoSchema),
})

export const GetDiscoverySummaryRequestSchema = t.Object(
  {},
  { title: 'GetDiscoverySummaryRequest' },
)

export const ConfigurationSchema = t.Record(t.String(), StringSchema)

export const ConfigurationsSchema = t.Array(ConfigurationSchema)

export const ListConfigurationsResponseSchema = t.Object({
  configurations: t.Optional(t.Intersect([ConfigurationsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const OrderByElementFieldNameSchema = t.String({
  pattern: '[\\s\\S]*\\S[\\s\\S]*',
  maxLength: 1000,
})

export const OrderStringSchema = t.UnionEnum(['ASC', 'DESC'], { default: undefined })

export const OrderByElementSchema = t.Object(
  {
    fieldName: t.Intersect([OrderByElementFieldNameSchema, t.Unknown()]),
    sortOrder: t.Optional(t.Intersect([OrderStringSchema, t.Unknown()])),
  },
  { description: 'A field and direction for ordered output.' },
)

export const OrderByListSchema = t.Array(OrderByElementSchema)

export const ListConfigurationsRequestSchema = t.Object(
  {
    configurationType: t.Intersect([ConfigurationItemTypeSchema, t.Unknown()]),
    filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    orderBy: t.Optional(t.Intersect([OrderByListSchema, t.Unknown()])),
  },
  { title: 'ListConfigurationsRequest' },
)

export const BoxedIntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const NeighborConnectionDetailSchema = t.Object(
  {
    sourceServerId: t.Intersect([ConfigurationIdSchema, t.Unknown()]),
    destinationServerId: t.Intersect([ConfigurationIdSchema, t.Unknown()]),
    destinationPort: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
    transportProtocol: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    connectionsCount: t.Intersect([LongSchema, t.Unknown()]),
  },
  { description: 'Details about neighboring servers.' },
)

export const NeighborDetailsListSchema = t.Array(NeighborConnectionDetailSchema)

export const ListServerNeighborsResponseSchema = t.Object({
  neighbors: t.Intersect([NeighborDetailsListSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  knownDependencyCount: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
})

export const ListServerNeighborsRequestSchema = t.Object(
  {
    configurationId: t.Intersect([ConfigurationIdSchema, t.Unknown()]),
    portInformationNeeded: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    neighborConfigurationIds: t.Optional(t.Intersect([ConfigurationIdListSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ListServerNeighborsRequest' },
)

export const StartContinuousExportResponseSchema = t.Object({
  exportId: t.Optional(t.Intersect([ConfigurationsExportIdSchema, t.Unknown()])),
  s3Bucket: t.Optional(t.Intersect([S3BucketSchema, t.Unknown()])),
  startTime: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
  dataSource: t.Optional(t.Intersect([DataSourceSchema, t.Unknown()])),
  schemaStorageConfig: t.Optional(t.Intersect([SchemaStorageConfigSchema, t.Unknown()])),
})

export const StartContinuousExportRequestSchema = t.Object(
  {},
  { title: 'StartContinuousExportRequest' },
)

export const ConflictErrorExceptionSchema = t.Unknown()

export const ResourceInUseExceptionSchema = t.Unknown()

export const AgentConfigurationStatusSchema = t.Object(
  {
    agentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    operationSucceeded: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Information about agents or connectors that were instructed to start collecting data. Information includes the agent/connector ID, a description of the operation, and whether the agent/connector configuration was updated.',
  },
)

export const AgentConfigurationStatusListSchema = t.Array(AgentConfigurationStatusSchema)

export const StartDataCollectionByAgentIdsResponseSchema = t.Object({
  agentsConfigurationStatus: t.Optional(
    t.Intersect([AgentConfigurationStatusListSchema, t.Unknown()]),
  ),
})

export const StartDataCollectionByAgentIdsRequestSchema = t.Object(
  { agentIds: t.Intersect([AgentIdsSchema, t.Unknown()]) },
  { title: 'StartDataCollectionByAgentIdsRequest' },
)

export const StartExportTaskResponseSchema = t.Object({
  exportId: t.Optional(t.Intersect([ConfigurationsExportIdSchema, t.Unknown()])),
})

export const ExportDataFormatSchema = t.UnionEnum(['CSV', 'GRAPHML'], { default: undefined })

export const ExportDataFormatsSchema = t.Array(ExportDataFormatSchema)

export const StartExportTaskRequestSchema = t.Object(
  {
    exportDataFormat: t.Optional(t.Intersect([ExportDataFormatsSchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([ExportFiltersSchema, t.Unknown()])),
    startTime: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
    endTime: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
  },
  { title: 'StartExportTaskRequest' },
)

export const StartImportTaskResponseSchema = t.Object({
  task: t.Optional(t.Intersect([ImportTaskSchema, t.Unknown()])),
})

export const StartImportTaskRequestSchema = t.Object(
  {
    clientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    name: t.Intersect([ImportTaskNameSchema, t.Unknown()]),
    importUrl: t.Intersect([ImportURLSchema, t.Unknown()]),
  },
  { title: 'StartImportTaskRequest' },
)

export const StopContinuousExportResponseSchema = t.Object({
  startTime: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
  stopTime: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
})

export const StopContinuousExportRequestSchema = t.Object(
  { exportId: t.Intersect([ConfigurationsExportIdSchema, t.Unknown()]) },
  { title: 'StopContinuousExportRequest' },
)

export const StopDataCollectionByAgentIdsResponseSchema = t.Object({
  agentsConfigurationStatus: t.Optional(
    t.Intersect([AgentConfigurationStatusListSchema, t.Unknown()]),
  ),
})

export const StopDataCollectionByAgentIdsRequestSchema = t.Object(
  { agentIds: t.Intersect([AgentIdsSchema, t.Unknown()]) },
  { title: 'StopDataCollectionByAgentIdsRequest' },
)

export const UpdateApplicationResponseSchema = t.Object({})

export const UpdateApplicationRequestSchema = t.Object(
  {
    configurationId: t.Intersect([ApplicationIdSchema, t.Unknown()]),
    name: t.Optional(t.Intersect([ApplicationNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([ApplicationDescriptionSchema, t.Unknown()])),
  },
  { title: 'UpdateApplicationRequest' },
)

export const DatabaseNameSchema = t.String({ minLength: 1, maxLength: 252 })
