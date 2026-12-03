import { t } from 'elysia'
import {
  ClusterTypesComponentTemplateNodeSchema,
  EqlSearchResultPositionSchema,
  GlobalBulkOperationContainerSchema,
  GlobalBulkUpdateActionSchema,
  GlobalKnnEvalKnnEvalQuerySourceSchema,
  GlobalKnnEvalKnnEvalSettingsSchema,
  GlobalMgetOperationSchema,
  GlobalMsearchRequestItemSchema,
  GlobalMsearchTemplateRequestItemSchema,
  GlobalMtermvectorsOperationSchema,
  GlobalRankEvalRankEvalMetricSchema,
  GlobalRankEvalRankEvalRequestItemSchema,
  GlobalRankEvalRankEvalTemplateSchema,
  GlobalScriptsPainlessExecutePainlessContextSchema,
  GlobalScriptsPainlessExecutePainlessContextSetupSchema,
  GlobalSearchMvtTypesGridAggregationTypeSchema,
  GlobalSearchMvtTypesGridTypeSchema,
  GlobalSearchTypesFieldCollapseSchema,
  GlobalSearchTypesHighlightSchema,
  GlobalSearchTypesPointInTimeReferenceSchema,
  GlobalSearchTypesRescoreSchema,
  GlobalSearchTypesSourceConfigSchema,
  GlobalSearchTypesSuggesterSchema,
  GlobalSearchTypesTrackHitsSchema,
  GlobalTermvectorsFilterSchema,
  GraphTypesExploreControlsSchema,
  GraphTypesHopSchema,
  GraphTypesVertexDefinitionSchema,
  IndicesAnalyzeTextToAnalyzeSchema,
  IndicesCreateFromCreateFromSchema,
  IndicesPutIndexTemplateIndexTemplateMappingSchema,
  IndicesRolloverRolloverConditionsSchema,
  IndicesTypesAliasSchema,
  IndicesTypesDataStreamVisibilitySchema,
  IndicesTypesIndexSettingsSchema,
  IndicesTypesIndexTemplateSchema,
  InferenceTypesInferenceEndpointSchema,
  InferenceTypesTaskSettingsSchema,
  IngestTypesDocumentSchema,
  IngestTypesPipelineSchema,
  LicenseTypesLicenseSchema,
  MlPreviewDataFrameAnalyticsDataframePreviewConfigSchema,
  MlTypesDatafeedConfigSchema,
  MlTypesDataframeAnalysisAnalyzedFieldsSchema,
  MlTypesDataframeAnalysisContainerSchema,
  MlTypesDataframeAnalyticsDestinationSchema,
  MlTypesDataframeAnalyticsSourceSchema,
  MlTypesJobConfigSchema,
  MlTypesPageSchema,
  PrometheusRemoteWritePrometheusWriteMessageSchema,
  SecurityHasPrivilegesApplicationPrivilegesCheckSchema,
  SecurityHasPrivilegesIndexPrivilegesCheckSchema,
  SecurityHasPrivilegesUserProfilePrivilegesCheckSchema,
  SecurityPutPrivilegesActionsSchema,
  SecurityQueryApiKeysApiKeyAggregationContainerSchema,
  SecurityQueryApiKeysApiKeyQueryContainerSchema,
  SecurityQueryRoleRoleQueryContainerSchema,
  SecurityQueryUserUserQueryContainerSchema,
  SecuritySuggestUserProfilesHintSchema,
  SecurityTypesApplicationPrivilegesSchema,
  SecurityTypesClusterPrivilegeSchema,
  SecurityTypesIndicesPrivilegesSchema,
  SecurityTypesRemoteClusterPrivilegesSchema,
  SecurityTypesRemoteIndicesPrivilegesSchema,
  SecurityTypesRoleDescriptorSchema,
  SecurityTypesRoleMappingRuleSchema,
  SecurityTypesRoleTemplateSchema,
  SecurityTypesUserProfileIdSchema,
  SnapshotTypesRepositorySchema,
  TransformTypesDestinationSchema,
  TransformTypesLatestSchema,
  TransformTypesPivotSchema,
  TransformTypesRetentionPolicyContainerSchema,
  TransformTypesSettingsSchema,
  TransformTypesSourceSchema,
  TransformTypesSyncContainerSchema,
  TypesAggregationsAggregationContainerSchema,
  TypesAnalysisCharFilterSchema,
  TypesAnalysisTokenFilterSchema,
  TypesAnalysisTokenizerSchema,
  TypesDateTimeSchema,
  TypesDurationSchema,
  TypesDurationValueUnitMillisSchema,
  TypesExpandWildcardsSchema,
  TypesFieldSchema,
  TypesFieldsSchema,
  TypesGrokPatternSchema,
  TypesIdSchema,
  TypesIdsSchema,
  TypesIndexNameSchema,
  TypesIndicesSchema,
  TypesKnnSearchSchema,
  TypesMappingDynamicMappingSchema,
  TypesMappingDynamicTemplateSchema,
  TypesMappingFieldNamesFieldSchema,
  TypesMappingPropertySchema,
  TypesMappingRoutingFieldSchema,
  TypesMappingRuntimeFieldsSchema,
  TypesMappingSourceFieldSchema,
  TypesMappingTypeMappingSchema,
  TypesMetadataSchema,
  TypesNameSchema,
  TypesNodeIdSchema,
  TypesPasswordSchema,
  TypesQueryDslFieldAndFormatSchema,
  TypesQueryDslQueryContainerSchema,
  TypesRankContainerSchema,
  TypesRetrieverContainerSchema,
  TypesScriptFieldSchema,
  TypesScriptSchema,
  TypesScriptSourceSchema,
  TypesScrollIdSchema,
  TypesScrollIdsSchema,
  TypesSlicedScrollSchema,
  TypesSortResultsSchema,
  TypesSortSchema,
  TypesStoredScriptSchema,
  TypesTimeZoneSchema,
  TypesTransformContainerSchema,
  TypesUintSchema,
  TypesUsernameSchema,
  TypesVersionNumberSchema,
  TypesVersionTypeSchema,
  WatcherTypesActionExecutionModeSchema,
  WatcherTypesActionSchema,
  WatcherTypesConditionContainerSchema,
  WatcherTypesInputContainerSchema,
  WatcherTypesScheduleTriggerEventSchema,
  WatcherTypesSimulatedActionsSchema,
  WatcherTypesTriggerContainerSchema,
  WatcherTypesWatchSchema,
} from './schemas'

export const AsyncSearchSubmitRequestBodySchema = t.Object({
  aggregations: t.Optional(t.Record(t.String(), TypesAggregationsAggregationContainerSchema)),
  collapse: t.Optional(GlobalSearchTypesFieldCollapseSchema),
  explain: t.Optional(
    t.Boolean({
      description:
        'If true, returns detailed information about score computation as part of a hit.',
      default: false,
    }),
  ),
  ext: t.Optional(
    t.Record(t.String(), t.Object({}), {
      description: 'Configuration of search extensions defined by Elasticsearch plugins.',
    }),
  ),
  from: t.Optional(
    t.Number({
      description:
        'Starting document offset. By default, you cannot page through more than 10,000\nhits using the from and size parameters. To page through more hits, use the\nsearch_after parameter.',
      default: 0,
    }),
  ),
  highlight: t.Optional(GlobalSearchTypesHighlightSchema),
  track_total_hits: t.Optional(GlobalSearchTypesTrackHitsSchema),
  indices_boost: t.Optional(
    t.Array(t.Record(t.String(), t.Number(), { minProperties: 1, maxProperties: 1 }), {
      description: 'Boosts the _score of documents from specified indices.',
    }),
  ),
  docvalue_fields: t.Optional(
    t.Array(TypesQueryDslFieldAndFormatSchema, {
      description:
        'Array of wildcard (*) patterns. The request returns doc values for field\nnames matching these patterns in the hits.fields property of the response.',
    }),
  ),
  knn: t.Optional(
    t.Union([TypesKnnSearchSchema, t.Array(TypesKnnSearchSchema)], {
      description: 'Defines the approximate kNN search to run.',
    }),
  ),
  min_score: t.Optional(
    t.Number({
      description:
        'Minimum _score for matching documents. Documents with a lower _score are\nnot included in search results and results collected by aggregations.',
    }),
  ),
  post_filter: t.Optional(TypesQueryDslQueryContainerSchema),
  profile: t.Optional(t.Boolean()),
  query: t.Optional(TypesQueryDslQueryContainerSchema),
  rescore: t.Optional(
    t.Union([GlobalSearchTypesRescoreSchema, t.Array(GlobalSearchTypesRescoreSchema)]),
  ),
  script_fields: t.Optional(
    t.Record(t.String(), TypesScriptFieldSchema, {
      description: 'Retrieve a script evaluation (based on different fields) for each hit.',
    }),
  ),
  search_after: t.Optional(TypesSortResultsSchema),
  size: t.Optional(
    t.Number({
      description:
        'The number of hits to return. By default, you cannot page through more\nthan 10,000 hits using the from and size parameters. To page through more\nhits, use the search_after parameter.',
      default: 10,
    }),
  ),
  slice: t.Optional(TypesSlicedScrollSchema),
  sort: t.Optional(TypesSortSchema),
  _source: t.Optional(GlobalSearchTypesSourceConfigSchema),
  fields: t.Optional(
    t.Array(TypesQueryDslFieldAndFormatSchema, {
      description:
        'Array of wildcard (*) patterns. The request returns values for field names\nmatching these patterns in the hits.fields property of the response.',
    }),
  ),
  suggest: t.Optional(GlobalSearchTypesSuggesterSchema),
  terminate_after: t.Optional(
    t.Number({
      description:
        'Maximum number of documents to collect for each shard. If a query reaches this\nlimit, Elasticsearch terminates the query early. Elasticsearch collects documents\nbefore sorting. Defaults to 0, which does not terminate query execution early.',
      default: 0,
    }),
  ),
  timeout: t.Optional(
    t.String({
      description:
        'Specifies the period of time to wait for a response from each shard. If no response\nis received before the timeout expires, the request fails and returns an error.\nDefaults to no timeout.',
    }),
  ),
  track_scores: t.Optional(
    t.Boolean({
      description:
        'If true, calculate and return document scores, even if the scores are not used for sorting.',
      default: false,
    }),
  ),
  version: t.Optional(
    t.Boolean({
      description: 'If true, returns document version as part of a hit.',
      default: false,
    }),
  ),
  seq_no_primary_term: t.Optional(
    t.Boolean({
      description:
        'If true, returns sequence number and primary term of the last modification\nof each hit. See Optimistic concurrency control.',
    }),
  ),
  stored_fields: t.Optional(TypesFieldsSchema),
  pit: t.Optional(GlobalSearchTypesPointInTimeReferenceSchema),
  runtime_mappings: t.Optional(TypesMappingRuntimeFieldsSchema),
  stats: t.Optional(
    t.Array(t.String(), {
      description:
        'Stats groups to associate with the search. Each group maintains a statistics\naggregation for its associated searches. You can retrieve these stats using\nthe indices stats API.',
    }),
  ),
})

