import { t } from 'elysia'
import {
  AsynchronousSearchCommonSearchSchema,
  ClusterRerouteCommandSchema,
  ClusterWeightedRoutingWeightsBaseSchema,
  CommonAggregationsAggregationContainerSchema,
  CommonAnalysisCharFilterSchema,
  CommonAnalysisTokenFilterSchema,
  CommonAnalysisTokenizerSchema,
  CommonConflictsSchema,
  CommonDerivedFieldSchema,
  CommonDurationSchema,
  CommonFieldSchema,
  CommonFieldsSchema,
  CommonIdSchema,
  CommonIdsSchema,
  CommonIndexNameSchema,
  CommonIndicesSchema,
  CommonInlineScriptSchema,
  CommonMappingDynamicMappingSchema,
  CommonMappingDynamicTemplateSchema,
  CommonMappingFieldNamesFieldSchema,
  CommonMappingPropertySchema,
  CommonMappingRoutingFieldSchema,
  CommonMappingSourceFieldSchema,
  CommonMappingTypeMappingSchema,
  CommonMetadataSchema,
  CommonNameSchema,
  CommonPasswordSchema,
  CommonQueryDslFieldAndFormatSchema,
  CommonQueryDslQueryContainerSchema,
  CommonRoutingSchema,
  CommonScriptFieldSchema,
  CommonScriptSchema,
  CommonScrollIdSchema,
  CommonScrollIdsSchema,
  CommonSlicedScrollSchema,
  CommonSortResultsSchema,
  CommonSortSchema,
  CommonStoredScriptSchema,
  CommonStringOrStringArraySchema,
  CommonVersionNumberSchema,
  CommonVersionStringSchema,
  CoreMgetOperationSchema,
  CoreMtermvectorsOperationSchema,
  CoreRankEvalRankEvalMetricSchema,
  CoreRankEvalRankEvalRequestItemSchema,
  CoreReindexDestinationSchema,
  CoreReindexSourceSchema,
  CoreScriptsPainlessExecutePainlessContextSetupSchema,
  CoreSearchFieldCollapseSchema,
  CoreSearchHighlightSchema,
  CoreSearchPointInTimeReferenceSchema,
  CoreSearchRescoreSchema,
  CoreSearchSourceConfigSchema,
  CoreSearchSuggesterSchema,
  CoreSearchTrackHitsSchema,
  CoreTermvectorsFilterSchema,
  FlowFrameworkCommonFlowFrameworkCreateSchema,
  FlowFrameworkCommonFlowFrameworkUpdateSchema,
  FlowFrameworkCommonSearchWorkflowRequestSchema,
  FlowFrameworkCommonUserProvidedSubstitutionExpressionsSchema,
  GeospatialCommonGeoJSONRequestSchema,
  GeospatialCommonPutIP2GeoDataSourceRequestSchema,
  IndicesAnalyzeTextToAnalyzeSchema,
  IndicesCommonAliasSchema,
  IndicesCommonIndexSettingsSchema,
  IndicesCommonIndexStateSchema,
  IndicesCommonIndexTemplateDataStreamConfigurationSchema,
  IndicesCommonIndexTemplateSchema,
  IndicesPutIndexTemplateIndexTemplateMappingSchema,
  IndicesRolloverRolloverConditionsSchema,
  IndicesUpdateAliasesActionSchema,
  IngestCommonPipelineSchema,
  IngestCommonProcessorContainerSchema,
  IngestSimulateDocumentSchema,
  IngestionCommonResumeIngestionRequestSchema,
  IsmCommonAddPolicyRequestSchema,
  IsmCommonChangePolicyRequestSchema,
  IsmCommonPolicyEnvelopeSchema,
  IsmCommonRetryIndexRequestSchema,
  KnnCommonTrainedModelSchema,
  MlCommonActionSchema,
  MlCommonAdditionalInfoSchema,
  MlCommonAggregationSchema,
  MlCommonClientConfigSchema,
  MlCommonConnectorProtocolSchema,
  MlCommonCredentialSchema,
  MlCommonFunctionNameSchema,
  MlCommonGuardrailsSchema,
  MlCommonInputQuerySchema,
  MlCommonLLMSchema,
  MlCommonLocalSampleCalculatorOperationSchema,
  MlCommonMemoryContainerConfigurationSchema,
  MlCommonMemorySchema,
  MlCommonMessageSchema,
  MlCommonMetadataSchema,
  MlCommonModelConfigSchema,
  MlCommonModelFormatSchema,
  MlCommonModelGroupAccessModeSchema,
  MlCommonNamespaceSchema,
  MlCommonParametersSchema,
  MlCommonPredictionResultSchema,
  MlCommonProfileRequestSchema,
  MlCommonRateLimiterSchema,
  MlCommonToolItemsSchema,
  MlCommonTrainParametersSchema,
  NotificationsCommonNotificationsConfigSchema,
  ObservabilityCommonObservabilityObjectSchema,
  QueryCommonDataSourceSchema,
  ReplicationCommonCreateReplicationRuleSchema,
  ReplicationCommonDeleteReplicationRuleSchema,
  ReplicationCommonReplicationSchema,
  ReplicationCommonUpdateSettingsSchema,
  RollupsCommonRollupEntitySchema,
  SearchPipelineCommonSearchPipelineStructureSchema,
  SearchRelevanceCommonPostQuerySetsRequestSchema,
  SearchRelevanceCommonPostScheduledExperimentsRequestSchema,
  SearchRelevanceCommonPutHybridOptimizerExperimentRequestSchema,
  SearchRelevanceCommonPutImportJudgmentsRequestSchema,
  SearchRelevanceCommonPutLLMJudgmentsRequestSchema,
  SearchRelevanceCommonPutPairwiseExperimentRequestSchema,
  SearchRelevanceCommonPutPointwiseExperimentRequestSchema,
  SearchRelevanceCommonPutQuerySetsRequestSchema,
  SearchRelevanceCommonPutSearchConfigurationRequestSchema,
  SearchRelevanceCommonPutUBIJudgmentsRequestSchema,
  SecurityCommonActionGroupSchema,
  SecurityCommonAllowListConfigSchema,
  SecurityCommonAuditConfigSchema,
  SecurityCommonChangePasswordRequestContentSchema,
  SecurityCommonConfigUpgradePayloadSchema,
  SecurityCommonCreateTenantParamsSchema,
  SecurityCommonDistinguishedNamesSchema,
  SecurityCommonDynamicConfigSchema,
  SecurityCommonMultiTenancyConfigSchema,
  SecurityCommonOBOTokenSchema,
  SecurityCommonPatchOperationSchema,
  SecurityCommonRoleMappingSchema,
  SecurityCommonRoleSchema,
  SecurityCommonUserSchema,
  SmCommonCreateUpdatePolicyRequestSchema,
  SnapshotCommonRepositorySchema,
  SnapshotCommonRepositorySettingsSchema,
  SqlCommonExplainSchema,
  SqlCommonQuerySchema,
  SqlCommonSqlCloseSchema,
  SqlCommonSqlSettingsPlainSchema,
  SqlCommonSqlSettingsSchema,
  SqlCommonStatsSchema,
  TransformsCommonTransformRequestSchema,
  WlmCommonQueryGroupCreateSchema,
  WlmCommonQueryGroupUpdateSchema,
} from './schemas'

export const AsynchronousSearchSearchRequestBodySchema = AsynchronousSearchCommonSearchSchema

export const BulkRequestBodySchema = t.Unknown()

export const BulkStreamRequestBodySchema = t.Unknown()

export const CatPitSegmentsRequestBodySchema = t.Object({ pit_id: t.Array(t.String()) })

export const ClearScrollRequestBodySchema = t.Object(
  { scroll_id: t.Optional(CommonScrollIdsSchema) },
  {
    description:
      'A comma-separated list of scroll IDs to clear if none was specified using the `scroll_id` parameter',
  },
)

