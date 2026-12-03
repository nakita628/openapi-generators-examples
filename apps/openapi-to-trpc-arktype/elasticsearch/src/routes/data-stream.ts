import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IndicesDataStreamsStatsDataStreamsStatsItemSchema,
  IndicesGetDataLifecycleDataStreamWithLifecycleSchema,
  IndicesGetDataLifecycleTypesGlobalRetentionSchema,
  IndicesGetDataStreamMappingsDataStreamMappingsSchema,
  IndicesGetDataStreamOptionsDataStreamWithOptionsSchema,
  IndicesGetDataStreamSettingsDataStreamSettingsSchema,
  IndicesModifyDataStreamActionSchema,
  IndicesPutDataStreamMappingsUpdatedDataStreamMappingsSchema,
  IndicesPutDataStreamSettingsUpdatedDataStreamSettingsSchema,
  IndicesTypesDataStreamFailureStoreSchema,
  IndicesTypesDataStreamSchema,
  IndicesTypesDownsamplingRoundSchema,
  IndicesTypesIndexCheckOnStartupSchema,
  IndicesTypesIndexRoutingSchema,
  IndicesTypesIndexSegmentSortSchema,
  IndicesTypesIndexSettingBlocksSchema,
  IndicesTypesIndexSettingsAnalysisSchema,
  IndicesTypesIndexSettingsLifecycleSchema,
  IndicesTypesIndexSettingsSchema,
  IndicesTypesIndexSettingsTimeSeriesSchema,
  IndicesTypesIndexSettingsUnassignedSchema,
  IndicesTypesIndexVersioningSchema,
  IndicesTypesIndexingPressureSchema,
  IndicesTypesIndexingSlowlogSettingsSchema,
  IndicesTypesMappingLimitSettingsSchema,
  IndicesTypesMergeSchema,
  IndicesTypesQueriesSchema,
  IndicesTypesRequestsSchema,
  IndicesTypesSamplingMethodSchema,
  IndicesTypesSettingsAnalyzeSchema,
  IndicesTypesSettingsHighlightSchema,
  IndicesTypesSettingsQueryStringSchema,
  IndicesTypesSettingsSearchSchema,
  IndicesTypesSettingsSimilaritySchema,
  IndicesTypesSoftDeletesSchema,
  IndicesTypesStorageSchema,
  IndicesTypesTranslogSchema,
  SpecUtilsNullValueSchema,
  SpecUtilsStringifiedEpochTimeUnitMillisSchema,
  SpecUtilsStringifiedintegerSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesByteSizeSchema,
  TypesDataStreamNameSchema,
  TypesDataStreamNamesSchema,
  TypesDateTimeSchema,
  TypesDurationSchema,
  TypesExpandWildcardsSchema,
  TypesIndexNameSchema,
  TypesIndicesSchema,
  TypesMappingAllFieldSchema,
  TypesMappingDataStreamTimestampSchema,
  TypesMappingDynamicMappingSchema,
  TypesMappingDynamicTemplateSchema,
  TypesMappingFieldNamesFieldSchema,
  TypesMappingIndexFieldSchema,
  TypesMappingPropertySchema,
  TypesMappingRoutingFieldSchema,
  TypesMappingRuntimeFieldSchema,
  TypesMappingSizeFieldSchema,
  TypesMappingSourceFieldSchema,
  TypesMappingSubobjectsSchema,
  TypesMetadataSchema,
  TypesNameSchema,
  TypesPipelineNameSchema,
  TypesShardStatisticsSchema,
  TypesUuidSchema,
} from '../components'

const t = initTRPC.create()