export const BulkRequestBodySchema = t.Array(
  t.Union([GlobalBulkOperationContainerSchema, GlobalBulkUpdateActionSchema, t.Object({})]),
)

export const CatCountRequestBodySchema = t.Object({})

export const ClearScrollRequestBodySchema = t.Object({
  scroll_id: t.Optional(TypesScrollIdsSchema),
})

export const ClusterAllocationExplainRequestBodySchema = t.Object({
  index: t.Optional(TypesIndexNameSchema),
  shard: t.Optional(
    t.Number({
      description: 'An identifier for the shard that you would like an explanation for.',
    }),
  ),
  primary: t.Optional(
    t.Boolean({
      description:
        'If true, returns an explanation for the primary shard for the specified shard ID.',
    }),
  ),
  current_node: t.Optional(TypesNodeIdSchema),
})

export const ClusterPutComponentTemplateRequestBodySchema = t.Object({
  template: IndicesPutIndexTemplateIndexTemplateMappingSchema,
  version: t.Optional(TypesVersionNumberSchema),
  _meta: t.Optional(TypesMetadataSchema),
  deprecated: t.Optional(
    t.Boolean({
      description:
        'Marks this index template as deprecated. When creating or updating a non-deprecated index template\nthat uses deprecated components, Elasticsearch will emit a deprecation warning.',
    }),
  ),
})

export const ConnectorPutRequestBodySchema = t.Object({
  description: t.Optional(t.String()),
  index_name: t.Optional(TypesIndexNameSchema),
  is_native: t.Optional(t.Boolean()),
  language: t.Optional(t.String()),
  name: t.Optional(t.String()),
  service_type: t.Optional(t.String()),
})

export const CountRequestBodySchema = t.Object({
  query: t.Optional(TypesQueryDslQueryContainerSchema),
})

export const CreateRequestBodySchema = t.Object({})

export const EqlSearchRequestBodySchema = t.Object({
  query: t.String({ description: 'EQL query you wish to run.' }),
  case_sensitive: t.Optional(t.Boolean()),
  event_category_field: t.Optional(TypesFieldSchema),
  tiebreaker_field: t.Optional(TypesFieldSchema),
  timestamp_field: t.Optional(TypesFieldSchema),
  fetch_size: t.Optional(TypesUintSchema),
  filter: t.Optional(
    t.Union([TypesQueryDslQueryContainerSchema, t.Array(TypesQueryDslQueryContainerSchema)], {
      description:
        'Query, written in Query DSL, used to filter the events on which the EQL query runs.',
    }),
  ),
  keep_alive: t.Optional(TypesDurationSchema),
  keep_on_completion: t.Optional(t.Boolean()),
  wait_for_completion_timeout: t.Optional(TypesDurationSchema),
  allow_partial_search_results: t.Optional(
    t.Boolean({
      description:
        'Allow query execution also in case of shard failures.\nIf true, the query will keep running and will return results based on the available shards.\nFor sequences, the behavior can be further refined using allow_partial_sequence_results',
      default: true,
    }),
  ),
  allow_partial_sequence_results: t.Optional(
    t.Boolean({
      description:
        'This flag applies only to sequences and has effect only if allow_partial_search_results=true.\nIf true, the sequence query will return results based on the available shards, ignoring the others.\nIf false, the sequence query will return successfully, but will always have empty results.',
      default: false,
    }),
  ),
  size: t.Optional(TypesUintSchema),
  fields: t.Optional(
    t.Union([TypesQueryDslFieldAndFormatSchema, t.Array(TypesQueryDslFieldAndFormatSchema)], {
      description:
        'Array of wildcard (*) patterns. The response returns values for field names matching these patterns in the fields property of each hit.',
    }),
  ),
  result_position: t.Optional(EqlSearchResultPositionSchema),
  runtime_mappings: t.Optional(TypesMappingRuntimeFieldsSchema),
  max_samples_per_key: t.Optional(
    t.Number({
      description:
        'By default, the response of a sample query contains up to `10` samples, with one sample per unique set of join keys. Use the `size`\nparameter to get a smaller or larger set of samples. To retrieve more than one sample per set of join keys, use the\n`max_samples_per_key` parameter. Pipes are not supported for sample queries.',
      default: 1,
    }),
  ),
})

export const ExplainRequestBodySchema = t.Object({
  query: t.Optional(TypesQueryDslQueryContainerSchema),
})

export const FieldCapsRequestBodySchema = t.Object({
  fields: t.Optional(TypesFieldsSchema),
  index_filter: t.Optional(TypesQueryDslQueryContainerSchema),
  runtime_mappings: t.Optional(TypesMappingRuntimeFieldsSchema),
})

export const FleetMsearchRequestBodySchema = t.Array(GlobalMsearchRequestItemSchema)

export const FleetSearchRequestBodySchema = t.Object({
  aggregations: t.Optional(t.Record(t.String(), TypesAggregationsAggregationContainerSchema)),
  collapse: t.Optional(GlobalSearchTypesFieldCollapseSchema),
  explain: t.Optional(
    t.Boolean({
      description:
        'If true, returns detailed information about score computation as part of a hit.',
      default: false,
    }),
  ),
  ext: t.Optional(
    t.Record(t.String(), t.Object({}), {
      description: 'Configuration of search extensions defined by Elasticsearch plugins.',
    }),
  ),
  from: t.Optional(
    t.Number({
      description:
        'Starting document offset. By default, you cannot page through more than 10,000\nhits using the from and size parameters. To page through more hits, use the\nsearch_after parameter.',
      default: 0,
    }),
  ),
  highlight: t.Optional(GlobalSearchTypesHighlightSchema),
  track_total_hits: t.Optional(GlobalSearchTypesTrackHitsSchema),
  indices_boost: t.Optional(
    t.Array(t.Record(t.String(), t.Number(), { minProperties: 1, maxProperties: 1 }), {
      description: 'Boosts the _score of documents from specified indices.',
    }),
  ),
  docvalue_fields: t.Optional(
    t.Array(TypesQueryDslFieldAndFormatSchema, {
      description:
        'Array of wildcard (*) patterns. The request returns doc values for field\nnames matching these patterns in the hits.fields property of the response.',
    }),
  ),
  min_score: t.Optional(
    t.Number({
      description:
        'Minimum _score for matching documents. Documents with a lower _score are\nnot included in search results and results collected by aggregations.',
    }),
  ),
  post_filter: t.Optional(TypesQueryDslQueryContainerSchema),
  profile: t.Optional(t.Boolean()),
  query: t.Optional(TypesQueryDslQueryContainerSchema),
  rescore: t.Optional(
    t.Union([GlobalSearchTypesRescoreSchema, t.Array(GlobalSearchTypesRescoreSchema)]),
  ),
  script_fields: t.Optional(
    t.Record(t.String(), TypesScriptFieldSchema, {
      description: 'Retrieve a script evaluation (based on different fields) for each hit.',
    }),
  ),
  search_after: t.Optional(TypesSortResultsSchema),
  size: t.Optional(
    t.Number({
      description:
        'The number of hits to return. By default, you cannot page through more\nthan 10,000 hits using the from and size parameters. To page through more\nhits, use the search_after parameter.',
      default: 10,
    }),
  ),
  slice: t.Optional(TypesSlicedScrollSchema),
  sort: t.Optional(TypesSortSchema),
  _source: t.Optional(GlobalSearchTypesSourceConfigSchema),
  fields: t.Optional(
    t.Array(TypesQueryDslFieldAndFormatSchema, {
      description:
        'Array of wildcard (*) patterns. The request returns values for field names\nmatching these patterns in the hits.fields property of the response.',
    }),
  ),
  suggest: t.Optional(GlobalSearchTypesSuggesterSchema),
  terminate_after: t.Optional(
    t.Number({
      description:
        'Maximum number of documents to collect for each shard. If a query reaches this\nlimit, Elasticsearch terminates the query early. Elasticsearch collects documents\nbefore sorting. Defaults to 0, which does not terminate query execution early.',
      default: 0,
    }),
  ),
  timeout: t.Optional(
    t.String({
      description:
        'Specifies the period of time to wait for a response from each shard. If no response\nis received before the timeout expires, the request fails and returns an error.\nDefaults to no timeout.',
    }),
  ),
  track_scores: t.Optional(
    t.Boolean({
      description:
        'If true, calculate and return document scores, even if the scores are not used for sorting.',
      default: false,
    }),
  ),
  version: t.Optional(
    t.Boolean({
      description: 'If true, returns document version as part of a hit.',
      default: false,
    }),
  ),
  seq_no_primary_term: t.Optional(
    t.Boolean({
      description:
        'If true, returns sequence number and primary term of the last modification\nof each hit. See Optimistic concurrency control.',
    }),
  ),
  stored_fields: t.Optional(TypesFieldsSchema),
  pit: t.Optional(GlobalSearchTypesPointInTimeReferenceSchema),
  runtime_mappings: t.Optional(TypesMappingRuntimeFieldsSchema),
  stats: t.Optional(
    t.Array(t.String(), {
      description:
        'Stats groups to associate with the search. Each group maintains a statistics\naggregation for its associated searches. You can retrieve these stats using\nthe indices stats API.',
    }),
  ),
})