export const ClusterAllocationExplainRequestBodySchema = t.Object(
  {
    current_node: t.Optional(
      t.String({
        description:
          'Specifies the node ID or the name of the node to only explain a shard that is currently located on the specified node.',
      }),
    ),
    index: t.Optional(CommonIndexNameSchema),
    primary: t.Optional(
      t.Boolean({
        description:
          'When `true`, returns a routing explanation for the primary shard based on the node ID.',
      }),
    ),
    shard: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Specifies the ID of the shard that you would like an explanation for.',
      }),
    ),
  },
  {
    description:
      'The index, shard, and primary flag for which to generate an explanation. Leave this empty to generate an explanation for the first unassigned shard.',
  },
)

export const ClusterDeleteWeightedRoutingRequestBodySchema = t.Object({
  _version: t.Optional(CommonVersionNumberSchema),
})

export const ClusterPutComponentTemplateRequestBodySchema = t.Object(
  {
    allow_auto_create: t.Optional(
      t.Boolean({
        description:
          'This setting overrides the `action.auto_create_index` cluster setting.\nWhen set to `true` in a component template, indexes are automatically created using that\ntemplate. When set to `false`, data streams matching the component template must always be explicitly created.',
      }),
    ),
    template: IndicesCommonIndexStateSchema,
    version: t.Optional(CommonVersionNumberSchema),
    _meta: t.Optional(CommonMetadataSchema),
  },
  { description: 'The template definition.' },
)

export const ClusterPutSettingsRequestBodySchema = t.Object(
  {
    persistent: t.Optional(t.Record(t.String(), t.Unknown())),
    transient: t.Optional(t.Record(t.String(), t.Unknown())),
  },
  { description: 'The cluster settings to update.' },
)

export const ClusterPutWeightedRoutingRequestBodySchema = t.Intersect([
  ClusterWeightedRoutingWeightsBaseSchema,
  t.Object({}),
])

export const ClusterRerouteRequestBodySchema = t.Object(
  {
    commands: t.Optional(
      t.Array(ClusterRerouteCommandSchema, {
        description:
          'Defines the reroute commands to perform, either `move`, `cancel`, or `allocate`.',
      }),
    ),
  },
  { description: 'The definition of `commands` to perform (`move`, `cancel`, `allocate`)' },
)

export const CountRequestBodySchema = t.Object(
  { query: t.Optional(CommonQueryDslQueryContainerSchema) },
  { description: 'Query to restrict the results specified with the Query DSL (optional)' },
)

export const CreateRequestBodySchema = t.Object({}, { description: 'The document' })

export const DeleteByQueryRequestBodySchema = t.Object(
  {
    max_docs: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of documents to delete.',
      }),
    ),
    query: t.Optional(CommonQueryDslQueryContainerSchema),
    slice: t.Optional(CommonSlicedScrollSchema),
  },
  { description: 'The search definition using the Query DSL' },
)

export const DeletePitRequestBodySchema = t.Object(
  { pit_id: t.Array(t.String()) },
  { description: 'The point-in-time ids to be deleted' },
)

export const ExplainRequestBodySchema = t.Object(
  { query: t.Optional(CommonQueryDslQueryContainerSchema) },
  { description: 'The query definition using the Query DSL' },
)

export const FieldCapsRequestBodySchema = t.Object(
  {
    fields: t.Optional(CommonFieldsSchema),
    index_filter: t.Optional(CommonQueryDslQueryContainerSchema),
  },
  { description: 'An index filter specified with the Query DSL' },
)

export const FlowFrameworkCreateRequestBodySchema = FlowFrameworkCommonFlowFrameworkCreateSchema

export const FlowFrameworkProvisionRequestBodySchema =
  FlowFrameworkCommonUserProvidedSubstitutionExpressionsSchema

export const FlowFrameworkSearchRequestBodySchema = FlowFrameworkCommonSearchWorkflowRequestSchema

export const FlowFrameworkSearchStateRequestBodySchema =
  FlowFrameworkCommonSearchWorkflowRequestSchema

export const FlowFrameworkUpdateRequestBodySchema = FlowFrameworkCommonFlowFrameworkUpdateSchema

export const GeospatialGeojsonUploadPostRequestBodySchema = GeospatialCommonGeoJSONRequestSchema

export const GeospatialGeojsonUploadPutRequestBodySchema = GeospatialCommonGeoJSONRequestSchema

export const GeospatialPutIp2geoDatasourceRequestBodySchema =
  GeospatialCommonPutIP2GeoDataSourceRequestSchema

export const GeospatialPutIp2geoDatasourceSettingsRequestBodySchema =
  GeospatialCommonPutIP2GeoDataSourceRequestSchema

export const IndexRequestBodySchema = t.Object({}, { description: 'The document' })

export const IndicesAnalyzeRequestBodySchema = t.Object(
  {
    analyzer: t.Optional(
      t.String({
        description:
          "The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that's been configured in the index.",
      }),
    ),
    attributes: t.Optional(
      t.Array(t.String(), {
        description:
          'Array of token attributes used to filter the output of the `explain` parameter.',
      }),
    ),
    char_filter: t.Optional(
      t.Array(CommonAnalysisCharFilterSchema, {
        description:
          'Array of character filters used to preprocess characters before the tokenizer.',
      }),
    ),
    explain: t.Optional(
      t.Boolean({
        description: 'If `true`, the response includes token attributes and additional details.',
      }),
    ),
    field: t.Optional(CommonFieldSchema),
    filter: t.Optional(
      t.Array(CommonAnalysisTokenFilterSchema, {
        description: 'Array of token filters used to apply after the tokenizer.',
      }),
    ),
    normalizer: t.Optional(
      t.String({ description: 'Normalizer to use to convert text into a single token.' }),
    ),
    text: t.Optional(IndicesAnalyzeTextToAnalyzeSchema),
    tokenizer: t.Optional(CommonAnalysisTokenizerSchema),
  },
  {
    description:
      'Define analyzer/tokenizer parameters and the text on which the analysis should be performed',
  },
)

export const IndicesCloneRequestBodySchema = t.Object(
  {
    aliases: t.Optional(
      t.Record(t.String(), IndicesCommonAliasSchema, {
        description: 'Aliases for the resulting index.',
      }),
    ),
    settings: t.Optional(
      t.Object({}, { description: 'Configuration options for the target index.' }),
    ),
  },
  { description: 'The configuration for the target index (`settings` and `aliases`)' },
)

export const IndicesCreateRequestBodySchema = t.Object(
  {
    aliases: t.Optional(
      t.Record(t.String(), IndicesCommonAliasSchema, { description: 'Aliases for the index.' }),
    ),
    mappings: t.Optional(CommonMappingTypeMappingSchema),
    settings: t.Optional(IndicesCommonIndexSettingsSchema),
  },
  { description: 'The configuration for the index (`settings` and `mappings`)' },
)

export const IndicesCreateDataStreamRequestBodySchema = t.Object(
  {},
  { description: 'The data stream definition' },
)

export const IndicesPutAliasRequestBodySchema = t.Object(
  {
    alias: t.Optional(t.String()),
    filter: t.Optional(CommonQueryDslQueryContainerSchema),
    index: t.Optional(t.String()),
    index_routing: t.Optional(CommonRoutingSchema),
    is_write_index: t.Optional(
      t.Boolean({
        description:
          "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
      }),
    ),
    routing: t.Optional(CommonRoutingSchema),
    search_routing: t.Optional(CommonRoutingSchema),
    is_hidden: t.Optional(
      t.Boolean({ description: 'If `true`, the alias will be hidden`.', default: false }),
    ),
  },
  { description: 'The settings for the alias, such as `routing` or `filter`' },
)

export const IndicesPutIndexTemplateRequestBodySchema = t.Object(
  {
    index_patterns: t.Optional(CommonIndicesSchema),
    composed_of: t.Optional(
      t.Array(CommonNameSchema, {
        description:
          'An ordered list of component template names.\nComponent templates are merged in the order specified, meaning that the last component template specified has the highest precedence.',
      }),
    ),
    template: t.Optional(IndicesPutIndexTemplateIndexTemplateMappingSchema),
    data_stream: t.Optional(IndicesCommonIndexTemplateDataStreamConfigurationSchema),
    priority: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Priority to determine index template precedence when a new data stream or index is created.\nThe index template with the highest priority is chosen.\nIf no priority is specified the template is treated as though it is of priority 0 (lowest priority).\nThis number is not automatically generated by OpenSearch.',
      }),
    ),
    version: t.Optional(CommonVersionNumberSchema),
    _meta: t.Optional(CommonMetadataSchema),
  },
  { description: 'The template definition' },
)

