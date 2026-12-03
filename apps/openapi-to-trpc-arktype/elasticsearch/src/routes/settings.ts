import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IndicesTypesIndexCheckOnStartupSchema,
  IndicesTypesIndexRoutingSchema,
  IndicesTypesIndexSegmentSortSchema,
  IndicesTypesIndexSettingBlocksSchema,
  IndicesTypesIndexSettingsAnalysisSchema,
  IndicesTypesIndexSettingsLifecycleSchema,
  IndicesTypesIndexSettingsSchema,
  IndicesTypesIndexSettingsTimeSeriesSchema,
  IndicesTypesIndexSettingsUnassignedSchema,
  IndicesTypesIndexStateSchema,
  IndicesTypesIndexVersioningSchema,
  IndicesTypesIndexingPressureSchema,
  IndicesTypesIndexingSlowlogSettingsSchema,
  IndicesTypesMappingLimitSettingsSchema,
  IndicesTypesMergeSchema,
  IndicesTypesQueriesSchema,
  IndicesTypesRequestsSchema,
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
  TypesDateTimeSchema,
  TypesDurationSchema,
  TypesExpandWildcardsSchema,
  TypesNameSchema,
  TypesNamesSchema,
  TypesPipelineNameSchema,
  TypesUuidSchema,
} from '../components'

const t = initTRPC.create()

export const settingsRouter = t.router({
  getSettings: t.procedure
    .input(
      type({
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'flat_settings?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'include_defaults?': 'boolean',
        'local?': 'boolean',
        'master_timeout?': TypesDurationSchema,
      }),
    )
    .output(type({ '[string]': IndicesTypesIndexStateSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSettings: t.procedure
    .input(
      type({
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'flat_settings?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'preserve_existing?': 'boolean',
        'reopen?': 'boolean',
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
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsName: t.procedure
    .input(
      type({
        name: TypesNamesSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'flat_settings?': 'boolean',
        'ignore_unavailable?': 'boolean',
        'include_defaults?': 'boolean',
        'local?': 'boolean',
        'master_timeout?': TypesDurationSchema,
      }),
    )
    .output(type({ '[string]': IndicesTypesIndexStateSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