export const GraphExploreRequestBodySchema = t.Object({
  connections: t.Optional(GraphTypesHopSchema),
  controls: t.Optional(GraphTypesExploreControlsSchema),
  query: t.Optional(TypesQueryDslQueryContainerSchema),
  vertices: t.Optional(
    t.Array(GraphTypesVertexDefinitionSchema, {
      description:
        'Specifies one or more fields that contain the terms you want to include in the graph as vertices.',
    }),
  ),
})

export const IndexRequestBodySchema = t.Object({})

export const IndicesAnalyzeRequestBodySchema = t.Object({
  analyzer: t.Optional(
    t.String({
      description:
        'The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that’s been configured in the index.',
    }),
  ),
  attributes: t.Optional(
    t.Array(t.String(), {
      description:
        'Array of token attributes used to filter the output of the `explain` parameter.',
    }),
  ),
  char_filter: t.Optional(
    t.Array(TypesAnalysisCharFilterSchema, {
      description: 'Array of character filters used to preprocess characters before the tokenizer.',
    }),
  ),
  explain: t.Optional(
    t.Boolean({
      description: 'If `true`, the response includes token attributes and additional details.',
      default: false,
    }),
  ),
  field: t.Optional(TypesFieldSchema),
  filter: t.Optional(
    t.Array(TypesAnalysisTokenFilterSchema, {
      description: 'Array of token filters used to apply after the tokenizer.',
    }),
  ),
  normalizer: t.Optional(
    t.String({ description: 'Normalizer to use to convert text into a single token.' }),
  ),
  text: t.Optional(IndicesAnalyzeTextToAnalyzeSchema),
  tokenizer: t.Optional(TypesAnalysisTokenizerSchema),
})

export const IndicesCloneRequestBodySchema = t.Object({
  aliases: t.Optional(
    t.Record(t.String(), IndicesTypesAliasSchema, {
      description: 'Aliases for the resulting index.',
    }),
  ),
  settings: t.Optional(
    t.Record(t.String(), t.Object({}), {
      description: 'Configuration options for the target index.',
    }),
  ),
})

export const IndicesCreateFromRequestBodySchema = IndicesCreateFromCreateFromSchema

export const IndicesPutAliasRequestBodySchema = t.Object({
  filter: t.Optional(TypesQueryDslQueryContainerSchema),
  index_routing: t.Optional(
    t.String({
      description:
        'Value used to route indexing operations to a specific shard.\nIf specified, this overwrites the `routing` value for indexing operations.\nData stream aliases don’t support this parameter.',
    }),
  ),
  is_write_index: t.Optional(
    t.Boolean({
      description:
        'If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indices or data streams and `is_write_index` isn’t set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn’t set, the index automatically acts as the write index.\nData stream aliases don’t automatically set a write data stream, even if the alias points to one data stream.',
    }),
  ),
  routing: t.Optional(
    t.String({
      description:
        'Value used to route indexing and search operations to a specific shard.\nData stream aliases don’t support this parameter.',
    }),
  ),
  search_routing: t.Optional(
    t.String({
      description:
        'Value used to route search operations to a specific shard.\nIf specified, this overwrites the `routing` value for search operations.\nData stream aliases don’t support this parameter.',
    }),
  ),
})

export const IndicesPutIndexTemplateRequestBodySchema = t.Object({
  index_patterns: t.Optional(TypesIndicesSchema),
  composed_of: t.Optional(
    t.Array(TypesNameSchema, {
      description:
        'An ordered list of component template names.\nComponent templates are merged in the order specified, meaning that the last component template specified has the highest precedence.',
    }),
  ),
  template: t.Optional(IndicesPutIndexTemplateIndexTemplateMappingSchema),
  data_stream: t.Optional(IndicesTypesDataStreamVisibilitySchema),
  priority: t.Optional(
    t.Number({
      description:
        'Priority to determine index template precedence when a new data stream or index is created.\nThe index template with the highest priority is chosen.\nIf no priority is specified the template is treated as though it is of priority 0 (lowest priority).\nThis number is not automatically generated by Elasticsearch.',
    }),
  ),
  version: t.Optional(TypesVersionNumberSchema),
  _meta: t.Optional(TypesMetadataSchema),
  allow_auto_create: t.Optional(
    t.Boolean({
      description:
        'This setting overrides the value of the `action.auto_create_index` cluster setting.\nIf set to `true` in a template, then indices can be automatically created using that template even if auto-creation of indices is disabled via `actions.auto_create_index`.\nIf set to `false`, then indices or data streams matching the template must always be explicitly created, and may never be automatically created.',
    }),
  ),
  ignore_missing_component_templates: t.Optional(
    t.Array(t.String(), {
      description:
        'The configuration option ignore_missing_component_templates can be used when an index template\nreferences a component template that might not exist',
    }),
  ),
  deprecated: t.Optional(
    t.Boolean({
      description:
        'Marks this index template as deprecated. When creating or updating a non-deprecated index template\nthat uses deprecated components, Elasticsearch will emit a deprecation warning.',
    }),
  ),
})

export const IndicesPutMappingRequestBodySchema = t.Object({
  date_detection: t.Optional(
    t.Boolean({ description: 'Controls whether dynamic date detection is enabled.' }),
  ),
  dynamic: t.Optional(TypesMappingDynamicMappingSchema),
  dynamic_date_formats: t.Optional(
    t.Array(t.String(), {
      description:
        "If date detection is enabled then new string fields are checked\nagainst 'dynamic_date_formats' and if the value matches then\na new date field is added instead of string.",
    }),
  ),
  dynamic_templates: t.Optional(
    t.Array(
      t.Record(t.String(), TypesMappingDynamicTemplateSchema, {
        minProperties: 1,
        maxProperties: 1,
      }),
      { description: 'Specify dynamic templates for the mapping.' },
    ),
  ),
  _field_names: t.Optional(TypesMappingFieldNamesFieldSchema),
  _meta: t.Optional(TypesMetadataSchema),
  numeric_detection: t.Optional(
    t.Boolean({
      description: 'Automatically map strings into numeric data types for all fields.',
      default: false,
    }),
  ),
  properties: t.Optional(
    t.Record(t.String(), TypesMappingPropertySchema, {
      description:
        'Mapping for a field. For new fields, this mapping can include:\n\n- Field name\n- Field data type\n- Mapping parameters',
    }),
  ),
  _routing: t.Optional(TypesMappingRoutingFieldSchema),
  _source: t.Optional(TypesMappingSourceFieldSchema),
  runtime: t.Optional(TypesMappingRuntimeFieldsSchema),
})

export const IndicesPutSettingsRequestBodySchema = IndicesTypesIndexSettingsSchema

export const IndicesPutTemplateRequestBodySchema = t.Object({
  aliases: t.Optional(
    t.Record(t.String(), IndicesTypesAliasSchema, { description: 'Aliases for the index.' }),
  ),
  index_patterns: t.Optional(
    t.Union([t.String(), t.Array(t.String())], {
      description:
        'Array of wildcard expressions used to match the names\nof indices during creation.',
    }),
  ),
  mappings: t.Optional(TypesMappingTypeMappingSchema),
  order: t.Optional(
    t.Number({
      description:
        "Order in which Elasticsearch applies this template if index\nmatches multiple templates.\n\nTemplates with lower 'order' values are merged first. Templates with higher\n'order' values are merged later, overriding templates with lower values.",
    }),
  ),
  settings: t.Optional(IndicesTypesIndexSettingsSchema),
  version: t.Optional(TypesVersionNumberSchema),
})

export const IndicesResolveIndexRequestBodySchema = t.Object({})

export const IndicesRolloverRequestBodySchema = t.Object({
  aliases: t.Optional(
    t.Record(t.String(), IndicesTypesAliasSchema, {
      description: 'Aliases for the target index.\nData streams do not support this parameter.',
    }),
  ),
  conditions: t.Optional(IndicesRolloverRolloverConditionsSchema),
  mappings: t.Optional(TypesMappingTypeMappingSchema),
  settings: t.Optional(
    t.Record(t.String(), t.Object({}), {
      description:
        'Configuration options for the index.\nData streams do not support this parameter.',
    }),
  ),
})