export const IndicesPutMappingRequestBodySchema = t.Object(
  {
    date_detection: t.Optional(
      t.Boolean({ description: 'Controls whether dynamic date detection is enabled.' }),
    ),
    dynamic: t.Optional(CommonMappingDynamicMappingSchema),
    dynamic_date_formats: t.Optional(
      t.Array(t.String(), {
        description:
          'If date detection is enabled then new string fields are checked\nagainst `dynamic_date_formats` and if the value matches then\na new date field is added instead of string.',
      }),
    ),
    dynamic_templates: t.Optional(
      t.Union(
        [
          t.Record(t.String(), CommonMappingDynamicTemplateSchema),
          t.Array(t.Record(t.String(), CommonMappingDynamicTemplateSchema)),
        ],
        { description: 'Specify dynamic templates for the mapping.' },
      ),
    ),
    _field_names: t.Optional(CommonMappingFieldNamesFieldSchema),
    _meta: t.Optional(CommonMetadataSchema),
    numeric_detection: t.Optional(
      t.Boolean({
        description: 'Automatically map strings into numeric data types for all fields.',
      }),
    ),
    properties: t.Optional(
      t.Record(t.String(), CommonMappingPropertySchema, {
        description:
          'Mapping for a field. For new fields, this mapping can include:\n\n- Field name\n- Field data type\n- Mapping parameters',
      }),
    ),
    _routing: t.Optional(CommonMappingRoutingFieldSchema),
    _source: t.Optional(CommonMappingSourceFieldSchema),
  },
  { description: 'The mapping definition' },
)

export const IndicesPutSettingsRequestBodySchema = IndicesCommonIndexSettingsSchema

export const IndicesPutTemplateRequestBodySchema = t.Object(
  {
    aliases: t.Optional(
      t.Record(t.String(), IndicesCommonAliasSchema, { description: 'Aliases for the index.' }),
    ),
    index_patterns: t.Optional(CommonStringOrStringArraySchema),
    mappings: t.Optional(CommonMappingTypeMappingSchema),
    order: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Order in which OpenSearch applies this template if index\nmatches multiple templates.\n\nTemplates with lower 'order' values are merged first. Templates with higher\n'order' values are merged later, overriding templates with lower values.",
      }),
    ),
    settings: t.Optional(t.Object({}, { description: 'Configuration options for the index.' })),
    version: t.Optional(CommonVersionNumberSchema),
  },
  { description: 'The template definition' },
)

export const IndicesRolloverRequestBodySchema = t.Object(
  {
    aliases: t.Optional(
      t.Record(t.String(), IndicesCommonAliasSchema, {
        description: 'Aliases for the target index.\nData streams do not support this parameter.',
      }),
    ),
    conditions: t.Optional(IndicesRolloverRolloverConditionsSchema),
    mappings: t.Optional(CommonMappingTypeMappingSchema),
    settings: t.Optional(
      t.Object(
        {},
        {
          description:
            'Configuration options for the index.\nData streams do not support this parameter.',
        },
      ),
    ),
  },
  { description: 'The conditions that needs to be met for executing rollover' },
)

export const IndicesShrinkRequestBodySchema = t.Object(
  {
    aliases: t.Optional(
      t.Record(t.String(), IndicesCommonAliasSchema, {
        description: 'The key is the alias name.\nIndex alias names support date math.',
      }),
    ),
    settings: t.Optional(
      t.Object({}, { description: 'Configuration options for the target index.' }),
    ),
  },
  { description: 'The configuration for the target index (`settings` and `aliases`)' },
)

export const IndicesSimulateIndexTemplateRequestBodySchema = t.Object(
  {
    allow_auto_create: t.Optional(
      t.Boolean({
        description:
          'This setting overrides the value of the `action.auto_create_index` cluster setting.\nIf set to `true` in a template, then indexes can be automatically created using that template even if auto-creation of indexes is disabled using `actions.auto_create_index`.\nIf set to `false`, then indexes or data streams matching the template must always be explicitly created, and may never be automatically created.',
      }),
    ),
    index_patterns: t.Optional(CommonIndicesSchema),
    composed_of: t.Optional(
      t.Array(CommonNameSchema, {
        description:
          'An ordered list of component template names.\nComponent templates are merged in the order specified, meaning that the last component template specified has the highest precedence.',
      }),
    ),
    template: t.Optional(IndicesPutIndexTemplateIndexTemplateMappingSchema),
    data_stream: t.Optional(IndicesCommonIndexTemplateDataStreamConfigurationSchema),
    priority: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Priority to determine index template precedence when a new data stream or index is created.\nThe index template with the highest priority is chosen.\nIf no priority is specified the template is treated as though it is of priority 0 (lowest priority).\nThis number is not automatically generated by OpenSearch.',
      }),
    ),
    version: t.Optional(CommonVersionNumberSchema),
    _meta: t.Optional(CommonMetadataSchema),
  },
  {
    description:
      'New index template definition, which will be included in the simulation, as if it already exists in the system',
  },
)

export const IndicesSimulateTemplateRequestBodySchema = IndicesCommonIndexTemplateSchema

export const IndicesSplitRequestBodySchema = t.Object(
  {
    aliases: t.Optional(
      t.Record(t.String(), IndicesCommonAliasSchema, {
        description: 'Aliases for the resulting index.',
      }),
    ),
    settings: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'Configuration options for the target index.',
      }),
    ),
  },
  { description: 'The configuration for the target index (`settings` and `aliases`)' },
)

export const IndicesUpdateAliasesRequestBodySchema = t.Object(
  {
    actions: t.Optional(
      t.Array(IndicesUpdateAliasesActionSchema, { description: 'Actions to perform.' }),
    ),
  },
  { description: 'The definition of `actions` to perform' },
)

export const IndicesValidateQueryRequestBodySchema = t.Object(
  { query: t.Optional(CommonQueryDslQueryContainerSchema) },
  { description: 'The query definition specified with the Query DSL' },
)

export const IngestPutPipelineRequestBodySchema = t.Object(
  {
    _meta: t.Optional(CommonMetadataSchema),
    description: t.Optional(t.String({ description: 'The description for the ingest pipeline.' })),
    on_failure: t.Optional(
      t.Array(IngestCommonProcessorContainerSchema, {
        description:
          "The new processor to run immediately after another processor fails. The processors specified in the `on_failure` parameter run sequentially in the order specified. \nIf no pipeline are specified in `on_failure` array is specified, OpenSearch will not attempt to run the pipeline's remaining processors.",
      }),
    ),
    processors: t.Optional(
      t.Array(IngestCommonProcessorContainerSchema, {
        description:
          'The processors used to perform transformations on documents before indexing. Processors run sequentially in the order specified.',
      }),
    ),
    version: t.Optional(CommonVersionNumberSchema),
  },
  { description: 'The ingest definition.' },
)

export const IngestSimulateRequestBodySchema = t.Object(
  {
    docs: t.Optional(
      t.Array(IngestSimulateDocumentSchema, {
        description: 'A list of sample documents to test in the pipeline.',
      }),
    ),
    pipeline: t.Optional(IngestCommonPipelineSchema),
  },
  { description: 'The simulate definition' },
)

export const IngestionResumeRequestBodySchema = IngestionCommonResumeIngestionRequestSchema

export const IsmAddPolicyRequestBodySchema = IsmCommonAddPolicyRequestSchema

export const IsmChangePolicyRequestBodySchema = IsmCommonChangePolicyRequestSchema

export const IsmExplainPolicyRequestBodySchema = t.Unknown()

export const IsmPutPoliciesRequestBodySchema = IsmCommonPolicyEnvelopeSchema

export const IsmPutPolicyRequestBodySchema = IsmCommonPolicyEnvelopeSchema

export const IsmRetryIndexRequestBodySchema = IsmCommonRetryIndexRequestSchema

export const KnnSearchModelsRequestBodySchema = t.Object({})

export const KnnTrainModelRequestBodySchema = KnnCommonTrainedModelSchema

export const LtrAddFeaturesToSetRequestBodySchema = t.Object({})

export const LtrCreateFeatureRequestBodySchema = t.Object({})