export const dataStreamRouter = t.router({
  getDataStreamName: t.procedure
    .input(
      type({
        name: TypesDataStreamNamesSchema,
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'include_defaults?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'verbose?': 'boolean',
      }),
    )
    .output(type({ data_streams: type(IndicesTypesDataStreamSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataStreamName: t.procedure
    .input(
      type({
        name: TypesDataStreamNameSchema,
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataStreamName: t.procedure
    .input(
      type({
        name: TypesDataStreamNamesSchema,
        'master_timeout?': TypesDurationSchema,
        'expand_wildcards?': TypesExpandWildcardsSchema,
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataStreamStats: t.procedure
    .input(type({ 'expand_wildcards?': TypesExpandWildcardsSchema }))
    .output(
      type({
        _shards: TypesShardStatisticsSchema.describe(
          'Contains information about shards that attempted to execute the request.',
        ),
        backing_indices: type('number').describe(
          'Total number of backing indices for the selected data streams.',
        ),
        data_stream_count: type('number').describe('Total number of selected data streams.'),
        data_streams: type(IndicesDataStreamsStatsDataStreamsStatsItemSchema)
          .array()
          .describe('Contains statistics for the selected data streams.'),
        'total_store_sizes?': TypesByteSizeSchema.describe(
          'Total size of all shards for the selected data streams.\nThis property is included only if the `human` query parameter is `true`',
        ),
        total_store_size_bytes: type('number').describe(
          'Total size, in bytes, of all shards for the selected data streams.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataStreamNameStats: t.procedure
    .input(type({ name: TypesIndicesSchema, 'expand_wildcards?': TypesExpandWildcardsSchema }))
    .output(
      type({
        _shards: TypesShardStatisticsSchema.describe(
          'Contains information about shards that attempted to execute the request.',
        ),
        backing_indices: type('number').describe(
          'Total number of backing indices for the selected data streams.',
        ),
        data_stream_count: type('number').describe('Total number of selected data streams.'),
        data_streams: type(IndicesDataStreamsStatsDataStreamsStatsItemSchema)
          .array()
          .describe('Contains statistics for the selected data streams.'),
        'total_store_sizes?': TypesByteSizeSchema.describe(
          'Total size of all shards for the selected data streams.\nThis property is included only if the `human` query parameter is `true`',
        ),
        total_store_size_bytes: type('number').describe(
          'Total size, in bytes, of all shards for the selected data streams.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataStreamNameLifecycle: t.procedure
    .input(
      type({
        name: TypesDataStreamNamesSchema,
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'include_defaults?': 'boolean',
        'master_timeout?': TypesDurationSchema,
      }),
    )
    .output(
      type({
        data_streams: type(IndicesGetDataLifecycleDataStreamWithLifecycleSchema).array(),
        global_retention: IndicesGetDataLifecycleTypesGlobalRetentionSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataStreamNameLifecycle: t.procedure
    .input(
      type({
        name: TypesDataStreamNamesSchema,
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
        'data_retention?': TypesDurationSchema.describe(
          'If defined, every document added to this data stream will be stored at least for this time frame.\nAny time after this duration the document could be deleted.\nWhen empty, every document in this data stream will be stored indefinitely.',
        ),
        'downsampling?': type(IndicesTypesDownsamplingRoundSchema)
          .array()
          .describe(
            'The downsampling configuration to execute for the managed backing index after rollover.',
          ),
        'downsampling_method?': IndicesTypesSamplingMethodSchema.describe(
          'The method used to downsample the data. There are two options `aggregate` and `last_value`. It requires\n`downsampling` to be defined. Defaults to `aggregate`.',
        ),
        'enabled?': type('boolean').describe(
          "If defined, it turns data stream lifecycle on/off (`true`/`false`) for this data stream. A data stream lifecycle\nthat's disabled (enabled: `false`) will have no effect on the data stream.",
        ),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataStreamNameLifecycle: t.procedure
    .input(
      type({
        name: TypesDataStreamNamesSchema,
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataStreamNameOptions: t.procedure
    .input(
      type({
        name: TypesDataStreamNamesSchema,
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'master_timeout?': TypesDurationSchema,
      }),
    )
    .output(
      type({ data_streams: type(IndicesGetDataStreamOptionsDataStreamWithOptionsSchema).array() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataStreamNameOptions: t.procedure
    .input(
      type({
        name: TypesDataStreamNamesSchema,
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
        'failure_store?': IndicesTypesDataStreamFailureStoreSchema.describe(
          'If defined, it will update the failure store configuration of every data stream resolved by the name expression.',
        ),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataStreamNameOptions: t.procedure
    .input(
      type({
        name: TypesDataStreamNamesSchema,
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataStream: t.procedure
    .input(
      type({
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'include_defaults?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'verbose?': 'boolean',
      }),
    )
    .output(type({ data_streams: type(IndicesTypesDataStreamSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataStreamNameMappings: t.procedure
    .input(type({ name: TypesIndicesSchema, 'master_timeout?': TypesDurationSchema }))
    .output(
      type({ data_streams: type(IndicesGetDataStreamMappingsDataStreamMappingsSchema).array() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataStreamNameMappings: t.procedure
    .input(
      type({
        name: TypesIndicesSchema,
        'dry_run?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
        'all_field?': TypesMappingAllFieldSchema,
        'date_detection?': 'boolean',
        'dynamic?': TypesMappingDynamicMappingSchema,
        'dynamic_date_formats?': 'string[]',
        'dynamic_templates?': type(type({ '[string]': TypesMappingDynamicTemplateSchema })).array(),
        '_field_names?': TypesMappingFieldNamesFieldSchema,
        'index_field?': TypesMappingIndexFieldSchema,
        '_meta?': TypesMetadataSchema,
        'numeric_detection?': 'boolean',
        'properties?': type({ '[string]': TypesMappingPropertySchema }),
        '_routing?': TypesMappingRoutingFieldSchema,
        '_size?': TypesMappingSizeFieldSchema,
        '_source?': TypesMappingSourceFieldSchema,
        'runtime?': type({ '[string]': TypesMappingRuntimeFieldSchema }),
        'enabled?': 'boolean',
        'subobjects?': TypesMappingSubobjectsSchema,
        '_data_stream_timestamp?': TypesMappingDataStreamTimestampSchema,
      }),
    )
    .output(
      type({
        data_streams: type(IndicesPutDataStreamMappingsUpdatedDataStreamMappingsSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataStreamNameSettings: t.procedure
    .input(type({ name: TypesIndicesSchema, 'master_timeout?': TypesDurationSchema }))
    .output(
      type({ data_streams: type(IndicesGetDataStreamSettingsDataStreamSettingsSchema).array() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataStreamNameSettings: t.procedure
    .input(
      type({
        name: TypesIndicesSchema,
        'dry_run?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
        'index?': IndicesTypesIndexSettingsSchema,
        'mode?': 'string',
        'routing_path?': 'string | string[]',
        'soft_deletes?': IndicesTypesSoftDeletesSchema,
        'sort?': IndicesTypesIndexSegmentSortSchema,
        'number_of_shards?': 'number | string',
        'number_of_replicas?': 'number | string',
        'number_of_routing_shards?': 'number',
        'check_on_startup?': IndicesTypesIndexCheckOnStartupSchema,
        'codec?': 'string',
        'routing_partition_size?': SpecUtilsStringifiedintegerSchema,
        'load_fixed_bitset_filters_eagerly?': 'boolean',
        'hidden?': 'boolean | string',
        'auto_expand_replicas?': type('string').or(SpecUtilsNullValueSchema),
        'merge?': IndicesTypesMergeSchema,
        'search?': IndicesTypesSettingsSearchSchema,
        'refresh_interval?': TypesDurationSchema,
        'max_result_window?': SpecUtilsStringifiedintegerSchema,
        'max_inner_result_window?': 'number',
        'max_rescore_window?': 'number',
        'max_docvalue_fields_search?': 'number',
        'max_script_fields?': 'number',
        'max_ngram_diff?': 'number',
        'max_shingle_diff?': 'number',
        'blocks?': IndicesTypesIndexSettingBlocksSchema,
        'max_refresh_listeners?': 'number',
        'analyze?': IndicesTypesSettingsAnalyzeSchema.describe(
          'Settings to define analyzers, tokenizers, token filters and character filters.\nRefer to the linked documentation for step-by-step examples of updating analyzers on existing indices.',
        ),
        'highlight?': IndicesTypesSettingsHighlightSchema,
        'max_terms_count?': 'number',
        'max_regex_length?': 'number',
        'routing?': IndicesTypesIndexRoutingSchema,
        'unassigned?': IndicesTypesIndexSettingsUnassignedSchema,
        'gc_deletes?': TypesDurationSchema,
        'default_pipeline?': TypesPipelineNameSchema,
        'final_pipeline?': TypesPipelineNameSchema,
        'lifecycle?': IndicesTypesIndexSettingsLifecycleSchema,
        'provided_name?': TypesNameSchema,
        'creation_date?': SpecUtilsStringifiedEpochTimeUnitMillisSchema,
        'creation_date_string?': TypesDateTimeSchema,
        'uuid?': TypesUuidSchema,
        'version?': IndicesTypesIndexVersioningSchema,
        'verified_before_close?': 'boolean | string',
        'format?': 'string | number',
        'max_slices_per_scroll?': 'number',
        'translog?': IndicesTypesTranslogSchema,
        'query_string?': IndicesTypesSettingsQueryStringSchema,
        'priority?': 'number | string',
        'top_metrics_max_size?': 'number',
        'analysis?': IndicesTypesIndexSettingsAnalysisSchema,
        'settings?': IndicesTypesIndexSettingsSchema,
        'time_series?': IndicesTypesIndexSettingsTimeSeriesSchema,
        'queries?': IndicesTypesQueriesSchema,
        'requests?': IndicesTypesRequestsSchema,
        'similarity?': type({ '[string]': IndicesTypesSettingsSimilaritySchema }).describe(
          'Configure custom similarity settings to customize how search results are scored.',
        ),
        'mapping?': IndicesTypesMappingLimitSettingsSchema.describe(
          'Enable or disable dynamic mapping for an index.',
        ),
        'indexing.slowlog?': IndicesTypesIndexingSlowlogSettingsSchema,
        'indexing_pressure?': IndicesTypesIndexingPressureSchema.describe(
          'Configure indexing back pressure limits.',
        ),
        'store?': IndicesTypesStorageSchema.describe(
          'The store module allows you to control how index data is stored and accessed on disk.',
        ),
      }),
    )
    .output(
      type({
        data_streams: type(IndicesPutDataStreamSettingsUpdatedDataStreamSettingsSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataStreamMigrateName: t.procedure
    .input(
      type({
        name: TypesIndexNameSchema,
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataStreamModify: t.procedure
    .input(
      type({
        actions: type(IndicesModifyDataStreamActionSchema).array().describe('Actions to perform.'),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataStreamPromoteName: t.procedure
    .input(type({ name: TypesIndexNameSchema, 'master_timeout?': TypesDurationSchema }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