export const IndicesShrinkRequestBodySchema = t.Object({
  aliases: t.Optional(
    t.Record(t.String(), IndicesTypesAliasSchema, {
      description: 'The key is the alias name.\nIndex alias names support date math.',
    }),
  ),
  settings: t.Optional(
    t.Record(t.String(), t.Object({}), {
      description: 'Configuration options for the target index.',
    }),
  ),
})

export const IndicesSimulateTemplateRequestBodySchema = t.Object({
  allow_auto_create: t.Optional(
    t.Boolean({
      description:
        'This setting overrides the value of the `action.auto_create_index` cluster setting.\nIf set to `true` in a template, then indices can be automatically created using that template even if auto-creation of indices is disabled via `actions.auto_create_index`.\nIf set to `false`, then indices or data streams matching the template must always be explicitly created, and may never be automatically created.',
    }),
  ),
  index_patterns: t.Optional(TypesIndicesSchema),
  composed_of: t.Optional(
    t.Array(TypesNameSchema, {
      description:
        'An ordered list of component template names.\nComponent templates are merged in the order specified, meaning that the last component template specified has the highest precedence.',
    }),
  ),
  template: t.Optional(IndicesPutIndexTemplateIndexTemplateMappingSchema),
  data_stream: t.Optional(IndicesTypesDataStreamVisibilitySchema),
  priority: t.Optional(
    t.Number({
      description:
        'Priority to determine index template precedence when a new data stream or index is created.\nThe index template with the highest priority is chosen.\nIf no priority is specified the template is treated as though it is of priority 0 (lowest priority).\nThis number is not automatically generated by Elasticsearch.',
    }),
  ),
  version: t.Optional(TypesVersionNumberSchema),
  _meta: t.Optional(TypesMetadataSchema),
  ignore_missing_component_templates: t.Optional(
    t.Array(t.String(), {
      description:
        'The configuration option ignore_missing_component_templates can be used when an index template\nreferences a component template that might not exist',
    }),
  ),
  deprecated: t.Optional(
    t.Boolean({
      description:
        'Marks this index template as deprecated. When creating or updating a non-deprecated index template\nthat uses deprecated components, Elasticsearch will emit a deprecation warning.',
    }),
  ),
})

export const IndicesSplitRequestBodySchema = t.Object({
  aliases: t.Optional(
    t.Record(t.String(), IndicesTypesAliasSchema, {
      description: 'Aliases for the resulting index.',
    }),
  ),
  settings: t.Optional(
    t.Record(t.String(), t.Object({}), {
      description: 'Configuration options for the target index.',
    }),
  ),
})

export const IndicesValidateQueryRequestBodySchema = t.Object({
  query: t.Optional(TypesQueryDslQueryContainerSchema),
})

export const InferenceInferenceRequestBodySchema = t.Object({
  query: t.Optional(
    t.String({
      description:
        'The query input, which is required only for the `rerank` task.\nIt is not required for other tasks.',
    }),
  ),
  input: t.Union([t.String(), t.Array(t.String())], {
    description:
      'The text on which you want to perform the inference task.\nIt can be a single string or an array.\n\n> info\n> Inference endpoints for the `completion` task type currently only support a single string as input.',
  }),
  input_type: t.Optional(
    t.String({
      description:
        'Specifies the input data type for the embedding model. The `input_type` parameter only applies to Inference Endpoints with the `embedding` or `text_embedding` task type. Possible values include:\n* `SEARCH`\n* `INGEST`\n* `CLASSIFICATION`\n* `CLUSTERING`\nNot all services support all values. Unsupported values will trigger a validation exception.\nAccepted values depend on the configured inference service, refer to the relevant service-specific documentation for more info.\n\n> info\n> The `input_type` parameter specified on the root level of the request body will take precedence over the `input_type` parameter specified in `task_settings`.',
    }),
  ),
  task_settings: t.Optional(InferenceTypesTaskSettingsSchema),
})

export const InferencePutRequestBodySchema = InferenceTypesInferenceEndpointSchema

export const InferenceUpdateRequestBodySchema = InferenceTypesInferenceEndpointSchema

export const IngestSimulateRequestBodySchema = t.Object({
  docs: t.Array(IngestTypesDocumentSchema, {
    description: 'Sample documents to test in the pipeline.',
  }),
  pipeline: t.Optional(IngestTypesPipelineSchema),
})

export const KnnEvalRequestBodySchema = t.Object({
  field: TypesFieldSchema,
  k: t.Number({
    description: 'The number of nearest neighbors to compute the recall for, from 1 to 1000.',
  }),
  query_source: GlobalKnnEvalKnnEvalQuerySourceSchema,
  baseline: t.Optional(GlobalKnnEvalKnnEvalSettingsSchema),
  knn_settings: t.Array(GlobalKnnEvalKnnEvalSettingsSchema, {
    description: 'The kNN search settings to evaluate, from 1 to 32 unique entries.',
  }),
  allow_exact_baseline: t.Optional(
    t.Boolean({
      description:
        'If `true`, the `baseline` can be `exact`.\nAn exact baseline compares every vector at full precision, and can severely slow down other searches.',
      default: false,
    }),
  ),
})

export const LicensePostRequestBodySchema = t.Object({
  license: t.Optional(LicenseTypesLicenseSchema),
  licenses: t.Optional(
    t.Array(LicenseTypesLicenseSchema, {
      description: 'A sequence of one or more JSON documents containing the license information.',
    }),
  ),
})

export const MgetRequestBodySchema = t.Object({
  docs: t.Optional(
    t.Array(GlobalMgetOperationSchema, {
      description:
        'The documents you want to retrieve. Required if no index is specified in the request URI.',
    }),
  ),
  ids: t.Optional(TypesIdsSchema),
})

export const MlDeleteExpiredDataRequestBodySchema = t.Object({
  requests_per_second: t.Optional(
    t.Number({
      description:
        'The desired requests per second for the deletion processes. The default\nbehavior is no throttling.',
    }),
  ),
  timeout: t.Optional(TypesDurationSchema),
})

export const MlExplainDataFrameAnalyticsRequestBodySchema = t.Object({
  source: t.Optional(MlTypesDataframeAnalyticsSourceSchema),
  dest: t.Optional(MlTypesDataframeAnalyticsDestinationSchema),
  analysis: t.Optional(MlTypesDataframeAnalysisContainerSchema),
  description: t.Optional(t.String({ description: 'A description of the job.' })),
  model_memory_limit: t.Optional(
    t.String({
      description:
        'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try to\ncreate data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
      default: '1gb',
    }),
  ),
  max_num_threads: t.Optional(
    t.Number({
      description:
        'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
      default: 1,
    }),
  ),
  analyzed_fields: t.Optional(MlTypesDataframeAnalysisAnalyzedFieldsSchema),
  allow_lazy_start: t.Optional(
    t.Boolean({
      description:
        'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node.',
      default: false,
    }),
  ),
})

export const MlGetBucketsRequestBodySchema = t.Object({
  anomaly_score: t.Optional(
    t.Number({
      description: 'Refer to the description for the `anomaly_score` query parameter.',
      default: 0,
    }),
  ),
  desc: t.Optional(
    t.Boolean({
      description: 'Refer to the description for the `desc` query parameter.',
      default: false,
    }),
  ),
  end: t.Optional(TypesDateTimeSchema),
  exclude_interim: t.Optional(
    t.Boolean({
      description: 'Refer to the description for the `exclude_interim` query parameter.',
      default: false,
    }),
  ),
  expand: t.Optional(
    t.Boolean({
      description: 'Refer to the description for the `expand` query parameter.',
      default: false,
    }),
  ),
  page: t.Optional(MlTypesPageSchema),
  sort: t.Optional(TypesFieldSchema),
  start: t.Optional(TypesDateTimeSchema),
})

export const MlGetCalendarsRequestBodySchema = t.Object({ page: t.Optional(MlTypesPageSchema) })

export const MlGetCategoriesRequestBodySchema = t.Object({ page: t.Optional(MlTypesPageSchema) })

export const MlGetInfluencersRequestBodySchema = t.Object({ page: t.Optional(MlTypesPageSchema) })

export const MlGetModelSnapshotsRequestBodySchema = t.Object({
  desc: t.Optional(
    t.Boolean({
      description: 'Refer to the description for the `desc` query parameter.',
      default: false,
    }),
  ),
  end: t.Optional(TypesDateTimeSchema),
  page: t.Optional(MlTypesPageSchema),
  sort: t.Optional(TypesFieldSchema),
  start: t.Optional(TypesDateTimeSchema),
})

export const MlGetOverallBucketsRequestBodySchema = t.Object({
  allow_no_match: t.Optional(
    t.Boolean({
      description: 'Refer to the description for the `allow_no_match` query parameter.',
      default: true,
    }),
  ),
  bucket_span: t.Optional(TypesDurationSchema),
  end: t.Optional(TypesDateTimeSchema),
  exclude_interim: t.Optional(
    t.Boolean({
      description: 'Refer to the description for the `exclude_interim` query parameter.',
      default: false,
    }),
  ),
  overall_score: t.Optional(
    t.Number({ description: 'Refer to the description for the `overall_score` query parameter.' }),
  ),
  start: t.Optional(TypesDateTimeSchema),
  top_n: t.Optional(
    t.Number({
      description: 'Refer to the description for the `top_n` query parameter.',
      default: 1,
    }),
  ),
})