export const LtrCreateFeaturesetRequestBodySchema = t.Object({})

export const LtrCreateModelRequestBodySchema = t.Object({})

export const LtrCreateModelFromSetRequestBodySchema = t.Object({})

export const LtrUpdateFeatureRequestBodySchema = t.Object({})

export const LtrUpdateFeaturesetRequestBodySchema = t.Object({})

export const MgetRequestBodySchema = t.Object(
  {
    docs: t.Optional(
      t.Array(CoreMgetOperationSchema, {
        description:
          'The documents you want to retrieve. Required if no index is specified in the request URI.',
      }),
    ),
    ids: t.Optional(CommonIdsSchema),
  },
  {
    description:
      'Document identifiers; can be either `docs` (containing full document information) or `ids` (when index is provided in the URL.',
  },
)

export const MlAddAgenticMemoryRequestBodySchema = t.Object({
  messages: t.Optional(t.Array(MlCommonMessageSchema)),
  structured_data: t.Optional(t.Object({})),
  binary_data: t.Optional(
    t.String({ description: 'Binary data content encoded as Base64 string.' }),
  ),
  payload_type: t.Optional(t.String({ description: 'The type of payload.' })),
  namespace: t.Optional(MlCommonNamespaceSchema),
  metadata: t.Optional(MlCommonMetadataSchema),
  tags: t.Optional(t.Object({})),
  infer: t.Optional(t.Boolean({ description: 'Whether to use LLM to extract key information.' })),
})

export const MlChunkModelRequestBodySchema = t.Object({
  chunk: t.String({ description: 'The model chunk.' }),
})

export const MlCreateConnectorRequestBodySchema = t.Object({
  name: t.String(),
  description: t.String(),
  version: t.Integer({ maximum: 9007199254740991 }),
  protocol: MlCommonConnectorProtocolSchema,
  credential: MlCommonCredentialSchema,
  parameters: MlCommonParametersSchema,
  client_config: t.Optional(MlCommonClientConfigSchema),
  actions: t.Array(MlCommonActionSchema),
})

export const MlCreateControllerRequestBodySchema = t.Object({
  user_rate_limiter: t.Optional(t.Record(t.String(), MlCommonRateLimiterSchema)),
})

export const MlCreateMemoryRequestBodySchema = t.Object({ name: t.Optional(CommonNameSchema) })

export const MlCreateMemoryContainerRequestBodySchema = t.Object({
  name: CommonNameSchema,
  description: t.Optional(t.String()),
  configuration: MlCommonMemoryContainerConfigurationSchema,
})

export const MlCreateMemoryContainerSessionRequestBodySchema = t.Object({
  session_id: t.Optional(t.String({ description: 'Custom session ID.' })),
  summary: t.Optional(t.String({ description: 'Session summary or description.' })),
  metadata: t.Optional(MlCommonMetadataSchema),
  namespace: t.Optional(MlCommonNamespaceSchema),
})

export const MlCreateMessageRequestBodySchema = t.Object({
  input: t.Optional(t.String({ description: 'The question in the message.' })),
  prompt_template: t.Optional(t.String({ description: 'The prompt template.' })),
  response: t.Optional(t.String({ description: 'The answer to the question.' })),
  origin: t.Optional(t.String({ description: 'The system name that generated the response.' })),
  additional_info: t.Optional(MlCommonAdditionalInfoSchema),
})

export const MlCreateModelMetaRequestBodySchema = t.Object({
  name: t.String({ description: 'The model name.' }),
  version: CommonVersionStringSchema,
  function_name: t.Optional(MlCommonFunctionNameSchema),
  model_format: MlCommonModelFormatSchema,
  model_group_id: t.Optional(CommonIdSchema),
  model_content_hash_value: t.String({ description: 'The model content hash value.' }),
  model_config: MlCommonModelConfigSchema,
  total_chunks: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Number of chunks the model is split into.',
  }),
  url: t.Optional(t.String({ description: 'The model URL.' })),
  description: t.Optional(t.String({ description: 'The model description.' })),
})

export const MlDeleteAgenticMemoryQueryRequestBodySchema = t.Object({
  query: t.Optional(CommonQueryDslQueryContainerSchema),
})

export const MlExecuteAgentRequestBodySchema = t.Object({
  parameters: MlCommonParametersSchema,
  'parameters.verbose': t.Optional(
    t.Boolean({ description: 'Whether to provide verbose output.' }),
  ),
})

export const MlExecuteAgentStreamRequestBodySchema = t.Object(
  { parameters: MlCommonParametersSchema },
  { title: 'MLExecuteAgentStreamRequestBody' },
)

export const MlExecuteAlgorithmRequestBodySchema = t.Object({
  operation: t.Optional(MlCommonLocalSampleCalculatorOperationSchema),
  input_data: t.Optional(t.Array(t.Number(), { description: 'The input data.' })),
  index_name: t.Optional(t.String({ description: 'The index name.' })),
  attribute_field_names: t.Optional(
    t.Array(t.String(), { description: 'The attribute field names' }),
  ),
  aggregations: t.Optional(t.Array(MlCommonAggregationSchema)),
  time_field_name: t.Optional(t.String({ description: 'The time field name.' })),
  start_time: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The start time.' }),
  ),
  end_time: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The end time.' }),
  ),
  min_time_interval: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The minimum time interval.',
    }),
  ),
  num_outputs: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of outputs.',
    }),
  ),
  metrics: t.Optional(t.Array(t.Array(t.Number()), { description: 'The metrics input.' })),
})

export const MlExecuteToolRequestBodySchema = t.Object({
  parameters: t.Optional(MlCommonParametersSchema),
})

export const MlGetProfileRequestBodySchema = MlCommonProfileRequestSchema

export const MlGetProfileModelsRequestBodySchema = MlCommonProfileRequestSchema

export const MlGetProfileTasksRequestBodySchema = MlCommonProfileRequestSchema

export const MlPredictRequestBodySchema = t.Object({
  input_query: t.Optional(MlCommonInputQuerySchema),
  input_index: t.Optional(t.Array(t.String(), { description: 'The input index.' })),
  text_docs: t.Optional(t.Array(t.String(), { description: 'The text documents.' })),
  return_number: t.Optional(t.Boolean({ description: 'Whether to return bytes in model output.' })),
  target_response: t.Optional(t.Array(t.String(), { description: 'The target response.' })),
})

export const MlPredictModelRequestBodySchema = t.Object({
  query_text: t.Optional(t.String({ description: 'The query text.' })),
  text_docs: t.Array(t.String(), { description: 'The text documents.' }),
})

export const MlPredictModelStreamRequestBodySchema = t.Object(
  { parameters: MlCommonParametersSchema },
  { title: 'MLPredictModelStreamRequestBody' },
)

export const MlRegisterAgentsRequestBodySchema = t.Object({
  name: t.String(),
  type: t.String(),
  description: t.Optional(t.String()),
  tools: t.Optional(t.Array(MlCommonToolItemsSchema)),
  parameters: t.Optional(MlCommonParametersSchema),
  app_type: t.Optional(t.String()),
  memory: t.Optional(MlCommonMemorySchema),
  llm: t.Optional(MlCommonLLMSchema),
})

export const MlRegisterModelRequestBodySchema = t.Object({
  name: t.String({ description: 'The model name.' }),
  version: t.Optional(CommonVersionStringSchema),
  model_format: t.Optional(MlCommonModelFormatSchema),
  description: t.Optional(t.String({ description: 'The model description.' })),
  model_group_id: t.Optional(CommonIdSchema),
  model_content_hash_value: t.Optional(t.String({ description: 'The model content hash value.' })),
  model_config: t.Optional(MlCommonModelConfigSchema),
  url: t.Optional(t.String({ description: 'The model URL.' })),
  function_name: t.Optional(t.String({ description: 'The function name.' })),
  connector_id: t.Optional(t.String({ description: 'The connector ID.' })),
})

export const MlRegisterModelGroupRequestBodySchema = t.Object({
  name: t.String({ description: 'The model group name.' }),
  description: t.Optional(t.String({ description: 'The model group description.' })),
  access_mode: t.Optional(MlCommonModelGroupAccessModeSchema),
  backend_roles: t.Optional(t.Array(t.String(), { description: 'The backend roles.' })),
  add_all_backend_roles: t.Optional(t.Boolean({ description: 'The add all backend roles.' })),
})