export const MlGetRecordsRequestBodySchema = t.Object({
  desc: t.Optional(
    t.Boolean({
      description: 'Refer to the description for the `desc` query parameter.',
      default: false,
    }),
  ),
  end: t.Optional(TypesDateTimeSchema),
  exclude_interim: t.Optional(
    t.Boolean({
      description: 'Refer to the description for the `exclude_interim` query parameter.',
      default: false,
    }),
  ),
  page: t.Optional(MlTypesPageSchema),
  record_score: t.Optional(
    t.Number({
      description: 'Refer to the description for the `record_score` query parameter.',
      default: 0,
    }),
  ),
  sort: t.Optional(TypesFieldSchema),
  start: t.Optional(TypesDateTimeSchema),
})

export const MlPreviewDataFrameAnalyticsRequestBodySchema = t.Object({
  config: t.Optional(MlPreviewDataFrameAnalyticsDataframePreviewConfigSchema),
})

export const MlPreviewDatafeedRequestBodySchema = t.Object({
  datafeed_config: t.Optional(MlTypesDatafeedConfigSchema),
  job_config: t.Optional(MlTypesJobConfigSchema),
})

export const MsearchRequestBodySchema = t.Array(GlobalMsearchRequestItemSchema)

export const MsearchTemplateRequestBodySchema = t.Array(GlobalMsearchTemplateRequestItemSchema)

export const MtermvectorsRequestBodySchema = t.Object({
  docs: t.Optional(
    t.Array(GlobalMtermvectorsOperationSchema, {
      description: 'An array of existing or artificial documents.',
    }),
  ),
  ids: t.Optional(
    t.Array(TypesIdSchema, {
      description:
        "A simplified syntax to specify documents by their ID if they're in the same index.",
    }),
  ),
})

export const NodesReloadSecureSettingsRequestBodySchema = t.Object({
  secure_settings_password: t.Optional(TypesPasswordSchema),
})

export const PrometheusRemoteWriteRequestBodySchema =
  PrometheusRemoteWritePrometheusWriteMessageSchema

export const PutScriptRequestBodySchema = t.Object({ script: TypesStoredScriptSchema })

export const RankEvalRequestBodySchema = t.Object({
  requests: t.Array(GlobalRankEvalRankEvalRequestItemSchema, {
    description: 'A set of typical search requests, together with their provided ratings.',
  }),
  metric: t.Optional(GlobalRankEvalRankEvalMetricSchema),
  templates: t.Optional(
    t.Array(GlobalRankEvalRankEvalTemplateSchema, {
      description:
        "Query templates that the rated requests can refer to by their `template_id`.\nThis way, queries that differ only in their parameters don't have to be repeated in `requests`.",
    }),
  ),
})

export const RenderSearchTemplateRequestBodySchema = t.Object({
  id: t.Optional(TypesIdSchema),
  file: t.Optional(t.String()),
  params: t.Optional(
    t.Record(t.String(), t.Object({}), {
      description:
        'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
    }),
  ),
  source: t.Optional(TypesScriptSourceSchema),
})

export const RollupRollupSearchRequestBodySchema = t.Object({
  aggregations: t.Optional(
    t.Record(t.String(), TypesAggregationsAggregationContainerSchema, {
      externalDocs: {
        url: 'https://www.elastic.co/docs/manage-data/lifecycle/rollup/rollup-aggregation-limitations',
      },
      description: 'Specifies aggregations.',
    }),
  ),
  query: t.Optional(TypesQueryDslQueryContainerSchema),
  size: t.Optional(
    t.Number({ description: 'Must be zero if set, as rollups work on pre-aggregated data.' }),
  ),
})

export const ScriptsPainlessExecuteRequestBodySchema = t.Object({
  context: t.Optional(GlobalScriptsPainlessExecutePainlessContextSchema),
  context_setup: t.Optional(GlobalScriptsPainlessExecutePainlessContextSetupSchema),
  script: t.Optional(TypesScriptSchema),
})

export const ScrollRequestBodySchema = t.Object({
  scroll: t.Optional(TypesDurationSchema),
  scroll_id: TypesScrollIdSchema,
})

export const SearchRequestBodySchema = t.Object({
  aggregations: t.Optional(
    t.Record(t.String(), TypesAggregationsAggregationContainerSchema, {
      externalDocs: {
        url: 'https://www.elastic.co/docs/explore-analyze/query-filter/aggregations',
      },
      description: 'Defines the aggregations that are run as part of the search request.',
    }),
  ),
  collapse: t.Optional(GlobalSearchTypesFieldCollapseSchema),
  explain: t.Optional(
    t.Boolean({
      description:
        'If `true`, the request returns detailed information about score computation as part of a hit.',
      default: false,
    }),
  ),
  ext: t.Optional(
    t.Record(t.String(), t.Object({}), {
      description: 'Configuration of search extensions defined by Elasticsearch plugins.',
    }),
  ),
  from: t.Optional(
    t.Number({
      description:
        'The starting document offset, which must be non-negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
      default: 0,
    }),
  ),
  highlight: t.Optional(GlobalSearchTypesHighlightSchema),
  track_total_hits: t.Optional(GlobalSearchTypesTrackHitsSchema),
  indices_boost: t.Optional(
    t.Array(t.Record(t.String(), t.Number(), { minProperties: 1, maxProperties: 1 }), {
      externalDocs: {
        url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl#relevance-scores',
      },
      description:
        'Boost the `_score` of documents from specified indices.\nThe boost value is the factor by which scores are multiplied.\nA boost value greater than `1.0` increases the score.\nA boost value between `0` and `1.0` decreases the score.',
    }),
  ),
  docvalue_fields: t.Optional(
    t.Array(TypesQueryDslFieldAndFormatSchema, {
      externalDocs: {
        url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrieve-selected-fields#docvalue-fields',
      },
      description:
        'An array of wildcard (`*`) field patterns.\nThe request returns doc values for field names matching these patterns in the `hits.fields` property of the response.',
    }),
  ),
  knn: t.Optional(
    t.Union([TypesKnnSearchSchema, t.Array(TypesKnnSearchSchema)], {
      externalDocs: {
        url: 'https://www.elastic.co/docs/solutions/search/vector/knn#approximate-knn',
      },
      description: 'The approximate kNN search to run.',
    }),
  ),
  rank: t.Optional(TypesRankContainerSchema),
  min_score: t.Optional(
    t.Number({
      description:
        'The minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in search results and results collected by aggregations.',
    }),
  ),
  post_filter: t.Optional(TypesQueryDslQueryContainerSchema),
  profile: t.Optional(
    t.Boolean({
      externalDocs: {
        url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-profile',
      },
      description:
        'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
      default: false,
    }),
  ),
  query: t.Optional(TypesQueryDslQueryContainerSchema),
  rescore: t.Optional(
    t.Union([GlobalSearchTypesRescoreSchema, t.Array(GlobalSearchTypesRescoreSchema)], {
      externalDocs: {
        url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/rescore-search-results',
      },
      description:
        'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
    }),
  ),
  retriever: t.Optional(TypesRetrieverContainerSchema),
  script_fields: t.Optional(
    t.Record(t.String(), TypesScriptFieldSchema, {
      description: 'Retrieve a script evaluation (based on different fields) for each hit.',
    }),
  ),
  search_after: t.Optional(TypesSortResultsSchema),
  size: t.Optional(
    t.Number({
      description:
        'The number of hits to return, which must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` property.',
      default: 10,
    }),
  ),
  slice: t.Optional(TypesSlicedScrollSchema),
  sort: t.Optional(TypesSortSchema),
  _source: t.Optional(GlobalSearchTypesSourceConfigSchema),
  fields: t.Optional(
    t.Array(TypesQueryDslFieldAndFormatSchema, {
      description:
        'An array of wildcard (`*`) field patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
    }),
  ),
  suggest: t.Optional(GlobalSearchTypesSuggesterSchema),
  terminate_after: t.Optional(
    t.Number({
      description:
        'The maximum number of documents to collect for each shard.\nIf a query reaches this limit, Elasticsearch terminates the query early.\nElasticsearch collects documents before sorting.\n\nIMPORTANT: Use with caution.\nElasticsearch applies this property to each shard handling the request.\nWhen possible, let Elasticsearch perform early termination automatically.\nAvoid specifying this property for requests that target data streams with backing indices across multiple data tiers.\n\nIf set to `0` (default), the query does not terminate early.',
      default: 0,
    }),
  ),
  timeout: t.Optional(
    t.String({
      description:
        'The period of time to wait for a response from each shard.\nIf no response is received before the timeout expires, the request fails and returns an error.\nDefaults to no timeout.',
    }),
  ),
  track_scores: t.Optional(
    t.Boolean({
      description:
        'If `true`, calculate and return document scores, even if the scores are not used for sorting.',
      default: false,
    }),
  ),
  version: t.Optional(
    t.Boolean({
      description: 'If `true`, the request returns the document version as part of a hit.',
      default: false,
    }),
  ),
  seq_no_primary_term: t.Optional(
    t.Boolean({
      externalDocs: {
        url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/optimistic-concurrency-control',
      },
      description:
        'If `true`, the request returns sequence number and primary term of the last modification of each hit.',
    }),
  ),
  stored_fields: t.Optional(TypesFieldsSchema),
  pit: t.Optional(GlobalSearchTypesPointInTimeReferenceSchema),
  runtime_mappings: t.Optional(TypesMappingRuntimeFieldsSchema),
  stats: t.Optional(
    t.Array(t.String(), {
      description:
        'The stats groups to associate with the search.\nEach group maintains a statistics aggregation for its associated searches.\nYou can retrieve these stats using the indices stats API.',
    }),
  ),
})

export const SearchApplicationSearchRequestBodySchema = t.Object({
  params: t.Optional(
    t.Record(t.String(), t.Object({}), {
      description:
        'Query parameters specific to this request, which will override any defaults specified in the template.',
    }),
  ),
})

export const SearchMvtRequestBodySchema = t.Object({
  aggs: t.Optional(
    t.Record(t.String(), TypesAggregationsAggregationContainerSchema, {
      description:
        "Sub-aggregations for the geotile_grid.\n\nIt supports the following aggregation types:\n\n- `avg`\n- `boxplot`\n- `cardinality`\n- `extended stats`\n- `max`\n- `median absolute deviation`\n- `min`\n- `percentile`\n- `percentile-rank`\n- `stats`\n- `sum`\n- `value count`\n\nThe aggregation names can't start with `_mvt_`. The `_mvt_` prefix is reserved for internal aggregations.",
    }),
  ),
  buffer: t.Optional(
    t.Number({
      description:
        'The size, in pixels, of a clipping buffer outside the tile. This allows renderers\nto avoid outline artifacts from geometries that extend past the extent of the tile.',
      default: 5,
    }),
  ),
  exact_bounds: t.Optional(
    t.Boolean({
      description:
        "If `false`, the meta layer's feature is the bounding box of the tile.\nIf `true`, the meta layer's feature is a bounding box resulting from a\n`geo_bounds` aggregation. The aggregation runs on <field> values that intersect\nthe `<zoom>/<x>/<y>` tile with `wrap_longitude` set to `false`. The resulting\nbounding box may be larger than the vector tile.",
      default: false,
    }),
  ),
  extent: t.Optional(
    t.Number({
      description:
        'The size, in pixels, of a side of the tile. Vector tiles are square with equal sides.',
      default: 4096,
    }),
  ),
  fields: t.Optional(TypesFieldsSchema),
  grid_agg: t.Optional(GlobalSearchMvtTypesGridAggregationTypeSchema),
  grid_precision: t.Optional(
    t.Number({
      description:
        "Additional zoom levels available through the aggs layer. For example, if `<zoom>` is `7`\nand `grid_precision` is `8`, you can zoom in up to level 15. Accepts 0-8. If 0, results\ndon't include the aggs layer.",
      default: 8,
    }),
  ),
  grid_type: t.Optional(GlobalSearchMvtTypesGridTypeSchema),
  query: t.Optional(TypesQueryDslQueryContainerSchema),
  runtime_mappings: t.Optional(TypesMappingRuntimeFieldsSchema),
  size: t.Optional(
    t.Number({
      description:
        "The maximum number of features to return in the hits layer. Accepts 0-10000.\nIf 0, results don't include the hits layer.",
      default: 10000,
    }),
  ),
  sort: t.Optional(TypesSortSchema),
  track_total_hits: t.Optional(GlobalSearchTypesTrackHitsSchema),
  with_labels: t.Optional(
    t.Boolean({
      description:
        'If `true`, the hits and aggs layers will contain additional point features representing\nsuggested label positions for the original features.\n\n* `Point` and `MultiPoint` features will have one of the points selected.\n* `Polygon` and `MultiPolygon` features will have a single point generated, either the centroid, if it is within the polygon, or another point within the polygon selected from the sorted triangle-tree.\n* `LineString` features will likewise provide a roughly central point selected from the triangle-tree.\n* The aggregation results will provide one central point for each aggregation bucket.\n\nAll attributes from the original features will also be copied to the new label features.\nIn addition, the new features will be distinguishable using the tag `_mvt_label_position`.',
    }),
  ),
})

export const SearchTemplateRequestBodySchema = t.Object({
  explain: t.Optional(
    t.Boolean({
      description:
        'If `true`, returns detailed information about score calculation as part of each hit.\nIf you specify both this and the `explain` query parameter, the API uses only the query parameter.',
      default: false,
    }),
  ),
  id: t.Optional(TypesIdSchema),
  params: t.Optional(
    t.Record(t.String(), t.Object({}), {
      description:
        'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
    }),
  ),
  profile: t.Optional(
    t.Boolean({ description: 'If `true`, the query execution is profiled.', default: false }),
  ),
  source: t.Optional(TypesScriptSourceSchema),
})

export const SecurityChangePasswordRequestBodySchema = t.Object({
  password: t.Optional(TypesPasswordSchema),
  password_hash: t.Optional(
    t.String({
      description:
        'A hash of the new password value. This must be produced using the same\nhashing algorithm as has been configured for password storage. For more details,\nsee the explanation of the `xpack.security.authc.password_hashing.algorithm`\nsetting.',
    }),
  ),
})

export const SecurityCloneApiKeyRequestBodySchema = t.Object({
  api_key: t.String({
    description:
      'The credentials of the API key to clone.\nThis is the secret value returned when the key was originally created.',
  }),
  name: t.Optional(TypesNameSchema),
  expiration: t.Optional(TypesDurationSchema),
  metadata: t.Optional(TypesMetadataSchema),
})

export const SecurityCreateApiKeyRequestBodySchema = t.Object({
  expiration: t.Optional(TypesDurationSchema),
  name: TypesNameSchema,
  role_descriptors: t.Optional(
    t.Record(t.String(), SecurityTypesRoleDescriptorSchema, {
      externalDocs: {
        url: 'https://www.elastic.co/docs/api/doc/elasticsearch/operation/operation-security-put-role',
      },
      description:
        "An array of role descriptors for this API key.\nWhen it is not specified or it is an empty array, the API key will have a point in time snapshot of permissions of the authenticated user.\nIf you supply role descriptors, the resultant permissions are an intersection of API keys permissions and the authenticated user's permissions thereby limiting the access scope for API keys.\nThe structure of role descriptor is the same as the request for the create role API.\nFor more details, refer to the create or update roles API.\n\nNOTE: Due to the way in which this permission intersection is calculated, it is not possible to create an API key that is a child of another API key, unless the derived key is created without any privileges.\nIn this case, you must explicitly specify a role descriptor with no privileges.\nThe derived API key can be used for authentication; it will not have authority to call Elasticsearch APIs.",
    }),
  ),
  metadata: t.Optional(TypesMetadataSchema),
})

export const SecurityHasPrivilegesRequestBodySchema = t.Object({
  application: t.Optional(t.Array(SecurityHasPrivilegesApplicationPrivilegesCheckSchema)),
  cluster: t.Optional(
    t.Array(SecurityTypesClusterPrivilegeSchema, {
      description: 'A list of the cluster privileges that you want to check.',
    }),
  ),
  index: t.Optional(t.Array(SecurityHasPrivilegesIndexPrivilegesCheckSchema)),
})

export const SecurityHasPrivilegesUserProfileRequestBodySchema = t.Object({
  uids: t.Array(SecurityTypesUserProfileIdSchema, {
    description:
      'A list of profile IDs. The privileges are checked for associated users of the profiles.',
  }),
  privileges: SecurityHasPrivilegesUserProfilePrivilegesCheckSchema,
})

export const SecurityPutPrivilegesRequestBodySchema = t.Record(
  t.String(),
  t.Record(t.String(), SecurityPutPrivilegesActionsSchema),
)

export const SecurityPutRoleRequestBodySchema = t.Object({
  applications: t.Optional(
    t.Array(SecurityTypesApplicationPrivilegesSchema, {
      description: 'A list of application privilege entries.',
    }),
  ),
  cluster: t.Optional(
    t.Array(SecurityTypesClusterPrivilegeSchema, {
      description:
        'A list of cluster privileges. These privileges define the cluster-level actions for users with this role.',
    }),
  ),
  global: t.Optional(
    t.Record(t.String(), t.Object({}), {
      description:
        'An object defining global privileges. A global privilege is a form of cluster privilege that is request-aware. Support for global privileges is currently limited to the management of application privileges.',
    }),
  ),
  indices: t.Optional(
    t.Array(SecurityTypesIndicesPrivilegesSchema, {
      description: 'A list of indices permissions entries.',
    }),
  ),
  remote_indices: t.Optional(
    t.Array(SecurityTypesRemoteIndicesPrivilegesSchema, {
      description:
        'A list of remote indices permissions entries.\n\nNOTE: Remote indices are effective for remote clusters configured with the API key based model.\nThey have no effect for remote clusters configured with the certificate based model.',
    }),
  ),
  remote_cluster: t.Optional(
    t.Array(SecurityTypesRemoteClusterPrivilegesSchema, {
      description: 'A list of remote cluster permissions entries.',
    }),
  ),
  metadata: t.Optional(TypesMetadataSchema),
  run_as: t.Optional(
    t.Array(t.String(), {
      externalDocs: {
        url: 'https://www.elastic.co/docs/deploy-manage/users-roles/cluster-or-deployment-auth/submitting-requests-on-behalf-of-other-users',
      },
      description:
        'A list of users that the owners of this role can impersonate. *Note*: in Serverless, the run-as feature is disabled. For API compatibility, you can still specify an empty `run_as` field, but a non-empty list will be rejected.',
    }),
  ),
  description: t.Optional(t.String({ description: 'Optional description of the role descriptor' })),
  transient_metadata: t.Optional(
    t.Record(t.String(), t.Object({}), {
      description:
        'Indicates roles that might be incompatible with the current cluster license, specifically roles with document and field level security. When the cluster license doesn’t allow certain features for a given role, this parameter is updated dynamically to list the incompatible features. If `enabled` is `false`, the role is ignored, but is still listed in the response from the authenticate API.',
    }),
  ),
})