export const MlRegisterModelMetaRequestBodySchema = t.Object({
  name: t.String({ description: 'The model name.' }),
  version: CommonVersionStringSchema,
  function_name: t.Optional(MlCommonFunctionNameSchema),
  model_format: MlCommonModelFormatSchema,
  model_group_id: t.Optional(CommonIdSchema),
  model_content_hash_value: t.String({ description: 'The model content hash value.' }),
  model_config: MlCommonModelConfigSchema,
  total_chunks: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Number of chunks the model is split into.',
  }),
  url: t.Optional(t.String({ description: 'The model URL.' })),
  description: t.Optional(t.String({ description: 'The model description.' })),
})

export const MlSearchAgenticMemoryRequestBodySchema = t.Object({
  query: t.Optional(CommonQueryDslQueryContainerSchema),
  size: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of memory containers to return.',
    }),
  ),
  sort: t.Optional(CommonSortSchema),
})

export const MlSearchAgentsRequestBodySchema = t.Object({
  query: t.Optional(CommonQueryDslQueryContainerSchema),
  size: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of agents to return.',
    }),
  ),
  sort: t.Optional(CommonSortSchema),
})

export const MlSearchConnectorsRequestBodySchema = t.Object({
  query: t.Optional(CommonQueryDslQueryContainerSchema),
  size: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of connectors to return.',
    }),
  ),
  sort: t.Optional(CommonSortSchema),
})

export const MlSearchMemoryRequestBodySchema = t.Object({
  query: t.Optional(CommonQueryDslQueryContainerSchema),
  size: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of memories to return.',
    }),
  ),
  sort: t.Optional(CommonSortSchema),
})

export const MlSearchMemoryContainerRequestBodySchema = t.Object({
  query: t.Optional(CommonQueryDslQueryContainerSchema),
  size: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of memory containers to return.',
    }),
  ),
  sort: t.Optional(CommonSortSchema),
})

export const MlSearchMessageRequestBodySchema = t.Object({
  query: t.Optional(CommonQueryDslQueryContainerSchema),
  size: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of messages to return.',
    }),
  ),
  sort: t.Optional(CommonSortSchema),
})

export const MlSearchModelGroupRequestBodySchema = t.Object({
  query: t.Optional(CommonQueryDslQueryContainerSchema),
  size: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of model groups to return.',
    }),
  ),
  sort: t.Optional(CommonSortSchema),
})

export const MlSearchModelsRequestBodySchema = t.Object({
  query: t.Optional(CommonQueryDslQueryContainerSchema),
  size: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of models to return.',
    }),
  ),
  sort: t.Optional(CommonSortSchema),
})

export const MlSearchTasksRequestBodySchema = t.Object({
  query: t.Optional(CommonQueryDslQueryContainerSchema),
  size: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of tasks to return.',
    }),
  ),
  sort: t.Optional(CommonSortSchema),
})

export const MlTrainRequestBodySchema = t.Object({
  parameters: t.Optional(MlCommonTrainParametersSchema),
  input_query: t.Optional(MlCommonInputQuerySchema),
  input_index: t.Optional(t.Array(t.String(), { description: 'The input index.' })),
})

export const MlTrainPredictRequestBodySchema = t.Object({
  parameters: t.Optional(MlCommonTrainParametersSchema),
  input_query: t.Optional(MlCommonInputQuerySchema),
  input_index: t.Optional(t.Array(t.String(), { description: 'The input index.' })),
  input_data: t.Optional(MlCommonPredictionResultSchema),
})

export const MlUndeployModelRequestBodySchema = t.Object({
  node_ids: t.Optional(t.Array(CommonIdSchema)),
  model_ids: t.Optional(t.Array(CommonIdSchema)),
})

export const MlUnloadModelRequestBodySchema = t.Object({
  node_ids: t.Optional(t.Array(CommonIdSchema)),
  model_ids: t.Optional(t.Array(CommonIdSchema)),
})

export const MlUpdateAgenticMemoryRequestBodySchema = t.Object({
  additional_info: t.Optional(MlCommonAdditionalInfoSchema),
  agents: t.Optional(t.Object({})),
  binary_data: t.Optional(t.Object({})),
  memory: t.Optional(t.String({ description: 'The updated memory content.' })),
  messages: t.Optional(t.Array(MlCommonMessageSchema)),
  metadata: t.Optional(MlCommonMetadataSchema),
  structured_data: t.Optional(t.Object({})),
  summary: t.Optional(t.String({ description: 'The summary of the session.' })),
  tags: t.Optional(t.Object({})),
})

export const MlUpdateConnectorRequestBodySchema = t.Object({
  name: t.Optional(CommonNameSchema),
  description: t.Optional(t.String({ description: 'The connector description.' })),
  version: t.Optional(CommonVersionNumberSchema),
  protocol: t.Optional(MlCommonConnectorProtocolSchema),
  parameters: t.Optional(MlCommonParametersSchema),
  credential: t.Optional(MlCommonCredentialSchema),
  actions: t.Optional(t.Array(MlCommonActionSchema)),
  backend_roles: t.Optional(t.Array(t.String(), { description: 'The backend roles.' })),
  access_mode: t.Optional(MlCommonModelGroupAccessModeSchema),
  'parameters.skip_validating_missing_parameters': t.Optional(
    t.Boolean({ description: 'Whether to skip validating missing parameters.' }),
  ),
})

export const MlUpdateControllerRequestBodySchema = t.Object({
  user_rate_limiter: t.Optional(t.Record(t.String(), MlCommonRateLimiterSchema)),
  model_id: t.Optional(CommonNameSchema),
})

export const MlUpdateMemoryRequestBodySchema = t.Object({ name: t.Optional(CommonNameSchema) })

export const MlUpdateMemoryContainerRequestBodySchema = t.Object({
  name: t.Optional(CommonNameSchema),
  description: t.Optional(t.String()),
  configuration: t.Optional(MlCommonMemoryContainerConfigurationSchema),
})

export const MlUpdateMessageRequestBodySchema = t.Object({
  input: t.Optional(t.String({ description: 'The question in the message.' })),
  prompt_template: t.Optional(t.String({ description: 'The prompt template.' })),
  response: t.Optional(t.String({ description: 'The answer to the question.' })),
  origin: t.Optional(t.String({ description: 'The system name that generated the response.' })),
  additional_info: t.Optional(MlCommonAdditionalInfoSchema),
})

export const MlUpdateModelRequestBodySchema = t.Object({
  connector: t.Optional(t.Object({}, { description: 'The connector to use for the model.' })),
  connector_id: t.Optional(t.String({ description: 'The connector ID.' })),
  is_enabled: t.Optional(t.Boolean({ description: 'Whether the model is enabled.' })),
  description: t.Optional(t.String({ description: 'The model description.' })),
  model_config: t.Optional(MlCommonModelConfigSchema),
  name: t.Optional(t.String({ description: 'The model name.' })),
  rate_limiter: t.Optional(MlCommonRateLimiterSchema),
  guardrails: t.Optional(MlCommonGuardrailsSchema),
  interface: t.Optional(t.Object({}, { description: 'The model interface.' })),
})

export const MlUpdateModelGroupRequestBodySchema = t.Object({
  name: t.Optional(t.String({ description: 'The model group name.' })),
  description: t.Optional(t.String({ description: 'The model group description.' })),
  add_all_backend_roles: t.Optional(
    t.Boolean({ description: 'Whether to include all backend roles.' }),
  ),
  model_access_name: t.Optional(t.String({ description: 'The model access name' })),
  backend_roles: t.Optional(t.Array(t.String(), { description: 'The backend roles.' })),
  add_backend_roles: t.Optional(t.Array(t.String(), { description: 'The backend roles to add.' })),
})

export const MlUploadChunkRequestBodySchema = t.Object({
  chunk: t.String({ description: 'The model chunk.' }),
})

export const MlUploadModelRequestBodySchema = t.Object({
  name: t.String({ description: 'The model name.' }),
  version: CommonVersionStringSchema,
  model_format: t.Optional(MlCommonModelFormatSchema),
  description: t.Optional(t.String({ description: 'The model description.' })),
  model_group_id: t.Optional(CommonIdSchema),
})