export const SecurityPutRoleMappingRequestBodySchema = t.Object({
  enabled: t.Optional(
    t.Boolean({
      description:
        'Mappings that have `enabled` set to `false` are ignored when role mapping is performed.',
    }),
  ),
  metadata: t.Optional(TypesMetadataSchema),
  roles: t.Optional(
    t.Array(t.String(), {
      description:
        'A list of role names that are granted to the users that match the role mapping rules.\nExactly one of `roles` or `role_templates` must be specified.',
    }),
  ),
  role_templates: t.Optional(
    t.Array(SecurityTypesRoleTemplateSchema, {
      description:
        'A list of Mustache templates that will be evaluated to determine the roles names that should granted to the users that match the role mapping rules.\nExactly one of `roles` or `role_templates` must be specified.',
    }),
  ),
  rules: t.Optional(SecurityTypesRoleMappingRuleSchema),
  run_as: t.Optional(t.Array(t.String())),
})

export const SecurityPutUserRequestBodySchema = t.Object({
  username: t.Optional(TypesUsernameSchema),
  email: t.Optional(
    t.Union([t.String(), t.Union([t.String(), t.Null()])], {
      description: 'The email of the user.',
    }),
  ),
  full_name: t.Optional(
    t.Union([t.String(), t.Union([t.String(), t.Null()])], {
      description: 'The full name of the user.',
    }),
  ),
  metadata: t.Optional(TypesMetadataSchema),
  password: t.Optional(TypesPasswordSchema),
  password_hash: t.Optional(
    t.String({
      externalDocs: {
        url: 'https://www.elastic.co/docs/reference/elasticsearch/configuration-reference/security-settings#hashing-settings',
      },
      description:
        "A hash of the user's password.\nThis must be produced using the same hashing algorithm as has been configured for password storage.\nFor more details, see the explanation of the `xpack.security.authc.password_hashing.algorithm` setting in the user cache and password hash algorithm documentation.\nUsing this parameter allows the client to pre-hash the password for performance and/or confidentiality reasons.\nThe `password` parameter and the `password_hash` parameter cannot be used in the same request.",
    }),
  ),
  roles: t.Optional(
    t.Array(t.String(), {
      description:
        "A set of roles the user has.\nThe roles determine the user's access permissions.\nTo create a user without any roles, specify an empty list (`[]`).",
    }),
  ),
  enabled: t.Optional(
    t.Boolean({ description: 'Specifies whether the user is enabled.', default: true }),
  ),
})

export const SecurityQueryApiKeysRequestBodySchema = t.Object({
  aggregations: t.Optional(
    t.Record(t.String(), SecurityQueryApiKeysApiKeyAggregationContainerSchema, {
      description:
        'Any aggregations to run over the corpus of returned API keys.\nAggregations and queries work together. Aggregations are computed only on the API keys that match the query.\nThis supports only a subset of aggregation types, namely: `terms`, `range`, `date_range`, `missing`,\n`cardinality`, `value_count`, `composite`, `filter`, and `filters`.\nAdditionally, aggregations only run over the same subset of fields that query works with.',
    }),
  ),
  query: t.Optional(SecurityQueryApiKeysApiKeyQueryContainerSchema),
  from: t.Optional(
    t.Number({
      description:
        'The starting document offset.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
      default: 0,
    }),
  ),
  sort: t.Optional(TypesSortSchema),
  size: t.Optional(
    t.Number({
      description:
        'The number of hits to return.\nIt must not be negative.\nThe `size` parameter can be set to `0`, in which case no API key matches are returned, only the aggregation results.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
      default: 10,
    }),
  ),
  search_after: t.Optional(TypesSortResultsSchema),
})

export const SecurityQueryRoleRequestBodySchema = t.Object({
  query: t.Optional(SecurityQueryRoleRoleQueryContainerSchema),
  from: t.Optional(
    t.Number({
      description:
        'The starting document offset.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
      default: 0,
    }),
  ),
  sort: t.Optional(TypesSortSchema),
  size: t.Optional(
    t.Number({
      description:
        'The number of hits to return.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
      default: 10,
    }),
  ),
  search_after: t.Optional(TypesSortResultsSchema),
})

export const SecurityQueryUserRequestBodySchema = t.Object({
  query: t.Optional(SecurityQueryUserUserQueryContainerSchema),
  from: t.Optional(
    t.Number({
      description:
        'The starting document offset.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
      default: 0,
    }),
  ),
  sort: t.Optional(TypesSortSchema),
  size: t.Optional(
    t.Number({
      description:
        'The number of hits to return.\nIt must not be negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
      default: 10,
    }),
  ),
  search_after: t.Optional(TypesSortResultsSchema),
})

export const SecuritySuggestUserProfilesRequestBodySchema = t.Object({
  name: t.Optional(
    t.String({
      description:
        "A query string used to match name-related fields in user profile documents.\nName-related fields are the user's `username`, `full_name`, and `email`.",
    }),
  ),
  size: t.Optional(t.Number({ description: 'The number of profiles to return.', default: 10 })),
  data: t.Optional(
    t.Union([t.String(), t.Array(t.String())], {
      description:
        'A comma-separated list of filters for the `data` field of the profile document.\nTo return all content use `data=*`.\nTo return a subset of content, use `data=<key>` to retrieve content nested under the specified `<key>`.\nBy default, the API returns no `data` content.\nIt is an error to specify `data` as both the query parameter and the request body field.',
    }),
  ),
  hint: t.Optional(SecuritySuggestUserProfilesHintSchema),
})

export const SecurityUpdateUserProfileDataRequestBodySchema = t.Object({
  labels: t.Optional(
    t.Record(t.String(), t.Object({}), {
      description:
        'Searchable data that you want to associate with the user profile.\nThis field supports a nested data structure.\nWithin the labels object, top-level keys cannot begin with an underscore (`_`) or contain a period (`.`).',
    }),
  ),
  data: t.Optional(
    t.Record(t.String(), t.Object({}), {
      description:
        'Non-searchable data that you want to associate with the user profile.\nThis field supports a nested data structure.\nWithin the `data` object, top-level keys cannot begin with an underscore (`_`) or contain a period (`.`).\nThe data object is not searchable, but can be retrieved with the get user profile API.',
    }),
  ),
})

export const SimulateIngestRequestBodySchema = t.Object({
  docs: t.Array(IngestTypesDocumentSchema, {
    description: 'Sample documents to test in the pipeline.',
  }),
  component_template_substitutions: t.Optional(
    t.Record(t.String(), ClusterTypesComponentTemplateNodeSchema, {
      description:
        'A map of component template names to substitute component template definition objects.',
    }),
  ),
  index_template_substitutions: t.Optional(
    t.Record(t.String(), IndicesTypesIndexTemplateSchema, {
      description: 'A map of index template names to substitute index template definition objects.',
    }),
  ),
  mapping_addition: t.Optional(TypesMappingTypeMappingSchema),
  pipeline_substitutions: t.Optional(
    t.Record(t.String(), IngestTypesPipelineSchema, {
      description:
        'Pipelines to test.\nIf you don’t specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.',
    }),
  ),
})

export const SnapshotCreateRequestBodySchema = t.Object({
  expand_wildcards: t.Optional(TypesExpandWildcardsSchema),
  feature_states: t.Optional(
    t.Array(t.String(), {
      externalDocs: {
        url: 'https://www.elastic.co/docs/deploy-manage/tools/snapshot-and-restore#feature-state',
      },
      description:
        'The feature states to include in the snapshot.\nEach feature state includes one or more system indices containing related data.\nYou can view a list of eligible features using the get features API.\n\nIf `include_global_state` is `true`, all current feature states are included by default.\nIf `include_global_state` is `false`, no feature states are included by default.\n\nNote that specifying an empty array will result in the default behavior.\nTo exclude all feature states, regardless of the `include_global_state` value, specify an array with only the value `none` (`["none"]`).',
    }),
  ),
  ignore_unavailable: t.Optional(
    t.Boolean({
      description:
        'If `true`, the request ignores data streams and indices in `indices` that are missing or closed.\nIf `false`, the request returns an error for any data stream or index that is missing or closed.',
      default: false,
    }),
  ),
  include_global_state: t.Optional(
    t.Boolean({
      description:
        'If `true`, the current cluster state is included in the snapshot.\nThe cluster state includes persistent cluster settings, composable index templates, legacy index templates, ingest pipelines, and ILM policies.\nIt also includes data stored in system indices, such as Watches and task records (configurable via `feature_states`).',
      default: true,
    }),
  ),
  indices: t.Optional(TypesIndicesSchema),
  metadata: t.Optional(TypesMetadataSchema),
  partial: t.Optional(
    t.Boolean({
      description:
        'If `true`, allows the snapshot to proceed even if some of the target shards are unavailable.\nIn this case, the resulting snapshot will not contain snapshots of the unavailable target shards, and will report its state as `PARTIAL`.\nAdditionally, if `true`, allows index metadata operations such as deletions while the snapshot is in progress.\nThis is almost always preferable to failing the snapshot completely when a single shard is unavailable, and blocking index metadata operations.\n\nIf `false`, the entire restore operation will fail if one or more indices included in the snapshot do not have all primary shards available, and index metadata operations such as deletions will be forbidden until the snapshot completes.',
      default: false,
    }),
  ),
})

export const SnapshotCreateRepositoryRequestBodySchema = SnapshotTypesRepositorySchema