export const MsearchRequestBodySchema = t.Unknown()

export const MsearchTemplateRequestBodySchema = t.Unknown()

export const MtermvectorsRequestBodySchema = t.Object(
  {
    docs: t.Optional(
      t.Array(CoreMtermvectorsOperationSchema, {
        description: 'Array of existing or artificial documents.',
      }),
    ),
    ids: t.Optional(
      t.Array(CommonIdSchema, {
        description:
          "Simplified syntax to specify documents by their ID if they're in the same index.",
      }),
    ),
  },
  {
    description:
      'Define ids, documents, parameters or a list of parameters per document here. You must at least provide a list of document ids. See documentation.',
  },
)

export const NodesReloadSecureSettingsRequestBodySchema = t.Object(
  { secure_settings_password: t.Optional(CommonPasswordSchema) },
  { description: 'An object containing the password for the OpenSearch keystore.' },
)

export const NotificationsCreateConfigRequestBodySchema =
  NotificationsCommonNotificationsConfigSchema

export const NotificationsGetConfigsRequestBodySchema = t.Object({
  config_id_list: t.Optional(t.Array(t.String())),
  sort_field: t.Optional(t.String()),
  sort_order: t.Optional(t.String()),
  from_index: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  max_items: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const NotificationsUpdateConfigRequestBodySchema =
  NotificationsCommonNotificationsConfigSchema

export const ObservabilityCreateObjectRequestBodySchema =
  ObservabilityCommonObservabilityObjectSchema

export const ObservabilityUpdateObjectRequestBodySchema =
  ObservabilityCommonObservabilityObjectSchema

export const PplExplainRequestBodySchema = SqlCommonExplainSchema

export const PplPostStatsRequestBodySchema = SqlCommonStatsSchema

export const PplQueryRequestBodySchema = SqlCommonQuerySchema

export const PutScriptRequestBodySchema = t.Object(
  { script: CommonStoredScriptSchema },
  { description: 'The document' },
)

export const QueryDatasourcesCreateRequestBodySchema = QueryCommonDataSourceSchema

export const QueryDatasourcesUpdateRequestBodySchema = QueryCommonDataSourceSchema

export const RankEvalRequestBodySchema = t.Object(
  {
    requests: t.Array(CoreRankEvalRankEvalRequestItemSchema, {
      description: 'A set of typical search requests, together with their provided ratings.',
    }),
    metric: t.Optional(CoreRankEvalRankEvalMetricSchema),
  },
  {
    description:
      'The ranking evaluation search definition, including search requests, document ratings and ranking metric definition.',
  },
)

export const ReindexRequestBodySchema = t.Object(
  {
    conflicts: t.Optional(CommonConflictsSchema),
    dest: CoreReindexDestinationSchema,
    max_docs: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of documents to reindex.',
      }),
    ),
    script: t.Optional(CommonScriptSchema),
    size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    source: CoreReindexSourceSchema,
  },
  {
    description:
      'The search definition using the Query DSL and the prototype for the index request.',
  },
)

export const RemoteStoreRestoreRequestBodySchema = t.Object(
  { indices: t.Array(t.String()) },
  { description: 'Comma-separated list of index IDs' },
)

export const RenderSearchTemplateRequestBodySchema = t.Object(
  {
    id: t.Optional(CommonIdSchema),
    params: t.Optional(
      t.Object(
        {},
        {
          description:
            'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
        },
      ),
    ),
    source: t.Optional(
      t.String({
        description:
          'An inline search template.\nSupports the same parameters as the search API request body.\nThese parameters also support Mustache variables.\nIf no `id` or `<templated-id>` is specified, this parameter is required.',
      }),
    ),
  },
  { description: 'The search definition template and its parameters.' },
)

export const ReplicationCreateReplicationRuleRequestBodySchema =
  ReplicationCommonCreateReplicationRuleSchema

export const ReplicationDeleteReplicationRuleRequestBodySchema =
  ReplicationCommonDeleteReplicationRuleSchema

export const ReplicationPauseRequestBodySchema = t.Object({})

export const ReplicationResumeRequestBodySchema = t.Object({})

export const ReplicationStartRequestBodySchema = ReplicationCommonReplicationSchema

export const ReplicationStopRequestBodySchema = t.Object({})

export const ReplicationUpdateSettingsRequestBodySchema = ReplicationCommonUpdateSettingsSchema

export const RollupsPutRequestBodySchema = RollupsCommonRollupEntitySchema

export const ScriptsPainlessExecuteRequestBodySchema = t.Object(
  {
    context: t.Optional(t.String({ description: 'The context that the script should run in.' })),
    context_setup: t.Optional(CoreScriptsPainlessExecutePainlessContextSetupSchema),
    script: t.Optional(CommonInlineScriptSchema),
  },
  { description: 'The script to execute' },
)

export const ScrollRequestBodySchema = t.Object({
  scroll: t.Optional(CommonDurationSchema),
  scroll_id: t.Optional(CommonScrollIdSchema),
})

export const SearchRequestBodySchema = t.Object(
  {
    aggregations: t.Optional(
      t.Record(t.String(), CommonAggregationsAggregationContainerSchema, {
        description: 'Defines the aggregations that are run as part of the search request.',
      }),
    ),
    aggs: t.Optional(
      t.Record(t.String(), CommonAggregationsAggregationContainerSchema, {
        description: 'Defines the aggregations that are run as part of the search request.',
      }),
    ),
    collapse: t.Optional(CoreSearchFieldCollapseSchema),
    explain: t.Optional(
      t.Boolean({
        description:
          'If `true`, returns detailed information about score computation as part of a hit.',
      }),
    ),
    ext: t.Optional(
      t.Object(
        {},
        { description: 'Configuration of search extensions defined by OpenSearch plugins.' },
      ),
    ),
    from: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Starting document offset.\nNeeds to be non-negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
      }),
    ),
    highlight: t.Optional(CoreSearchHighlightSchema),
    track_total_hits: t.Optional(CoreSearchTrackHitsSchema),
    indices_boost: t.Optional(
      t.Array(t.Record(t.String(), t.Number({ format: 'float' })), {
        description: 'Boosts the `_score` of documents from specified indexes.',
      }),
    ),
    docvalue_fields: t.Optional(
      t.Array(CommonQueryDslFieldAndFormatSchema, {
        description:
          'Array of wildcard (`*`) patterns.\nThe request returns doc values for field names matching these patterns in the `hits.fields` property of the response.',
      }),
    ),
    min_score: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in the search results.',
      }),
    ),
    post_filter: t.Optional(CommonQueryDslQueryContainerSchema),
    profile: t.Optional(
      t.Boolean({
        description:
          'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
      }),
    ),
    search_pipeline: t.Optional(
      t.String({
        description: 'Customizable sequence of processing stages applied to search queries.',
      }),
    ),
    verbose_pipeline: t.Optional(
      t.Boolean({ description: 'Enables or disables verbose mode for the search pipeline.' }),
    ),
    query: t.Optional(CommonQueryDslQueryContainerSchema),
    rescore: t.Optional(
      t.Union([CoreSearchRescoreSchema, t.Array(CoreSearchRescoreSchema)], {
        description:
          'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
      }),
    ),
    script_fields: t.Optional(
      t.Record(t.String(), CommonScriptFieldSchema, {
        description: 'Retrieve a script evaluation (based on different fields) for each hit.',
      }),
    ),
    search_after: t.Optional(CommonSortResultsSchema),
    size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of hits to return.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
      }),
    ),
    slice: t.Optional(CommonSlicedScrollSchema),
    sort: t.Optional(CommonSortSchema),
    _source: t.Optional(CoreSearchSourceConfigSchema),
    fields: t.Optional(
      t.Array(CommonQueryDslFieldAndFormatSchema, {
        description:
          'Array of wildcard (`*`) patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
      }),
    ),
    suggest: t.Optional(CoreSearchSuggesterSchema),
    terminate_after: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Maximum number of documents to collect for each shard.\nIf a query reaches this limit, OpenSearch terminates the query early.\nOpenSearch collects documents before sorting.\nUse with caution.\nOpenSearch applies this parameter to each shard handling the request.\nWhen possible, let OpenSearch perform early termination automatically.\nAvoid specifying this parameter for requests that target data streams with backing indexes across multiple data tiers.\nIf set to `0` (default), the query does not terminate early.',
      }),
    ),
    timeout: t.Optional(
      t.String({
        description:
          'Specifies the period of time to wait for a response from each shard.\nIf no response is received before the timeout expires, the request fails and returns an error.\nDefaults to no timeout.',
      }),
    ),
    track_scores: t.Optional(
      t.Boolean({
        description:
          'If `true`, calculate and return document scores, even if the scores are not used for sorting.',
      }),
    ),
    include_named_queries_score: t.Optional(
      t.Boolean({ description: 'Whether to return scores with named queries. Default is false.' }),
    ),
    version: t.Optional(
      t.Boolean({ description: 'If `true`, returns document version as part of a hit.' }),
    ),
    seq_no_primary_term: t.Optional(
      t.Boolean({
        description:
          'If `true`, returns sequence number and primary term of the last modification of each hit.',
      }),
    ),
    stored_fields: t.Optional(CommonFieldsSchema),
    pit: t.Optional(CoreSearchPointInTimeReferenceSchema),
    stats: t.Optional(
      t.Array(t.String(), {
        description:
          'Stats groups to associate with the search.\nEach group maintains a statistics aggregation for its associated searches.\nYou can retrieve these stats using the indexes stats API.',
      }),
    ),
    derived: t.Optional(t.Record(t.String(), CommonDerivedFieldSchema)),
  },
  { title: 'SearchRequestBody', description: 'The search definition using the Query DSL' },
)

export const SearchPipelinePutRequestBodySchema = SearchPipelineCommonSearchPipelineStructureSchema

export const SearchRelevancePostQuerySetsRequestBodySchema =
  SearchRelevanceCommonPostQuerySetsRequestSchema

export const SearchRelevancePostScheduledExperimentsRequestBodySchema =
  SearchRelevanceCommonPostScheduledExperimentsRequestSchema

export const SearchRelevancePutExperimentsRequestBodySchema = t.Union([
  SearchRelevanceCommonPutHybridOptimizerExperimentRequestSchema,
  SearchRelevanceCommonPutPointwiseExperimentRequestSchema,
  SearchRelevanceCommonPutPairwiseExperimentRequestSchema,
])

export const SearchRelevancePutJudgmentsRequestBodySchema = t.Union([
  SearchRelevanceCommonPutLLMJudgmentsRequestSchema,
  SearchRelevanceCommonPutUBIJudgmentsRequestSchema,
  SearchRelevanceCommonPutImportJudgmentsRequestSchema,
])

export const SearchRelevancePutQuerySetsRequestBodySchema =
  SearchRelevanceCommonPutQuerySetsRequestSchema

export const SearchRelevancePutSearchConfigurationsRequestBodySchema =
  SearchRelevanceCommonPutSearchConfigurationRequestSchema

export const SearchShardsRequestBodySchema = t.Object({
  slice: t.Optional(CommonSlicedScrollSchema),
})

export const SearchTemplateRequestBodySchema = t.Object(
  {
    explain: t.Optional(
      t.Boolean({
        description:
          'If `true`, returns detailed information about score calculation as part of each hit.',
      }),
    ),
    id: t.Optional(CommonIdSchema),
    params: t.Optional(
      t.Object(
        {},
        {
          description:
            'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
        },
      ),
    ),
    profile: t.Optional(t.Boolean({ description: 'If `true`, the query execution is profiled.' })),
    source: t.Optional(
      t.String({
        description:
          'An inline search template. Supports the same parameters as the search API\nrequest body. Also supports Mustache variables. If no id is specified, this\nparameter is required.',
      }),
    ),
  },
  { description: 'The search definition template and its parameters.' },
)

export const SecurityChangePasswordRequestBodySchema =
  SecurityCommonChangePasswordRequestContentSchema

export const SecurityConfigUpgradePerformRequestBodySchema =
  SecurityCommonConfigUpgradePayloadSchema

export const SecurityCreateActionGroupRequestBodySchema = SecurityCommonActionGroupSchema

export const SecurityCreateAllowlistRequestBodySchema = SecurityCommonAllowListConfigSchema

export const SecurityCreateRoleRequestBodySchema = SecurityCommonRoleSchema

export const SecurityCreateRoleMappingRequestBodySchema = SecurityCommonRoleMappingSchema

export const SecurityCreateTenantRequestBodySchema = SecurityCommonCreateTenantParamsSchema

export const SecurityCreateUpdateTenancyConfigRequestBodySchema =
  SecurityCommonMultiTenancyConfigSchema

export const SecurityCreateUserRequestBodySchema = SecurityCommonUserSchema

export const SecurityCreateUserLegacyRequestBodySchema = SecurityCommonUserSchema

export const SecurityGenerateOboTokenRequestBodySchema = SecurityCommonOBOTokenSchema

export const SecurityPatchActionGroupRequestBodySchema = t.Array(
  SecurityCommonPatchOperationSchema,
  { title: 'operations' },
)

export const SecurityPatchActionGroupsRequestBodySchema = t.Array(
  SecurityCommonPatchOperationSchema,
  { title: 'operations' },
)

export const SecurityPatchAllowlistRequestBodySchema = t.Array(SecurityCommonPatchOperationSchema, {
  title: 'operations',
})

export const SecurityPatchAuditConfigurationRequestBodySchema = t.Array(
  SecurityCommonPatchOperationSchema,
  { title: 'operations' },
)

export const SecurityPatchConfigurationRequestBodySchema = t.Array(
  SecurityCommonPatchOperationSchema,
  { title: 'operations' },
)

export const SecurityPatchDistinguishedNameRequestBodySchema = t.Array(
  SecurityCommonPatchOperationSchema,
  { title: 'operations' },
)

export const SecurityPatchDistinguishedNamesRequestBodySchema = t.Array(
  SecurityCommonPatchOperationSchema,
  { title: 'operations' },
)

export const SecurityPatchRoleRequestBodySchema = t.Array(SecurityCommonPatchOperationSchema, {
  title: 'operations',
})

export const SecurityPatchRoleMappingRequestBodySchema = t.Array(
  SecurityCommonPatchOperationSchema,
  { title: 'operations' },
)

export const SecurityPatchRoleMappingsRequestBodySchema = t.Array(
  SecurityCommonPatchOperationSchema,
  { title: 'operations' },
)

export const SecurityPatchRolesRequestBodySchema = t.Array(SecurityCommonPatchOperationSchema, {
  title: 'operations',
})

export const SecurityPatchTenantRequestBodySchema = t.Array(SecurityCommonPatchOperationSchema, {
  title: 'operations',
})

export const SecurityPatchTenantsRequestBodySchema = t.Array(SecurityCommonPatchOperationSchema, {
  title: 'operations',
})

export const SecurityPatchUserRequestBodySchema = t.Array(SecurityCommonPatchOperationSchema, {
  title: 'operations',
})

export const SecurityPatchUsersRequestBodySchema = t.Array(SecurityCommonPatchOperationSchema, {
  title: 'operations',
})

export const SecurityUpdateAuditConfigurationRequestBodySchema = SecurityCommonAuditConfigSchema

export const SecurityUpdateConfigurationRequestBodySchema = SecurityCommonDynamicConfigSchema

export const SecurityUpdateDistinguishedNameRequestBodySchema =
  SecurityCommonDistinguishedNamesSchema

export const SmCreatePolicyRequestBodySchema = SmCommonCreateUpdatePolicyRequestSchema

export const SmUpdatePolicyRequestBodySchema = SmCommonCreateUpdatePolicyRequestSchema

export const SnapshotCloneRequestBodySchema = t.Object(
  { indices: t.String() },
  { description: 'The snapshot clone definition.' },
)