export const SqlQueryRequestBodySchema = t.Object({
  allow_partial_search_results: t.Optional(
    t.Boolean({
      description:
        'If `true`, the response has partial results when there are shard request timeouts or shard failures.\nIf `false`, the API returns an error with no partial results.',
      default: false,
    }),
  ),
  catalog: t.Optional(
    t.String({
      description:
        'The default catalog (cluster) for queries.\nIf unspecified, the queries execute on the data in the local cluster only.',
    }),
  ),
  columnar: t.Optional(
    t.Boolean({
      externalDocs: {
        url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/sql-rest-columnar',
      },
      description:
        'If `true`, the results are in a columnar fashion: one row represents all the values of a certain column from the current page of results.\nThe API supports this parameter only for CBOR, JSON, SMILE, and YAML responses.',
      default: false,
    }),
  ),
  cursor: t.Optional(
    t.String({
      description:
        'The cursor used to retrieve a set of paginated results.\nIf you specify a cursor, the API only uses the `columnar` and `time_zone` request body parameters.\nIt ignores other request body parameters.',
    }),
  ),
  fetch_size: t.Optional(
    t.Number({
      description: 'The maximum number of rows (or entries) to return in one response.',
      default: 1000,
    }),
  ),
  field_multi_value_leniency: t.Optional(
    t.Boolean({
      description:
        'If `false`, the API returns an exception when encountering multiple values for a field.\nIf `true`, the API is lenient and returns the first value from the array with no guarantee of consistent results.',
      default: false,
    }),
  ),
  filter: t.Optional(TypesQueryDslQueryContainerSchema),
  index_using_frozen: t.Optional(
    t.Boolean({ description: 'If `true`, the search can run on frozen indices.', default: false }),
  ),
  keep_alive: t.Optional(TypesDurationSchema),
  keep_on_completion: t.Optional(
    t.Boolean({
      description:
        "If `true`, Elasticsearch stores synchronous searches if you also specify the `wait_for_completion_timeout` parameter.\nIf `false`, Elasticsearch only stores async searches that don't finish before the `wait_for_completion_timeout`.",
      default: false,
    }),
  ),
  page_timeout: t.Optional(TypesDurationSchema),
  params: t.Optional(
    t.Array(t.Object({}), { description: 'The values for parameters in the query.' }),
  ),
  query: t.Optional(
    t.String({
      externalDocs: { url: 'https://www.elastic.co/docs/reference/query-languages/sql/sql-spec' },
      description: 'The SQL query to run.',
    }),
  ),
  request_timeout: t.Optional(TypesDurationSchema),
  runtime_mappings: t.Optional(TypesMappingRuntimeFieldsSchema),
  time_zone: t.Optional(TypesTimeZoneSchema),
  wait_for_completion_timeout: t.Optional(TypesDurationSchema),
})

export const SqlTranslateRequestBodySchema = t.Object({
  fetch_size: t.Optional(
    t.Number({
      description: 'The maximum number of rows (or entries) to return in one response.',
      default: 1000,
    }),
  ),
  filter: t.Optional(TypesQueryDslQueryContainerSchema),
  query: t.String({ description: 'The SQL query to run.' }),
  time_zone: t.Optional(TypesTimeZoneSchema),
})

export const TermsEnumRequestBodySchema = t.Object({
  field: TypesFieldSchema,
  size: t.Optional(
    t.Number({ description: 'The number of matching terms to return.', default: 10 }),
  ),
  timeout: t.Optional(TypesDurationSchema),
  case_insensitive: t.Optional(
    t.Boolean({
      description:
        'When `true`, the provided search string is matched against index terms without case sensitivity.',
      default: false,
    }),
  ),
  index_filter: t.Optional(TypesQueryDslQueryContainerSchema),
  string: t.Optional(
    t.String({
      description:
        "The string to match at the start of indexed terms.\nIf it is not provided, all terms in the field are considered.\n\n> info\n> The prefix string cannot be larger than the largest possible keyword value, which is Lucene's term byte-length limit of 32766.",
    }),
  ),
  search_after: t.Optional(
    t.String({
      description:
        'The string after which terms in the index should be returned.\nIt allows for a form of pagination if the last result from one request is passed as the `search_after` parameter for a subsequent request.',
    }),
  ),
})

export const TermvectorsRequestBodySchema = t.Object({
  doc: t.Optional(
    t.Object(
      {},
      {
        description:
          'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
      },
    ),
  ),
  filter: t.Optional(GlobalTermvectorsFilterSchema),
  per_field_analyzer: t.Optional(
    t.Record(t.String(), t.String(), {
      description:
        'Override the default per-field analyzer.\nThis is useful in order to generate term vectors in any fashion, especially when using artificial documents.\nWhen providing an analyzer for a field that already stores term vectors, the term vectors will be regenerated.',
    }),
  ),
  fields: t.Optional(
    t.Array(TypesFieldSchema, {
      description:
        'A list of fields to include in the statistics.\nIt is used as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
    }),
  ),
  field_statistics: t.Optional(
    t.Boolean({
      description:
        'If `true`, the response includes:\n\n* The document count (how many documents contain this field).\n* The sum of document frequencies (the sum of document frequencies for all terms in this field).\n* The sum of total term frequencies (the sum of total term frequencies of each term in this field).',
      default: true,
    }),
  ),
  offsets: t.Optional(
    t.Boolean({ description: 'If `true`, the response includes term offsets.', default: true }),
  ),
  payloads: t.Optional(
    t.Boolean({ description: 'If `true`, the response includes term payloads.', default: true }),
  ),
  positions: t.Optional(
    t.Boolean({ description: 'If `true`, the response includes term positions.', default: true }),
  ),
  term_statistics: t.Optional(
    t.Boolean({
      description:
        'If `true`, the response includes:\n\n* The total term frequency (how often a term occurs in all documents).\n* The document frequency (the number of documents containing the current term).\n\nBy default these values are not returned since term statistics can have a serious performance impact.',
      default: false,
    }),
  ),
  routing: t.Optional(
    t.String({
      externalDocs: {
        url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-shard-routing',
      },
      description: 'A custom value that is used to route operations to a specific shard.',
    }),
  ),
  version: t.Optional(TypesVersionNumberSchema),
  version_type: t.Optional(TypesVersionTypeSchema),
})

export const TextStructureFindMessageStructureRequestBodySchema = t.Object({
  messages: t.Array(t.String(), { description: 'The list of messages you want to analyze.' }),
})

export const TextStructureTestGrokPatternRequestBodySchema = t.Object({
  grok_pattern: TypesGrokPatternSchema,
  text: t.Array(t.String(), { description: 'The lines of text to run the Grok pattern on.' }),
})

export const TransformPreviewTransformRequestBodySchema = t.Object({
  dest: t.Optional(TransformTypesDestinationSchema),
  description: t.Optional(t.String({ description: 'Free text description of the transform.' })),
  frequency: t.Optional(TypesDurationSchema),
  pivot: t.Optional(TransformTypesPivotSchema),
  source: t.Optional(TransformTypesSourceSchema),
  settings: t.Optional(TransformTypesSettingsSchema),
  sync: t.Optional(TransformTypesSyncContainerSchema),
  retention_policy: t.Optional(TransformTypesRetentionPolicyContainerSchema),
  latest: t.Optional(TransformTypesLatestSchema),
})

export const WatcherExecuteWatchRequestBodySchema = t.Object({
  action_modes: t.Optional(
    t.Record(t.String(), WatcherTypesActionExecutionModeSchema, {
      description: 'Determines how to handle the watch actions as part of the watch execution.',
    }),
  ),
  alternative_input: t.Optional(
    t.Record(t.String(), t.Object({}), {
      description:
        'When present, the watch uses this object as a payload instead of executing its own input.',
    }),
  ),
  ignore_condition: t.Optional(
    t.Boolean({
      description:
        'When set to `true`, the watch execution uses the always condition. This can also be specified as an HTTP parameter.',
      default: false,
    }),
  ),
  record_execution: t.Optional(
    t.Boolean({
      description:
        'When set to `true`, the watch record representing the watch execution result is persisted to the `.watcher-history` index for the current time.\nIn addition, the status of the watch is updated, possibly throttling subsequent runs.\nThis can also be specified as an HTTP parameter.',
      default: false,
    }),
  ),
  simulated_actions: t.Optional(WatcherTypesSimulatedActionsSchema),
  trigger_data: t.Optional(WatcherTypesScheduleTriggerEventSchema),
  watch: t.Optional(WatcherTypesWatchSchema),
})

export const WatcherPutWatchRequestBodySchema = t.Object({
  actions: t.Optional(
    t.Record(t.String(), WatcherTypesActionSchema, {
      description: 'The list of actions that will be run if the condition matches.',
    }),
  ),
  condition: t.Optional(WatcherTypesConditionContainerSchema),
  input: t.Optional(WatcherTypesInputContainerSchema),
  metadata: t.Optional(TypesMetadataSchema),
  throttle_period: t.Optional(TypesDurationSchema),
  throttle_period_in_millis: t.Optional(TypesDurationValueUnitMillisSchema),
  transform: t.Optional(TypesTransformContainerSchema),
  trigger: t.Optional(WatcherTypesTriggerContainerSchema),
})

export const WatcherQueryWatchesRequestBodySchema = t.Object({
  from: t.Optional(
    t.Number({
      description: 'The offset from the first result to fetch.\nIt must be non-negative.',
      default: 0,
    }),
  ),
  size: t.Optional(
    t.Number({
      description: 'The number of hits to return.\nIt must be non-negative.',
      default: 10,
    }),
  ),
  query: t.Optional(TypesQueryDslQueryContainerSchema),
  sort: t.Optional(TypesSortSchema),
  search_after: t.Optional(TypesSortResultsSchema),
})