export const SnapshotCreateRequestBodySchema = t.Object(
  {
    ignore_unavailable: t.Optional(
      t.Boolean({
        description:
          'When `true`, the request ignores any data streams and indexes that are missing or closed. \nWhen `false`, the request returns an error for any data streams or indexes that is missing or closed.',
      }),
    ),
    include_global_state: t.Optional(
      t.Boolean({
        description:
          'When `true`, includes the current cluster state in the snapshot. \nThe cluster state includes persistent cluster settings, composable index templates, legacy index templates, ingest pipelines, and ILM policies. \nThe cluster state also includes data stored in system indexes, such as watches and task records (configurable with `feature_states`).',
        default: true,
      }),
    ),
    indices: t.Optional(CommonIndicesSchema),
    feature_states: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of feature states to include in the snapshot. Each feature state includes one or more system indexes which contain related data. You can view a list of features using the Get Feature API.  \nIf `include_global_state` is `true`, all current feature states are included by default. If `include_global_state` is `false`, no feature states are included by default.',
      }),
    ),
    metadata: t.Optional(CommonMetadataSchema),
    partial: t.Optional(
      t.Boolean({
        description:
          'When `true`, enables the restoration of a partial snapshot from indexes with unavailable shards. \nOnly shards that were successfully included in the snapshot will be restored. All missing shards will be recreated as empty. \nWhen `false`, the entire restore operation will fail if one or more indexes included in the snapshot do not have all primary shards available.',
        default: false,
      }),
    ),
  },
  { description: 'The snapshot definition.' },
)

export const SnapshotCreateRepositoryRequestBodySchema = t.Object(
  {
    repository: t.Optional(SnapshotCommonRepositorySchema),
    type: t.String(),
    settings: SnapshotCommonRepositorySettingsSchema,
  },
  { description: 'The repository definition.' },
)

export const SnapshotRestoreRequestBodySchema = t.Object(
  {
    ignore_index_settings: t.Optional(
      t.Array(t.String(), {
        description:
          'A comma-delimited list of index settings to ignore when restoring indexes from a snapshot.',
      }),
    ),
    ignore_unavailable: t.Optional(
      t.Boolean({
        description:
          'How to handle data streams or indexes that are missing or closed. \nWhen `false`, the request returns an error for any data stream or index that is missing or closed. \nWhen `true`, the request ignores data streams and indexes in indexes that are missing or closed. ',
        default: false,
      }),
    ),
    include_aliases: t.Optional(
      t.Boolean({
        description:
          'How to handle index aliases from the original snapshot. \nWhen `true`, index aliases from the original snapshot are restored. \nWhen `false`, aliases along with associated indexes are not restored. ',
        default: true,
      }),
    ),
    include_global_state: t.Optional(
      t.Boolean({
        description:
          'Whether to restore the current cluster state. When `false`, the cluster state is not restored. \nWhen `true`, the current cluster state is restored. ',
        default: false,
      }),
    ),
    index_settings: t.Optional(IndicesCommonIndexSettingsSchema),
    indices: t.Optional(CommonIndicesSchema),
    partial: t.Optional(
      t.Boolean({
        description:
          'How the restore operation will behave if indexes in the snapshot do not have all primary shards available.\nWhen `false`, the entire restore operation fails if any indexes in the snapshot do not have all primary shards available.\nWhen `true`, allows the restoration of a partial snapshot of indexes with unavailable shards. Only shards that were successfully included in the snapshot are restored. \nAll missing shards are recreated as empty. By default, the entire restore operation fails if one or more indexes included in the snapshot do not have all primary shards available. To change this behavior, set `partial` to `true`.',
        default: false,
      }),
    ),
    rename_pattern: t.Optional(
      t.String({
        description:
          'The pattern to apply to the restored data streams and indexes. Data streams and indexes matching the rename pattern will be renamed according to the `rename_replacement` setting.\nThe rename pattern is applied as defined by the regular expression that supports referencing the original text.\nThe request fails if two or more data streams or indexes are renamed into the same name.\nIf you rename a restored data stream, its backing indexes are also renamed. For example, if you rename the logs data stream to `recovered-logs`, the backing index `.ds-logs-1` is renamed to `.ds-recovered-logs-1`.\nIf you rename a restored stream, ensure an index template matches the new stream name. If there are no matching index template names, the stream cannot roll over and new backing indexes are not created.',
      }),
    ),
    rename_replacement: t.Optional(t.String({ description: 'The rename replacement string.' })),
    rename_alias_pattern: t.Optional(
      t.String({
        description:
          'The pattern to apply to the restored aliases. Aliases matching the rename pattern will be renamed according to the `rename_alias_replacement` setting.\nThe rename pattern is applied as defined by the regular expression that supports referencing the original text.\nIf two or more aliases are renamed into the same name, these aliases will be merged into one.',
      }),
    ),
    rename_alias_replacement: t.Optional(
      t.String({ description: 'The rename replacement string for aliases.' }),
    ),
    source_remote_store_repository: t.Optional(
      t.String({
        description:
          'The name of the remote store repository of the source index being restored. If not provided, the Snapshot Restore API will use the repository that was registered when the snapshot was created.',
      }),
    ),
    storage_type: t.Optional(
      t.String({
        description:
          "Where will be the authoritative store of the restored indexes' data.\nA value of `local` indicates that all snapshot metadata and index data will be downloaded to local storage.\nA value of `remote_snapshot` indicates that snapshot metadata will be downloaded to the cluster, but the remote repository will remain the authoritative store of the index data. Data will be downloaded and cached as necessary to service queries. At least one node in the cluster must be configured with the search role in order to restore a snapshot using the type `remote_snapshot`.",
        default: 'local',
      }),
    ),
  },
  { description: 'Determines which settings and indexes to restore when restoring a snapshot' },
)

export const SqlCloseRequestBodySchema = SqlCommonSqlCloseSchema

export const SqlExplainRequestBodySchema = SqlCommonExplainSchema

export const SqlPostStatsRequestBodySchema = SqlCommonStatsSchema

export const SqlQueryRequestBodySchema = SqlCommonQuerySchema

export const SqlSettingsRequestBodySchema = t.Union([
  SqlCommonSqlSettingsPlainSchema,
  SqlCommonSqlSettingsSchema,
])

export const TermvectorsRequestBodySchema = t.Object(
  {
    doc: t.Optional(
      t.Object(
        {},
        {
          description:
            'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
        },
      ),
    ),
    filter: t.Optional(CoreTermvectorsFilterSchema),
    per_field_analyzer: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Overrides the default per-field analyzer.',
      }),
    ),
  },
  {
    description:
      'Define parameters and or supply a document to get termvectors for. See documentation.',
  },
)

export const TransformsPreviewRequestBodySchema = TransformsCommonTransformRequestSchema

export const TransformsPutRequestBodySchema = TransformsCommonTransformRequestSchema

export const UpdateRequestBodySchema = t.Object(
  {
    detect_noop: t.Optional(
      t.Boolean({
        description:
          'Set to `false` to disable setting `result` in the response\nto `noop` if no change to the document occurred.',
      }),
    ),
    doc: t.Optional(t.Object({}, { description: 'A partial update to an existing document.' })),
    doc_as_upsert: t.Optional(
      t.Boolean({
        description: "Set to `true` to use the contents of 'doc' as the value of 'upsert'",
      }),
    ),
    script: t.Optional(CommonScriptSchema),
    scripted_upsert: t.Optional(
      t.Boolean({
        description: 'Set to `true` to execute the script whether or not the document exists.',
      }),
    ),
    _source: t.Optional(CoreSearchSourceConfigSchema),
    upsert: t.Optional(
      t.Object(
        {},
        {
          description:
            "If the document does not already exist, the contents of 'upsert' are inserted as a\nnew document. If the document exists, the 'script' is executed.",
        },
      ),
    ),
  },
  { description: 'The request definition requires either `script` or partial `doc`' },
)

export const UpdateByQueryRequestBodySchema = t.Object(
  {
    max_docs: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of documents to update.',
      }),
    ),
    query: t.Optional(CommonQueryDslQueryContainerSchema),
    script: t.Optional(CommonScriptSchema),
    slice: t.Optional(CommonSlicedScrollSchema),
    conflicts: t.Optional(CommonConflictsSchema),
  },
  { description: 'The search definition using the Query DSL' },
)

export const WlmCreateQueryGroupRequestBodySchema = WlmCommonQueryGroupCreateSchema

export const WlmUpdateQueryGroupRequestBodySchema = WlmCommonQueryGroupUpdateSchema
