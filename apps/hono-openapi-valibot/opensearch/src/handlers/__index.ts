import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CommonConflictsSchema,
  CommonDerivedFieldSchema,
  CommonDurationSchema,
  CommonExpandWildcardSchema,
  CommonFieldSchema,
  CommonFieldsSchema,
  CommonIdSchema,
  CommonIdsSchema,
  CommonIndexNameSchema,
  CommonLevelSchema,
  CommonMetadataSchema,
  CommonNameSchema,
  CommonOpTypeSchema,
  CommonRoutingSchema,
  CommonScriptSchema,
  CommonScriptFieldSchema,
  CommonSearchTypeSchema,
  CommonSlicedScrollSchema,
  CommonSlicesCalculationSchema,
  CommonSortSchema,
  CommonSortResultsSchema,
  CommonSuggestModeSchema,
  CommonVersionTypeSchema,
  CommonAggregationsAggregationContainerSchema,
  CommonAnalysisCharFilterSchema,
  CommonAnalysisTokenFilterSchema,
  CommonAnalysisTokenizerSchema,
  CommonMappingDynamicMappingSchema,
  CommonMappingDynamicTemplateSchema,
  CommonMappingFieldNamesFieldSchema,
  CommonMappingPropertySchema,
  CommonMappingRoutingFieldSchema,
  CommonMappingSourceFieldSchema,
  CommonMappingTypeMappingSchema,
  CommonQueryDslFieldAndFormatSchema,
  CommonQueryDslOperatorSchema,
  CommonQueryDslQueryContainerSchema,
  CoreMgetOperationSchema,
  CoreMtermvectorsOperationSchema,
  CoreRankEvalRankEvalMetricSchema,
  CoreRankEvalRankEvalRequestItemSchema,
  CoreSearchFieldCollapseSchema,
  CoreSearchHighlightSchema,
  CoreSearchPointInTimeReferenceSchema,
  CoreSearchRescoreSchema,
  CoreSearchSourceConfigSchema,
  CoreSearchSuggesterSchema,
  CoreSearchTrackHitsSchema,
  CoreTermvectorsFilterSchema,
  IndicesCommonAliasSchema,
  IndicesCommonIndexSettingsSchema,
  IndicesAddBlockIndicesBlockOptionsSchema,
  IndicesAnalyzeTextToAnalyzeSchema,
  IndicesShardStoresShardStoreStatusSchema,
  IndicesStatsMetricSchema,
  IngestionCommonResumeIngestionRequestSchema,
  BulkStream200Response,
  Bulk200Response,
  Count200Response,
  CreatePit200Response,
  Create201Response,
  DeleteByQuery200Response,
  Delete200Response,
  Delete404Response,
  ExistsSource200Response,
  ExistsSource404Response,
  Exists200Response,
  Exists404Response,
  Explain200Response,
  FieldCaps200Response,
  GetSource200Response,
  GetSource404Response,
  Get200Response,
  Get404Response,
  Index200Response,
  Index201Response,
  IndicesAddBlock200Response,
  IndicesAnalyze200Response,
  IndicesClearCache200Response,
  IndicesClone200Response,
  IndicesClose200Response,
  IndicesCreate200Response,
  IndicesCreate400Response,
  IndicesCreate500Response,
  IndicesDeleteAlias200Response,
  IndicesDelete200Response,
  IndicesDelete404Response,
  IndicesExistsAlias200Response,
  IndicesExistsAlias404Response,
  IndicesExists200Response,
  IndicesExists404Response,
  IndicesFlush200Response,
  IndicesForcemerge200Response,
  IndicesGetAlias200Response,
  IndicesGetAlias404Response,
  IndicesGetFieldMapping200Response,
  IndicesGetMapping200Response,
  IndicesGetSettings200Response,
  IndicesGetUpgrade200Response,
  IndicesGet200Response,
  IndicesOpen200Response,
  IndicesPutAlias200Response,
  IndicesPutMapping200Response,
  IndicesPutSettings200Response,
  IndicesRecovery200Response,
  IndicesRefresh200Response,
  IndicesSegments200Response,
  IndicesShardStores200Response,
  IndicesShrink200Response,
  IndicesSplit200Response,
  IndicesStats200Response,
  IndicesUpgrade200Response,
  IndicesValidateQuery200Response,
  IngestionGetState200Response,
  IngestionPause200Response,
  IngestionResume200Response,
  Mget200Response,
  MsearchTemplate200Response,
  Msearch200Response,
  Mtermvectors200Response,
  RankEval200Response,
  SearchShards200Response,
  SearchTemplate200Response,
  Search200Response,
  Search400Response,
  Search404Response,
  Termvectors200Response,
  UpdateByQuery200Response,
  Update200Response,
} from '../components'

export const indexHandler = new Hono()
  .get(
    '/:index',
    describeRoute({
      operationId: 'indices.get.0',
      description: 'Returns information about one or more indexes.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/index-apis/get-index/',
      },
      responses: { '200': IndicesGet200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        flat_settings: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        include_defaults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        local: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        master_timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index',
    describeRoute({
      operationId: 'indices.create.0',
      description: 'Creates an index with optional settings and mappings.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/index-apis/create-index/',
      },
      responses: {
        '200': IndicesCreate200Response,
        '400': IndicesCreate400Response,
        '500': IndicesCreate500Response,
      },
    }),
    validator('param', v.object({ index: CommonIndexNameSchema })),
    validator(
      'query',
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        wait_for_active_shards: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.pipe(v.string(), v.regex(/^[+-]?\d+$/)),
                ]),
                v.description('The number of active shards to wait for.'),
              ),
              v.pipe(
                v.union([
                  v.pipe(v.literal('all'), v.description('Wait for all shards to be active.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.null(),
                    ),
                    v.description(
                      'null represents the default value (which defaults to one shard copy).',
                    ),
                  ),
                ]),
                v.description('Determines how many shards to wait for.'),
              ),
            ]),
            v.description(
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
            ),
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            aliases: v.pipe(
              v.record(v.string(), IndicesCommonAliasSchema),
              v.description('Aliases for the index.'),
            ),
            mappings: CommonMappingTypeMappingSchema,
            settings: IndicesCommonIndexSettingsSchema,
          }),
        ),
        v.description('The configuration for the index (`settings` and `mappings`)'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:index',
    describeRoute({
      operationId: 'indices.delete.0',
      description: 'Deletes an index.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/index-apis/delete-index/',
      },
      responses: { '200': IndicesDelete200Response, '404': IndicesDelete404Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/:index',
    describeRoute({
      operationId: 'indices.exists.0',
      description: 'Returns information about whether a particular index exists.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/index-apis/exists/' },
      responses: { '200': IndicesExists200Response, '404': IndicesExists404Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        flat_settings: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        include_defaults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        local: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_alias',
    describeRoute({
      operationId: 'indices.get_alias.2',
      description: 'Returns an alias.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/im-plugin/index-alias/' },
      responses: { '200': IndicesGetAlias200Response, '404': IndicesGetAlias404Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        local: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index/_alias',
    describeRoute({
      operationId: 'indices.put_alias.5',
      description: 'Creates or updates an alias.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/index-apis/update-alias/',
      },
      responses: { '200': IndicesPutAlias200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.object({
          alias: v.optional(v.string()),
          filter: v.optional(CommonQueryDslQueryContainerSchema),
          index: v.optional(v.string()),
          index_routing: v.optional(CommonRoutingSchema),
          is_write_index: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
              ),
            ),
          ),
          routing: v.optional(CommonRoutingSchema),
          search_routing: v.optional(CommonRoutingSchema),
          is_hidden: v.pipe(
            v.optional(v.boolean(), false),
            v.description('If `true`, the alias will be hidden`.'),
          ),
        }),
        v.description('The settings for the alias, such as `routing` or `filter`'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_alias/:name',
    describeRoute({
      operationId: 'indices.get_alias.3',
      description: 'Returns an alias.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/im-plugin/index-alias/' },
      responses: { '200': IndicesGetAlias200Response, '404': IndicesGetAlias404Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
        name: v.pipe(
          v.union([
            CommonNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of aliases to retrieve. Supports wildcards (`*`).  To retrieve all aliases, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        local: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index/_alias/:name',
    describeRoute({
      operationId: 'indices.put_alias.7',
      description: 'Creates or updates an alias.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/index-apis/update-alias/',
      },
      responses: { '200': IndicesPutAlias200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
        name: CommonNameSchema,
      }),
    ),
    validator(
      'query',
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.object({
          alias: v.optional(v.string()),
          filter: v.optional(CommonQueryDslQueryContainerSchema),
          index: v.optional(v.string()),
          index_routing: v.optional(CommonRoutingSchema),
          is_write_index: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
              ),
            ),
          ),
          routing: v.optional(CommonRoutingSchema),
          search_routing: v.optional(CommonRoutingSchema),
          is_hidden: v.pipe(
            v.optional(v.boolean(), false),
            v.description('If `true`, the alias will be hidden`.'),
          ),
        }),
        v.description('The settings for the alias, such as `routing` or `filter`'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_alias/:name',
    describeRoute({
      operationId: 'indices.put_alias.6',
      description: 'Creates or updates an alias.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/index-apis/update-alias/',
      },
      responses: { '200': IndicesPutAlias200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
        name: CommonNameSchema,
      }),
    ),
    validator(
      'query',
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.object({
          alias: v.optional(v.string()),
          filter: v.optional(CommonQueryDslQueryContainerSchema),
          index: v.optional(v.string()),
          index_routing: v.optional(CommonRoutingSchema),
          is_write_index: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
              ),
            ),
          ),
          routing: v.optional(CommonRoutingSchema),
          search_routing: v.optional(CommonRoutingSchema),
          is_hidden: v.pipe(
            v.optional(v.boolean(), false),
            v.description('If `true`, the alias will be hidden`.'),
          ),
        }),
        v.description('The settings for the alias, such as `routing` or `filter`'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:index/_alias/:name',
    describeRoute({
      operationId: 'indices.delete_alias.0',
      description: 'Deletes an alias.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/im-plugin/index-alias/#delete-aliases',
      },
      responses: { '200': IndicesDeleteAlias200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
        name: v.pipe(
          v.union([
            CommonNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of aliases to retrieve. Supports wildcards (`*`).  To retrieve all aliases, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/:index/_alias/:name',
    describeRoute({
      operationId: 'indices.exists_alias.1',
      description: 'Returns information about whether a particular alias exists.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': IndicesExistsAlias200Response, '404': IndicesExistsAlias404Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
        name: v.pipe(
          v.union([
            CommonNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of aliases to retrieve. Supports wildcards (`*`).  To retrieve all aliases, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        local: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index/_aliases',
    describeRoute({
      operationId: 'indices.put_alias.8',
      description: 'Creates or updates an alias.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/index-apis/update-alias/',
      },
      responses: { '200': IndicesPutAlias200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.object({
          alias: v.optional(v.string()),
          filter: v.optional(CommonQueryDslQueryContainerSchema),
          index: v.optional(v.string()),
          index_routing: v.optional(CommonRoutingSchema),
          is_write_index: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
              ),
            ),
          ),
          routing: v.optional(CommonRoutingSchema),
          search_routing: v.optional(CommonRoutingSchema),
          is_hidden: v.pipe(
            v.optional(v.boolean(), false),
            v.description('If `true`, the alias will be hidden`.'),
          ),
        }),
        v.description('The settings for the alias, such as `routing` or `filter`'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index/_aliases/:name',
    describeRoute({
      operationId: 'indices.put_alias.10',
      description: 'Creates or updates an alias.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/index-apis/update-alias/',
      },
      responses: { '200': IndicesPutAlias200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
        name: CommonNameSchema,
      }),
    ),
    validator(
      'query',
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.object({
          alias: v.optional(v.string()),
          filter: v.optional(CommonQueryDslQueryContainerSchema),
          index: v.optional(v.string()),
          index_routing: v.optional(CommonRoutingSchema),
          is_write_index: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
              ),
            ),
          ),
          routing: v.optional(CommonRoutingSchema),
          search_routing: v.optional(CommonRoutingSchema),
          is_hidden: v.pipe(
            v.optional(v.boolean(), false),
            v.description('If `true`, the alias will be hidden`.'),
          ),
        }),
        v.description('The settings for the alias, such as `routing` or `filter`'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_aliases/:name',
    describeRoute({
      operationId: 'indices.put_alias.9',
      description: 'Creates or updates an alias.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/index-apis/update-alias/',
      },
      responses: { '200': IndicesPutAlias200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
        name: CommonNameSchema,
      }),
    ),
    validator(
      'query',
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.object({
          alias: v.optional(v.string()),
          filter: v.optional(CommonQueryDslQueryContainerSchema),
          index: v.optional(v.string()),
          index_routing: v.optional(CommonRoutingSchema),
          is_write_index: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
              ),
            ),
          ),
          routing: v.optional(CommonRoutingSchema),
          search_routing: v.optional(CommonRoutingSchema),
          is_hidden: v.pipe(
            v.optional(v.boolean(), false),
            v.description('If `true`, the alias will be hidden`.'),
          ),
        }),
        v.description('The settings for the alias, such as `routing` or `filter`'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:index/_aliases/:name',
    describeRoute({
      operationId: 'indices.delete_alias.1',
      description: 'Deletes an alias.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/im-plugin/index-alias/#delete-aliases',
      },
      responses: { '200': IndicesDeleteAlias200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
        name: v.pipe(
          v.union([
            CommonNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of aliases to retrieve. Supports wildcards (`*`).  To retrieve all aliases, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_analyze',
    describeRoute({
      operationId: 'indices.analyze.2',
      description:
        'Performs the analysis process on a text and return the tokens breakdown of the text.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/analyze-apis/perform-text-analysis/',
      },
      responses: { '200': IndicesAnalyze200Response },
    }),
    validator('param', v.object({ index: CommonIndexNameSchema })),
    validator(
      'query',
      v.object({
        index: v.optional(
          v.pipe(v.string(), v.description('The name of the index to scope the operation.')),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            analyzer: v.pipe(
              v.string(),
              v.description(
                "The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that's been configured in the index.",
              ),
            ),
            attributes: v.pipe(
              v.array(v.string()),
              v.description(
                'Array of token attributes used to filter the output of the `explain` parameter.',
              ),
            ),
            char_filter: v.pipe(
              v.array(CommonAnalysisCharFilterSchema),
              v.description(
                'Array of character filters used to preprocess characters before the tokenizer.',
              ),
            ),
            explain: v.pipe(
              v.boolean(),
              v.description(
                'If `true`, the response includes token attributes and additional details.',
              ),
            ),
            field: CommonFieldSchema,
            filter: v.pipe(
              v.array(CommonAnalysisTokenFilterSchema),
              v.description('Array of token filters used to apply after the tokenizer.'),
            ),
            normalizer: v.pipe(
              v.string(),
              v.description('Normalizer to use to convert text into a single token.'),
            ),
            text: IndicesAnalyzeTextToAnalyzeSchema,
            tokenizer: CommonAnalysisTokenizerSchema,
          }),
        ),
        v.description(
          'Define analyzer/tokenizer parameters and the text on which the analysis should be performed',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_analyze',
    describeRoute({
      operationId: 'indices.analyze.3',
      description:
        'Performs the analysis process on a text and return the tokens breakdown of the text.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/analyze-apis/perform-text-analysis/',
      },
      responses: { '200': IndicesAnalyze200Response },
    }),
    validator('param', v.object({ index: CommonIndexNameSchema })),
    validator(
      'query',
      v.object({
        index: v.optional(
          v.pipe(v.string(), v.description('The name of the index to scope the operation.')),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            analyzer: v.pipe(
              v.string(),
              v.description(
                "The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that's been configured in the index.",
              ),
            ),
            attributes: v.pipe(
              v.array(v.string()),
              v.description(
                'Array of token attributes used to filter the output of the `explain` parameter.',
              ),
            ),
            char_filter: v.pipe(
              v.array(CommonAnalysisCharFilterSchema),
              v.description(
                'Array of character filters used to preprocess characters before the tokenizer.',
              ),
            ),
            explain: v.pipe(
              v.boolean(),
              v.description(
                'If `true`, the response includes token attributes and additional details.',
              ),
            ),
            field: CommonFieldSchema,
            filter: v.pipe(
              v.array(CommonAnalysisTokenFilterSchema),
              v.description('Array of token filters used to apply after the tokenizer.'),
            ),
            normalizer: v.pipe(
              v.string(),
              v.description('Normalizer to use to convert text into a single token.'),
            ),
            text: IndicesAnalyzeTextToAnalyzeSchema,
            tokenizer: CommonAnalysisTokenizerSchema,
          }),
        ),
        v.description(
          'Define analyzer/tokenizer parameters and the text on which the analysis should be performed',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index/_block/:block',
    describeRoute({
      operationId: 'indices.add_block.0',
      description: 'Adds a block to an index.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': IndicesAddBlock200Response },
    }),
    validator(
      'param',
      v.object({
        block: IndicesAddBlockIndicesBlockOptionsSchema,
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index/_bulk',
    describeRoute({
      operationId: 'bulk.3',
      description: 'Allows to perform multiple index/update/delete operations in a single request.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/document-apis/bulk/' },
      responses: { '200': Bulk200Response },
    }),
    validator('param', v.object({ index: CommonIndexNameSchema })),
    validator(
      'query',
      v.object({
        _source: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.pipe(
                v.union([
                  CommonFieldSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(CommonFieldSchema),
                  ),
                ]),
                v.description(
                  'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
                ),
              ),
            ]),
            v.description(
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
            ),
          ),
        ),
        _source_excludes: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        _source_includes: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        index: v.optional(CommonIndexNameSchema),
        pipeline: v.optional(v.string()),
        refresh: v.optional(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Whether to refresh the affected shards immediately.'),
            ),
            v.pipe(v.literal('false'), v.description('Do not refresh the affected shards.')),
            v.pipe(v.literal('true'), v.description('Refresh the affected shards immediately.')),
            v.pipe(
              v.literal('wait_for'),
              v.description('Wait for the changes to become visible before replying.'),
            ),
          ]),
        ),
        require_alias: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        routing: v.optional(CommonRoutingSchema),
        timeout: v.optional(CommonDurationSchema),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description("Default document type for items which don't provide one."),
          ),
        ),
        wait_for_active_shards: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.pipe(v.string(), v.regex(/^[+-]?\d+$/)),
                ]),
                v.description('The number of active shards to wait for.'),
              ),
              v.pipe(
                v.union([
                  v.pipe(v.literal('all'), v.description('Wait for all shards to be active.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.null(),
                    ),
                    v.description(
                      'null represents the default value (which defaults to one shard copy).',
                    ),
                  ),
                ]),
                v.description('Determines how many shards to wait for.'),
              ),
            ]),
            v.description(
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
            ),
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_bulk',
    describeRoute({
      operationId: 'bulk.2',
      description: 'Allows to perform multiple index/update/delete operations in a single request.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/document-apis/bulk/' },
      responses: { '200': Bulk200Response },
    }),
    validator('param', v.object({ index: CommonIndexNameSchema })),
    validator(
      'query',
      v.object({
        _source: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.pipe(
                v.union([
                  CommonFieldSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(CommonFieldSchema),
                  ),
                ]),
                v.description(
                  'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
                ),
              ),
            ]),
            v.description(
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
            ),
          ),
        ),
        _source_excludes: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        _source_includes: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        index: v.optional(CommonIndexNameSchema),
        pipeline: v.optional(v.string()),
        refresh: v.optional(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Whether to refresh the affected shards immediately.'),
            ),
            v.pipe(v.literal('false'), v.description('Do not refresh the affected shards.')),
            v.pipe(v.literal('true'), v.description('Refresh the affected shards immediately.')),
            v.pipe(
              v.literal('wait_for'),
              v.description('Wait for the changes to become visible before replying.'),
            ),
          ]),
        ),
        require_alias: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        routing: v.optional(CommonRoutingSchema),
        timeout: v.optional(CommonDurationSchema),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description("Default document type for items which don't provide one."),
          ),
        ),
        wait_for_active_shards: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.pipe(v.string(), v.regex(/^[+-]?\d+$/)),
                ]),
                v.description('The number of active shards to wait for.'),
              ),
              v.pipe(
                v.union([
                  v.pipe(v.literal('all'), v.description('Wait for all shards to be active.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.null(),
                    ),
                    v.description(
                      'null represents the default value (which defaults to one shard copy).',
                    ),
                  ),
                ]),
                v.description('Determines how many shards to wait for.'),
              ),
            ]),
            v.description(
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
            ),
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index/_bulk/stream',
    describeRoute({
      operationId: 'bulk_stream.3',
      description:
        'Allows to perform multiple index/update/delete operations using request response streaming.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/document-apis/bulk-streaming/',
      },
      responses: { '200': BulkStream200Response },
    }),
    validator('param', v.object({ index: CommonIndexNameSchema })),
    validator(
      'query',
      v.object({
        _source: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.pipe(
                v.union([
                  CommonFieldSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(CommonFieldSchema),
                  ),
                ]),
                v.description(
                  'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
                ),
              ),
            ]),
            v.description(
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
            ),
          ),
        ),
        _source_excludes: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        _source_includes: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        batch_interval: v.optional(CommonDurationSchema),
        batch_size: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The size of a batch operation.'),
          ),
        ),
        pipeline: v.optional(v.string()),
        refresh: v.optional(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Whether to refresh the affected shards immediately.'),
            ),
            v.pipe(v.literal('false'), v.description('Do not refresh the affected shards.')),
            v.pipe(v.literal('true'), v.description('Refresh the affected shards immediately.')),
            v.pipe(
              v.literal('wait_for'),
              v.description('Wait for the changes to become visible before replying.'),
            ),
          ]),
        ),
        require_alias: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        routing: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        timeout: v.optional(CommonDurationSchema),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description("Default document type for items which don't provide one."),
          ),
        ),
        wait_for_active_shards: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.pipe(v.string(), v.regex(/^[+-]?\d+$/)),
                ]),
                v.description('The number of active shards to wait for.'),
              ),
              v.pipe(
                v.union([
                  v.pipe(v.literal('all'), v.description('Wait for all shards to be active.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.null(),
                    ),
                    v.description(
                      'null represents the default value (which defaults to one shard copy).',
                    ),
                  ),
                ]),
                v.description('Determines how many shards to wait for.'),
              ),
            ]),
            v.description(
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
            ),
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_bulk/stream',
    describeRoute({
      operationId: 'bulk_stream.2',
      description:
        'Allows to perform multiple index/update/delete operations using request response streaming.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/document-apis/bulk-streaming/',
      },
      responses: { '200': BulkStream200Response },
    }),
    validator('param', v.object({ index: CommonIndexNameSchema })),
    validator(
      'query',
      v.object({
        _source: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.pipe(
                v.union([
                  CommonFieldSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(CommonFieldSchema),
                  ),
                ]),
                v.description(
                  'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
                ),
              ),
            ]),
            v.description(
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
            ),
          ),
        ),
        _source_excludes: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        _source_includes: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        batch_interval: v.optional(CommonDurationSchema),
        batch_size: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The size of a batch operation.'),
          ),
        ),
        pipeline: v.optional(v.string()),
        refresh: v.optional(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Whether to refresh the affected shards immediately.'),
            ),
            v.pipe(v.literal('false'), v.description('Do not refresh the affected shards.')),
            v.pipe(v.literal('true'), v.description('Refresh the affected shards immediately.')),
            v.pipe(
              v.literal('wait_for'),
              v.description('Wait for the changes to become visible before replying.'),
            ),
          ]),
        ),
        require_alias: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        routing: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        timeout: v.optional(CommonDurationSchema),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description("Default document type for items which don't provide one."),
          ),
        ),
        wait_for_active_shards: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.pipe(v.string(), v.regex(/^[+-]?\d+$/)),
                ]),
                v.description('The number of active shards to wait for.'),
              ),
              v.pipe(
                v.union([
                  v.pipe(v.literal('all'), v.description('Wait for all shards to be active.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.null(),
                    ),
                    v.description(
                      'null represents the default value (which defaults to one shard copy).',
                    ),
                  ),
                ]),
                v.description('Determines how many shards to wait for.'),
              ),
            ]),
            v.description(
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
            ),
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_cache/clear',
    describeRoute({
      operationId: 'indices.clear_cache.1',
      description: 'Clears all or specific caches for one or more indexes.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/index-apis/clear-index-cache/',
      },
      responses: { '200': IndicesClearCache200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        fielddata: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        file: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        index: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description(
              'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
            ),
          ),
        ),
        query: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        request: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index/_clone/:target',
    describeRoute({
      operationId: 'indices.clone.1',
      description: 'Clones an index.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/index-apis/clone/' },
      responses: { '200': IndicesClone200Response },
    }),
    validator('param', v.object({ index: CommonIndexNameSchema, target: CommonNameSchema })),
    validator(
      'query',
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        task_execution_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        wait_for_active_shards: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.pipe(v.string(), v.regex(/^[+-]?\d+$/)),
                ]),
                v.description('The number of active shards to wait for.'),
              ),
              v.pipe(
                v.union([
                  v.pipe(v.literal('all'), v.description('Wait for all shards to be active.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.null(),
                    ),
                    v.description(
                      'null represents the default value (which defaults to one shard copy).',
                    ),
                  ),
                ]),
                v.description('Determines how many shards to wait for.'),
              ),
            ]),
            v.description(
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
            ),
          ),
        ),
        wait_for_completion: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description(
            'Should this request wait until the operation has completed before returning.',
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            aliases: v.pipe(
              v.record(v.string(), IndicesCommonAliasSchema),
              v.description('Aliases for the resulting index.'),
            ),
            settings: v.pipe(v.any(), v.description('Configuration options for the target index.')),
          }),
        ),
        v.description('The configuration for the target index (`settings` and `aliases`)'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_clone/:target',
    describeRoute({
      operationId: 'indices.clone.0',
      description: 'Clones an index.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/index-apis/clone/' },
      responses: { '200': IndicesClone200Response },
    }),
    validator('param', v.object({ index: CommonIndexNameSchema, target: CommonNameSchema })),
    validator(
      'query',
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        task_execution_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        wait_for_active_shards: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.pipe(v.string(), v.regex(/^[+-]?\d+$/)),
                ]),
                v.description('The number of active shards to wait for.'),
              ),
              v.pipe(
                v.union([
                  v.pipe(v.literal('all'), v.description('Wait for all shards to be active.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.null(),
                    ),
                    v.description(
                      'null represents the default value (which defaults to one shard copy).',
                    ),
                  ),
                ]),
                v.description('Determines how many shards to wait for.'),
              ),
            ]),
            v.description(
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
            ),
          ),
        ),
        wait_for_completion: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description(
            'Should this request wait until the operation has completed before returning.',
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            aliases: v.pipe(
              v.record(v.string(), IndicesCommonAliasSchema),
              v.description('Aliases for the resulting index.'),
            ),
            settings: v.pipe(v.any(), v.description('Configuration options for the target index.')),
          }),
        ),
        v.description('The configuration for the target index (`settings` and `aliases`)'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_close',
    describeRoute({
      operationId: 'indices.close.0',
      description: 'Closes an index.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/index-apis/close-index/',
      },
      responses: { '200': IndicesClose200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        wait_for_active_shards: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.pipe(v.string(), v.regex(/^[+-]?\d+$/)),
                ]),
                v.description('The number of active shards to wait for.'),
              ),
              v.pipe(
                v.union([
                  v.pipe(v.literal('all'), v.description('Wait for all shards to be active.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.null(),
                    ),
                    v.description(
                      'null represents the default value (which defaults to one shard copy).',
                    ),
                  ),
                ]),
                v.description('Determines how many shards to wait for.'),
              ),
            ]),
            v.description(
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
            ),
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_count',
    describeRoute({
      operationId: 'count.2',
      description: 'Returns number of documents matching a query.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/count/' },
      responses: { '200': Count200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        analyze_wildcard: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        analyzer: v.optional(v.string()),
        default_operator: v.optional(CommonQueryDslOperatorSchema),
        df: v.optional(v.string()),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        ignore_throttled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        lenient: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        min_score: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        preference: v.optional(v.string(), 'random'),
        q: v.optional(v.string()),
        routing: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        terminate_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(v.object({ query: CommonQueryDslQueryContainerSchema })),
        v.description('Query to restrict the results specified with the Query DSL (optional)'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_count',
    describeRoute({
      operationId: 'count.3',
      description: 'Returns number of documents matching a query.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/count/' },
      responses: { '200': Count200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        analyze_wildcard: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        analyzer: v.optional(v.string()),
        default_operator: v.optional(CommonQueryDslOperatorSchema),
        df: v.optional(v.string()),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        ignore_throttled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        lenient: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        min_score: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        preference: v.optional(v.string(), 'random'),
        q: v.optional(v.string()),
        routing: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        terminate_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(v.object({ query: CommonQueryDslQueryContainerSchema })),
        v.description('Query to restrict the results specified with the Query DSL (optional)'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index/_create/:id',
    describeRoute({
      operationId: 'create.1',
      description:
        'Creates a new document in the index.\n\nReturns a 409 response when a document with a same ID already exists in the index.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/document-apis/index-document/',
      },
      responses: { '201': Create201Response },
    }),
    validator('param', v.object({ id: CommonIdSchema, index: CommonIndexNameSchema })),
    validator(
      'query',
      v.object({
        pipeline: v.optional(v.string()),
        refresh: v.optional(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Whether to refresh the affected shards immediately.'),
            ),
            v.pipe(v.literal('false'), v.description('Do not refresh the affected shards.')),
            v.pipe(v.literal('true'), v.description('Refresh the affected shards immediately.')),
            v.pipe(
              v.literal('wait_for'),
              v.description('Wait for the changes to become visible before replying.'),
            ),
          ]),
        ),
        routing: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        timeout: v.optional(CommonDurationSchema),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        version_type: v.optional(CommonVersionTypeSchema),
        wait_for_active_shards: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.pipe(v.string(), v.regex(/^[+-]?\d+$/)),
                ]),
                v.description('The number of active shards to wait for.'),
              ),
              v.pipe(
                v.union([
                  v.pipe(v.literal('all'), v.description('Wait for all shards to be active.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.null(),
                    ),
                    v.description(
                      'null represents the default value (which defaults to one shard copy).',
                    ),
                  ),
                ]),
                v.description('Determines how many shards to wait for.'),
              ),
            ]),
            v.description(
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
            ),
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator('json', v.pipe(v.object({}), v.description('The document'))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_create/:id',
    describeRoute({
      operationId: 'create.0',
      description:
        'Creates a new document in the index.\n\nReturns a 409 response when a document with a same ID already exists in the index.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/document-apis/index-document/',
      },
      responses: { '201': Create201Response },
    }),
    validator('param', v.object({ id: CommonIdSchema, index: CommonIndexNameSchema })),
    validator(
      'query',
      v.object({
        pipeline: v.optional(v.string()),
        refresh: v.optional(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Whether to refresh the affected shards immediately.'),
            ),
            v.pipe(v.literal('false'), v.description('Do not refresh the affected shards.')),
            v.pipe(v.literal('true'), v.description('Refresh the affected shards immediately.')),
            v.pipe(
              v.literal('wait_for'),
              v.description('Wait for the changes to become visible before replying.'),
            ),
          ]),
        ),
        routing: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        timeout: v.optional(CommonDurationSchema),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        version_type: v.optional(CommonVersionTypeSchema),
        wait_for_active_shards: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.pipe(v.string(), v.regex(/^[+-]?\d+$/)),
                ]),
                v.description('The number of active shards to wait for.'),
              ),
              v.pipe(
                v.union([
                  v.pipe(v.literal('all'), v.description('Wait for all shards to be active.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.null(),
                    ),
                    v.description(
                      'null represents the default value (which defaults to one shard copy).',
                    ),
                  ),
                ]),
                v.description('Determines how many shards to wait for.'),
              ),
            ]),
            v.description(
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
            ),
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator('json', v.pipe(v.object({}), v.description('The document'))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_delete_by_query',
    describeRoute({
      operationId: 'delete_by_query.0',
      description: 'Deletes documents matching the provided query.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/document-apis/delete-by-query/',
      },
      responses: { '200': DeleteByQuery200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        _source: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.pipe(
                v.union([
                  CommonFieldSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(CommonFieldSchema),
                  ),
                ]),
                v.description(
                  'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
                ),
              ),
            ]),
            v.description(
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
            ),
          ),
        ),
        _source_excludes: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description('List of fields to exclude from the returned `_source` field.'),
          ),
        ),
        _source_includes: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description('List of fields to extract and return from the `_source` field.'),
          ),
        ),
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        analyze_wildcard: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        analyzer: v.optional(v.string()),
        conflicts: v.optional(CommonConflictsSchema),
        default_operator: v.optional(CommonQueryDslOperatorSchema),
        df: v.optional(v.string()),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        from: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        lenient: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        max_docs: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        preference: v.optional(v.string(), 'random'),
        q: v.optional(v.string()),
        refresh: v.optional(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Whether to refresh the affected shards immediately.'),
            ),
            v.pipe(v.literal('false'), v.description('Do not refresh the affected shards.')),
            v.pipe(v.literal('true'), v.description('Refresh the affected shards immediately.')),
            v.pipe(
              v.literal('wait_for'),
              v.description('Wait for the changes to become visible before replying.'),
            ),
          ]),
        ),
        request_cache: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        requests_per_second: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        routing: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        scroll: v.optional(CommonDurationSchema),
        scroll_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        search_timeout: v.optional(CommonDurationSchema),
        search_type: v.optional(CommonSearchTypeSchema),
        size: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Deprecated, use `max_docs` instead.'),
          ),
        ),
        slices: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
                v.description('The number of slices to use.'),
              ),
              v.pipe(
                CommonSlicesCalculationSchema,
                v.description('The method to calculate the number of slices.'),
              ),
            ]),
            v.description('The slice configuration used to parallelize a process.'),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        stats: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        terminate_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        timeout: v.optional(CommonDurationSchema),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        wait_for_active_shards: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.pipe(v.string(), v.regex(/^[+-]?\d+$/)),
                ]),
                v.description('The number of active shards to wait for.'),
              ),
              v.pipe(
                v.union([
                  v.pipe(v.literal('all'), v.description('Wait for all shards to be active.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.null(),
                    ),
                    v.description(
                      'null represents the default value (which defaults to one shard copy).',
                    ),
                  ),
                ]),
                v.description('Determines how many shards to wait for.'),
              ),
            ]),
            v.description(
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
            ),
          ),
        ),
        wait_for_completion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            max_docs: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('The maximum number of documents to delete.'),
            ),
            query: CommonQueryDslQueryContainerSchema,
            slice: CommonSlicedScrollSchema,
          }),
        ),
        v.description('The search definition using the Query DSL'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_doc',
    describeRoute({
      operationId: 'index.0',
      description: 'Creates or updates a document in an index.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/document-apis/index-document/',
      },
      responses: { '200': Index200Response, '201': Index201Response },
    }),
    validator('param', v.object({ index: CommonIndexNameSchema })),
    validator(
      'query',
      v.object({
        if_primary_term: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        if_seq_no: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The sequence number of the document.'),
          ),
        ),
        op_type: v.optional(CommonOpTypeSchema),
        pipeline: v.optional(v.string()),
        refresh: v.optional(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Whether to refresh the affected shards immediately.'),
            ),
            v.pipe(v.literal('false'), v.description('Do not refresh the affected shards.')),
            v.pipe(v.literal('true'), v.description('Refresh the affected shards immediately.')),
            v.pipe(
              v.literal('wait_for'),
              v.description('Wait for the changes to become visible before replying.'),
            ),
          ]),
        ),
        require_alias: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        routing: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        timeout: v.optional(CommonDurationSchema),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        version_type: v.optional(CommonVersionTypeSchema),
        wait_for_active_shards: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.pipe(v.string(), v.regex(/^[+-]?\d+$/)),
                ]),
                v.description('The number of active shards to wait for.'),
              ),
              v.pipe(
                v.union([
                  v.pipe(v.literal('all'), v.description('Wait for all shards to be active.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.null(),
                    ),
                    v.description(
                      'null represents the default value (which defaults to one shard copy).',
                    ),
                  ),
                ]),
                v.description('Determines how many shards to wait for.'),
              ),
            ]),
            v.description(
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
            ),
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator('json', v.pipe(v.object({}), v.description('The document'))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_doc/:id',
    describeRoute({
      operationId: 'get.0',
      description: 'Returns a document.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/document-apis/get-documents/',
      },
      responses: { '200': Get200Response, '404': Get404Response },
    }),
    validator('param', v.object({ id: CommonIdSchema, index: CommonIndexNameSchema })),
    validator(
      'query',
      v.object({
        _source: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.pipe(
                v.union([
                  CommonFieldSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(CommonFieldSchema),
                  ),
                ]),
                v.description(
                  'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
                ),
              ),
            ]),
            v.description(
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
            ),
          ),
        ),
        _source_excludes: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        _source_includes: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        preference: v.optional(v.string(), 'random'),
        realtime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        refresh: v.optional(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Whether to refresh the affected shards immediately.'),
            ),
            v.pipe(v.literal('false'), v.description('Do not refresh the affected shards.')),
            v.pipe(v.literal('true'), v.description('Refresh the affected shards immediately.')),
            v.pipe(
              v.literal('wait_for'),
              v.description('Wait for the changes to become visible before replying.'),
            ),
          ]),
        ),
        routing: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        stored_fields: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        version_type: v.optional(CommonVersionTypeSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index/_doc/:id',
    describeRoute({
      operationId: 'index.2',
      description: 'Creates or updates a document in an index.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/document-apis/index-document/',
      },
      responses: { '200': Index200Response, '201': Index201Response },
    }),
    validator('param', v.object({ id: CommonIdSchema, index: CommonIndexNameSchema })),
    validator(
      'query',
      v.object({
        if_primary_term: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        if_seq_no: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The sequence number of the document.'),
          ),
        ),
        op_type: v.optional(CommonOpTypeSchema),
        pipeline: v.optional(v.string()),
        refresh: v.optional(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Whether to refresh the affected shards immediately.'),
            ),
            v.pipe(v.literal('false'), v.description('Do not refresh the affected shards.')),
            v.pipe(v.literal('true'), v.description('Refresh the affected shards immediately.')),
            v.pipe(
              v.literal('wait_for'),
              v.description('Wait for the changes to become visible before replying.'),
            ),
          ]),
        ),
        require_alias: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        routing: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        timeout: v.optional(CommonDurationSchema),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        version_type: v.optional(CommonVersionTypeSchema),
        wait_for_active_shards: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.pipe(v.string(), v.regex(/^[+-]?\d+$/)),
                ]),
                v.description('The number of active shards to wait for.'),
              ),
              v.pipe(
                v.union([
                  v.pipe(v.literal('all'), v.description('Wait for all shards to be active.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.null(),
                    ),
                    v.description(
                      'null represents the default value (which defaults to one shard copy).',
                    ),
                  ),
                ]),
                v.description('Determines how many shards to wait for.'),
              ),
            ]),
            v.description(
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
            ),
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator('json', v.pipe(v.object({}), v.description('The document'))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_doc/:id',
    describeRoute({
      operationId: 'index.1',
      description: 'Creates or updates a document in an index.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/document-apis/index-document/',
      },
      responses: { '200': Index200Response, '201': Index201Response },
    }),
    validator('param', v.object({ id: CommonIdSchema, index: CommonIndexNameSchema })),
    validator(
      'query',
      v.object({
        if_primary_term: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        if_seq_no: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The sequence number of the document.'),
          ),
        ),
        op_type: v.optional(CommonOpTypeSchema),
        pipeline: v.optional(v.string()),
        refresh: v.optional(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Whether to refresh the affected shards immediately.'),
            ),
            v.pipe(v.literal('false'), v.description('Do not refresh the affected shards.')),
            v.pipe(v.literal('true'), v.description('Refresh the affected shards immediately.')),
            v.pipe(
              v.literal('wait_for'),
              v.description('Wait for the changes to become visible before replying.'),
            ),
          ]),
        ),
        require_alias: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        routing: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        timeout: v.optional(CommonDurationSchema),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        version_type: v.optional(CommonVersionTypeSchema),
        wait_for_active_shards: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.pipe(v.string(), v.regex(/^[+-]?\d+$/)),
                ]),
                v.description('The number of active shards to wait for.'),
              ),
              v.pipe(
                v.union([
                  v.pipe(v.literal('all'), v.description('Wait for all shards to be active.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.null(),
                    ),
                    v.description(
                      'null represents the default value (which defaults to one shard copy).',
                    ),
                  ),
                ]),
                v.description('Determines how many shards to wait for.'),
              ),
            ]),
            v.description(
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
            ),
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator('json', v.pipe(v.object({}), v.description('The document'))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:index/_doc/:id',
    describeRoute({
      operationId: 'delete.0',
      description: 'Removes a document from the index.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/document-apis/delete-document/',
      },
      responses: { '200': Delete200Response, '404': Delete404Response },
    }),
    validator('param', v.object({ id: CommonIdSchema, index: CommonIndexNameSchema })),
    validator(
      'query',
      v.object({
        if_primary_term: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        if_seq_no: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The sequence number of the document.'),
          ),
        ),
        refresh: v.optional(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Whether to refresh the affected shards immediately.'),
            ),
            v.pipe(v.literal('false'), v.description('Do not refresh the affected shards.')),
            v.pipe(v.literal('true'), v.description('Refresh the affected shards immediately.')),
            v.pipe(
              v.literal('wait_for'),
              v.description('Wait for the changes to become visible before replying.'),
            ),
          ]),
        ),
        routing: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        timeout: v.optional(CommonDurationSchema),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        version_type: v.optional(CommonVersionTypeSchema),
        wait_for_active_shards: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.pipe(v.string(), v.regex(/^[+-]?\d+$/)),
                ]),
                v.description('The number of active shards to wait for.'),
              ),
              v.pipe(
                v.union([
                  v.pipe(v.literal('all'), v.description('Wait for all shards to be active.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.null(),
                    ),
                    v.description(
                      'null represents the default value (which defaults to one shard copy).',
                    ),
                  ),
                ]),
                v.description('Determines how many shards to wait for.'),
              ),
            ]),
            v.description(
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
            ),
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/:index/_doc/:id',
    describeRoute({
      operationId: 'exists.0',
      description: 'Returns information about whether a document exists in an index.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/document-apis/get-documents/',
      },
      responses: { '200': Exists200Response, '404': Exists404Response },
    }),
    validator('param', v.object({ id: CommonIdSchema, index: CommonIndexNameSchema })),
    validator(
      'query',
      v.object({
        _source: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.pipe(
                v.union([
                  CommonFieldSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(CommonFieldSchema),
                  ),
                ]),
                v.description(
                  'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
                ),
              ),
            ]),
            v.description(
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
            ),
          ),
        ),
        _source_excludes: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        _source_includes: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        preference: v.optional(v.string(), 'random'),
        realtime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        refresh: v.optional(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Whether to refresh the affected shards immediately.'),
            ),
            v.pipe(v.literal('false'), v.description('Do not refresh the affected shards.')),
            v.pipe(v.literal('true'), v.description('Refresh the affected shards immediately.')),
            v.pipe(
              v.literal('wait_for'),
              v.description('Wait for the changes to become visible before replying.'),
            ),
          ]),
        ),
        routing: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        stored_fields: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        version_type: v.optional(CommonVersionTypeSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_explain/:id',
    describeRoute({
      operationId: 'explain.0',
      description:
        "Returns information about why a specific document matches (or doesn't match) a query.",
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/explain/' },
      responses: { '200': Explain200Response },
    }),
    validator('param', v.object({ id: CommonIdSchema, index: CommonIndexNameSchema })),
    validator(
      'query',
      v.object({
        _source: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.pipe(
                v.union([
                  CommonFieldSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(CommonFieldSchema),
                  ),
                ]),
                v.description(
                  'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
                ),
              ),
            ]),
            v.description(
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
            ),
          ),
        ),
        _source_excludes: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        _source_includes: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        analyze_wildcard: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        analyzer: v.optional(v.string()),
        default_operator: v.optional(CommonQueryDslOperatorSchema),
        df: v.optional(v.string(), '_all'),
        lenient: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        preference: v.optional(v.string(), 'random'),
        q: v.optional(v.string()),
        routing: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        stored_fields: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(v.object({ query: CommonQueryDslQueryContainerSchema })),
        v.description('The query definition using the Query DSL'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_explain/:id',
    describeRoute({
      operationId: 'explain.1',
      description:
        "Returns information about why a specific document matches (or doesn't match) a query.",
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/explain/' },
      responses: { '200': Explain200Response },
    }),
    validator('param', v.object({ id: CommonIdSchema, index: CommonIndexNameSchema })),
    validator(
      'query',
      v.object({
        _source: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.pipe(
                v.union([
                  CommonFieldSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(CommonFieldSchema),
                  ),
                ]),
                v.description(
                  'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
                ),
              ),
            ]),
            v.description(
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
            ),
          ),
        ),
        _source_excludes: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        _source_includes: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        analyze_wildcard: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        analyzer: v.optional(v.string()),
        default_operator: v.optional(CommonQueryDslOperatorSchema),
        df: v.optional(v.string(), '_all'),
        lenient: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        preference: v.optional(v.string(), 'random'),
        q: v.optional(v.string()),
        routing: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        stored_fields: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(v.object({ query: CommonQueryDslQueryContainerSchema })),
        v.description('The query definition using the Query DSL'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_field_caps',
    describeRoute({
      operationId: 'field_caps.2',
      description:
        'Returns the information about the capabilities of fields among multiple indexes.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/field-types/supported-field-types/alias/#using-aliases-in-field-capabilities-api-operations',
      },
      responses: { '200': FieldCaps200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_unmapped: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            fields: CommonFieldsSchema,
            index_filter: CommonQueryDslQueryContainerSchema,
          }),
        ),
        v.description('An index filter specified with the Query DSL'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_field_caps',
    describeRoute({
      operationId: 'field_caps.3',
      description:
        'Returns the information about the capabilities of fields among multiple indexes.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/field-types/supported-field-types/alias/#using-aliases-in-field-capabilities-api-operations',
      },
      responses: { '200': FieldCaps200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_unmapped: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            fields: CommonFieldsSchema,
            index_filter: CommonQueryDslQueryContainerSchema,
          }),
        ),
        v.description('An index filter specified with the Query DSL'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_flush',
    describeRoute({
      operationId: 'indices.flush.2',
      description: 'Performs the flush operation on one or more indexes.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': IndicesFlush200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        wait_if_ongoing: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_flush',
    describeRoute({
      operationId: 'indices.flush.3',
      description: 'Performs the flush operation on one or more indexes.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': IndicesFlush200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        wait_if_ongoing: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_forcemerge',
    describeRoute({
      operationId: 'indices.forcemerge.1',
      description: 'Performs the force merge operation on one or more indexes.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': IndicesForcemerge200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        flush: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        max_num_segments: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        only_expunge_deletes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        primary_only: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'Specify whether the operation should only perform on primary shards. Defaults to false.',
          ),
        ),
        wait_for_completion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_mapping',
    describeRoute({
      operationId: 'indices.get_mapping.1',
      description: 'Returns mappings for one or more indexes.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/field-types/index/#get-a-mapping' },
      responses: { '200': IndicesGetMapping200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        index: v.optional(
          v.pipe(
            v.union([
              CommonIndexNameSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonIndexNameSchema),
              ),
            ]),
            v.description(
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
            ),
          ),
        ),
        local: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        master_timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index/_mapping',
    describeRoute({
      operationId: 'indices.put_mapping.1',
      description: 'Updates the index mappings.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/index-apis/put-mapping/',
      },
      responses: { '200': IndicesPutMapping200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        write_index_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            date_detection: v.pipe(
              v.boolean(),
              v.description('Controls whether dynamic date detection is enabled.'),
            ),
            dynamic: CommonMappingDynamicMappingSchema,
            dynamic_date_formats: v.pipe(
              v.array(v.string()),
              v.description(
                'If date detection is enabled then new string fields are checked\nagainst `dynamic_date_formats` and if the value matches then\na new date field is added instead of string.',
              ),
            ),
            dynamic_templates: v.pipe(
              v.union([
                v.record(v.string(), CommonMappingDynamicTemplateSchema),
                v.array(v.record(v.string(), CommonMappingDynamicTemplateSchema)),
              ]),
              v.description('Specify dynamic templates for the mapping.'),
            ),
            _field_names: CommonMappingFieldNamesFieldSchema,
            _meta: CommonMetadataSchema,
            numeric_detection: v.pipe(
              v.boolean(),
              v.description('Automatically map strings into numeric data types for all fields.'),
            ),
            properties: v.pipe(
              v.record(v.string(), CommonMappingPropertySchema),
              v.description(
                'Mapping for a field. For new fields, this mapping can include:\n\n- Field name\n- Field data type\n- Mapping parameters',
              ),
            ),
            _routing: CommonMappingRoutingFieldSchema,
            _source: CommonMappingSourceFieldSchema,
          }),
        ),
        v.description('The mapping definition'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_mapping',
    describeRoute({
      operationId: 'indices.put_mapping.0',
      description: 'Updates the index mappings.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/index-apis/put-mapping/',
      },
      responses: { '200': IndicesPutMapping200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        write_index_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            date_detection: v.pipe(
              v.boolean(),
              v.description('Controls whether dynamic date detection is enabled.'),
            ),
            dynamic: CommonMappingDynamicMappingSchema,
            dynamic_date_formats: v.pipe(
              v.array(v.string()),
              v.description(
                'If date detection is enabled then new string fields are checked\nagainst `dynamic_date_formats` and if the value matches then\na new date field is added instead of string.',
              ),
            ),
            dynamic_templates: v.pipe(
              v.union([
                v.record(v.string(), CommonMappingDynamicTemplateSchema),
                v.array(v.record(v.string(), CommonMappingDynamicTemplateSchema)),
              ]),
              v.description('Specify dynamic templates for the mapping.'),
            ),
            _field_names: CommonMappingFieldNamesFieldSchema,
            _meta: CommonMetadataSchema,
            numeric_detection: v.pipe(
              v.boolean(),
              v.description('Automatically map strings into numeric data types for all fields.'),
            ),
            properties: v.pipe(
              v.record(v.string(), CommonMappingPropertySchema),
              v.description(
                'Mapping for a field. For new fields, this mapping can include:\n\n- Field name\n- Field data type\n- Mapping parameters',
              ),
            ),
            _routing: CommonMappingRoutingFieldSchema,
            _source: CommonMappingSourceFieldSchema,
          }),
        ),
        v.description('The mapping definition'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_mapping/field/:fields',
    describeRoute({
      operationId: 'indices.get_field_mapping.1',
      description: 'Returns mapping for one or more fields.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/field-types/index/' },
      responses: { '200': IndicesGetFieldMapping200Response },
    }),
    validator(
      'param',
      v.object({
        fields: v.pipe(
          v.union([
            CommonFieldSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonFieldSchema),
            ),
          ]),
          v.description(
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          ),
        ),
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_defaults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        local: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_mget',
    describeRoute({
      operationId: 'mget.2',
      description: 'Allows to get multiple documents in one request.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/document-apis/multi-get/',
      },
      responses: { '200': Mget200Response },
    }),
    validator('param', v.object({ index: CommonIndexNameSchema })),
    validator(
      'query',
      v.object({
        _source: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.pipe(
                v.union([
                  CommonFieldSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(CommonFieldSchema),
                  ),
                ]),
                v.description(
                  'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
                ),
              ),
            ]),
            v.description(
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
            ),
          ),
        ),
        _source_excludes: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        _source_includes: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        preference: v.optional(v.string(), 'random'),
        realtime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        refresh: v.optional(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Whether to refresh the affected shards immediately.'),
            ),
            v.pipe(v.literal('false'), v.description('Do not refresh the affected shards.')),
            v.pipe(v.literal('true'), v.description('Refresh the affected shards immediately.')),
            v.pipe(
              v.literal('wait_for'),
              v.description('Wait for the changes to become visible before replying.'),
            ),
          ]),
        ),
        routing: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        stored_fields: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            docs: v.pipe(
              v.array(CoreMgetOperationSchema),
              v.description(
                'The documents you want to retrieve. Required if no index is specified in the request URI.',
              ),
            ),
            ids: CommonIdsSchema,
          }),
        ),
        v.description(
          'Document identifiers; can be either `docs` (containing full document information) or `ids` (when index is provided in the URL.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_mget',
    describeRoute({
      operationId: 'mget.3',
      description: 'Allows to get multiple documents in one request.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/document-apis/multi-get/',
      },
      responses: { '200': Mget200Response },
    }),
    validator('param', v.object({ index: CommonIndexNameSchema })),
    validator(
      'query',
      v.object({
        _source: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.pipe(
                v.union([
                  CommonFieldSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(CommonFieldSchema),
                  ),
                ]),
                v.description(
                  'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
                ),
              ),
            ]),
            v.description(
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
            ),
          ),
        ),
        _source_excludes: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        _source_includes: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        preference: v.optional(v.string(), 'random'),
        realtime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        refresh: v.optional(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Whether to refresh the affected shards immediately.'),
            ),
            v.pipe(v.literal('false'), v.description('Do not refresh the affected shards.')),
            v.pipe(v.literal('true'), v.description('Refresh the affected shards immediately.')),
            v.pipe(
              v.literal('wait_for'),
              v.description('Wait for the changes to become visible before replying.'),
            ),
          ]),
        ),
        routing: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        stored_fields: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            docs: v.pipe(
              v.array(CoreMgetOperationSchema),
              v.description(
                'The documents you want to retrieve. Required if no index is specified in the request URI.',
              ),
            ),
            ids: CommonIdsSchema,
          }),
        ),
        v.description(
          'Document identifiers; can be either `docs` (containing full document information) or `ids` (when index is provided in the URL.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_msearch',
    describeRoute({
      operationId: 'msearch.2',
      description: 'Allows to execute several search operations in one request.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/multi-search/' },
      responses: { '200': Msearch200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        allow_partial_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        ccs_minimize_roundtrips: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        max_concurrent_searches: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        max_concurrent_shard_requests: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
        pre_filter_shard_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        rest_total_hits_as_int: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        search_type: v.optional(CommonSearchTypeSchema),
        typed_keys: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_msearch',
    describeRoute({
      operationId: 'msearch.3',
      description: 'Allows to execute several search operations in one request.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/multi-search/' },
      responses: { '200': Msearch200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        allow_partial_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        ccs_minimize_roundtrips: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        max_concurrent_searches: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        max_concurrent_shard_requests: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
        pre_filter_shard_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        rest_total_hits_as_int: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        search_type: v.optional(CommonSearchTypeSchema),
        typed_keys: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_msearch/template',
    describeRoute({
      operationId: 'msearch_template.2',
      description: 'Allows to execute several search template operations in one request.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/search-plugins/search-template/' },
      responses: { '200': MsearchTemplate200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        ccs_minimize_roundtrips: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        max_concurrent_searches: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        rest_total_hits_as_int: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        search_type: v.optional(CommonSearchTypeSchema),
        typed_keys: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_msearch/template',
    describeRoute({
      operationId: 'msearch_template.3',
      description: 'Allows to execute several search template operations in one request.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/search-plugins/search-template/' },
      responses: { '200': MsearchTemplate200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        ccs_minimize_roundtrips: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        max_concurrent_searches: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        rest_total_hits_as_int: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        search_type: v.optional(CommonSearchTypeSchema),
        typed_keys: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_mtermvectors',
    describeRoute({
      operationId: 'mtermvectors.2',
      description: 'Returns multiple termvectors in one request.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': Mtermvectors200Response },
    }),
    validator('param', v.object({ index: CommonIndexNameSchema })),
    validator(
      'query',
      v.object({
        field_statistics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        fields: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CommonIdSchema),
          ),
        ),
        offsets: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        payloads: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        positions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        preference: v.optional(v.string()),
        realtime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        routing: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        term_statistics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        version_type: v.optional(CommonVersionTypeSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            docs: v.pipe(
              v.array(CoreMtermvectorsOperationSchema),
              v.description('Array of existing or artificial documents.'),
            ),
            ids: v.pipe(
              v.array(CommonIdSchema),
              v.description(
                "Simplified syntax to specify documents by their ID if they're in the same index.",
              ),
            ),
          }),
        ),
        v.description(
          'Define ids, documents, parameters or a list of parameters per document here. You must at least provide a list of document ids. See documentation.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_mtermvectors',
    describeRoute({
      operationId: 'mtermvectors.3',
      description: 'Returns multiple termvectors in one request.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': Mtermvectors200Response },
    }),
    validator('param', v.object({ index: CommonIndexNameSchema })),
    validator(
      'query',
      v.object({
        field_statistics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        fields: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CommonIdSchema),
          ),
        ),
        offsets: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        payloads: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        positions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        preference: v.optional(v.string()),
        realtime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        routing: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        term_statistics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        version_type: v.optional(CommonVersionTypeSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            docs: v.pipe(
              v.array(CoreMtermvectorsOperationSchema),
              v.description('Array of existing or artificial documents.'),
            ),
            ids: v.pipe(
              v.array(CommonIdSchema),
              v.description(
                "Simplified syntax to specify documents by their ID if they're in the same index.",
              ),
            ),
          }),
        ),
        v.description(
          'Define ids, documents, parameters or a list of parameters per document here. You must at least provide a list of document ids. See documentation.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_open',
    describeRoute({
      operationId: 'indices.open.0',
      description: 'Opens an index.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/index-apis/open-index/',
      },
      responses: { '200': IndicesOpen200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        master_timeout: v.optional(CommonDurationSchema),
        task_execution_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        wait_for_active_shards: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.pipe(v.string(), v.regex(/^[+-]?\d+$/)),
                ]),
                v.description('The number of active shards to wait for.'),
              ),
              v.pipe(
                v.union([
                  v.pipe(v.literal('all'), v.description('Wait for all shards to be active.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.null(),
                    ),
                    v.description(
                      'null represents the default value (which defaults to one shard copy).',
                    ),
                  ),
                ]),
                v.description('Determines how many shards to wait for.'),
              ),
            ]),
            v.description(
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
            ),
          ),
        ),
        wait_for_completion: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description(
            'Should this request wait until the operation has completed before returning.',
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_rank_eval',
    describeRoute({
      operationId: 'rank_eval.2',
      description:
        'Allows to evaluate the quality of ranked search results over a set of typical search queries.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/rank-eval/' },
      responses: { '200': RankEval200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        search_type: v.optional(CommonSearchTypeSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.object({
          requests: v.pipe(
            v.array(CoreRankEvalRankEvalRequestItemSchema),
            v.description(
              'A set of typical search requests, together with their provided ratings.',
            ),
          ),
          metric: v.optional(CoreRankEvalRankEvalMetricSchema),
        }),
        v.description(
          'The ranking evaluation search definition, including search requests, document ratings and ranking metric definition.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_rank_eval',
    describeRoute({
      operationId: 'rank_eval.3',
      description:
        'Allows to evaluate the quality of ranked search results over a set of typical search queries.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/rank-eval/' },
      responses: { '200': RankEval200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        search_type: v.optional(CommonSearchTypeSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.object({
          requests: v.pipe(
            v.array(CoreRankEvalRankEvalRequestItemSchema),
            v.description(
              'A set of typical search requests, together with their provided ratings.',
            ),
          ),
          metric: v.optional(CoreRankEvalRankEvalMetricSchema),
        }),
        v.description(
          'The ranking evaluation search definition, including search requests, document ratings and ranking metric definition.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_recovery',
    describeRoute({
      operationId: 'indices.recovery.1',
      description: 'Returns information about ongoing index shard recoveries.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': IndicesRecovery200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        active_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        detailed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_refresh',
    describeRoute({
      operationId: 'indices.refresh.2',
      description: 'Performs the refresh operation in one or more indexes.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/tuning-your-cluster/availability-and-recovery/remote-store/index/#refresh-level-and-request-level-durability',
      },
      responses: { '200': IndicesRefresh200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_refresh',
    describeRoute({
      operationId: 'indices.refresh.3',
      description: 'Performs the refresh operation in one or more indexes.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/tuning-your-cluster/availability-and-recovery/remote-store/index/#refresh-level-and-request-level-durability',
      },
      responses: { '200': IndicesRefresh200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_search',
    describeRoute({
      operationId: 'search.2',
      description: 'Returns results matching a query.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/search/' },
      responses: { '200': Search200Response, '400': Search400Response, '404': Search404Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        _source: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.pipe(
                v.union([
                  CommonFieldSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(CommonFieldSchema),
                  ),
                ]),
                v.description(
                  'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
                ),
              ),
            ]),
            v.description(
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
            ),
          ),
        ),
        _source_excludes: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        _source_includes: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        allow_partial_search_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        analyze_wildcard: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        analyzer: v.optional(v.string()),
        batched_reduce_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '512',
          ),
          v.metadata({ default: 512 }),
        ),
        cancel_after_time_interval: v.optional(CommonDurationSchema),
        ccs_minimize_roundtrips: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        default_operator: v.optional(CommonQueryDslOperatorSchema),
        df: v.optional(v.string()),
        docvalue_fields: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        explain: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        from: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        ignore_throttled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_named_queries_score: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'Indicates whether `hit.matched_queries` should be rendered as a map that includes the name of the matched query associated with its score (true) or as an array containing the name of the matched queries (false)',
          ),
        ),
        index: v.optional(
          v.pipe(
            v.union([
              CommonIndexNameSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonIndexNameSchema),
              ),
            ]),
            v.description(
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
            ),
          ),
        ),
        lenient: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        max_concurrent_shard_requests: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
        phase_took: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pre_filter_shard_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        preference: v.optional(v.string(), 'random'),
        q: v.optional(v.string()),
        request_cache: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        rest_total_hits_as_int: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        routing: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        scroll: v.optional(CommonDurationSchema),
        search_pipeline: v.optional(
          v.pipe(
            v.string(),
            v.description('Customizable sequence of processing stages applied to search queries.'),
          ),
        ),
        search_type: v.optional(CommonSearchTypeSchema),
        seq_no_primary_term: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        sort: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        stats: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        stored_fields: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        suggest_field: v.optional(CommonFieldSchema),
        suggest_mode: v.optional(CommonSuggestModeSchema),
        suggest_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        suggest_text: v.optional(v.string()),
        terminate_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        timeout: v.optional(CommonDurationSchema),
        track_scores: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        track_total_hits: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ]),
            v.description(
              'The number of hits matching the query. When `true`, the exact\nnumber of hits is returned at the cost of some performance. When `false`, the\nresponse does not include the total number of hits matching the query.\nDefault is `10,000` hits.',
            ),
          ),
        ),
        typed_keys: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        verbose_pipeline: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            aggregations: v.pipe(
              v.record(v.string(), CommonAggregationsAggregationContainerSchema),
              v.description('Defines the aggregations that are run as part of the search request.'),
            ),
            aggs: v.pipe(
              v.record(v.string(), CommonAggregationsAggregationContainerSchema),
              v.description('Defines the aggregations that are run as part of the search request.'),
            ),
            collapse: CoreSearchFieldCollapseSchema,
            explain: v.pipe(
              v.boolean(),
              v.description(
                'If `true`, returns detailed information about score computation as part of a hit.',
              ),
            ),
            ext: v.pipe(
              v.any(),
              v.description('Configuration of search extensions defined by OpenSearch plugins.'),
            ),
            from: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description(
                'Starting document offset.\nNeeds to be non-negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
              ),
            ),
            highlight: CoreSearchHighlightSchema,
            track_total_hits: CoreSearchTrackHitsSchema,
            indices_boost: v.pipe(
              v.array(
                v.record(
                  v.string(),
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                ),
              ),
              v.description('Boosts the `_score` of documents from specified indexes.'),
            ),
            docvalue_fields: v.pipe(
              v.array(CommonQueryDslFieldAndFormatSchema),
              v.description(
                'Array of wildcard (`*`) patterns.\nThe request returns doc values for field names matching these patterns in the `hits.fields` property of the response.',
              ),
            ),
            min_score: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description(
                'Minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in the search results.',
              ),
            ),
            post_filter: CommonQueryDslQueryContainerSchema,
            profile: v.pipe(
              v.boolean(),
              v.description(
                'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
              ),
            ),
            search_pipeline: v.pipe(
              v.string(),
              v.description(
                'Customizable sequence of processing stages applied to search queries.',
              ),
            ),
            verbose_pipeline: v.pipe(
              v.boolean(),
              v.description('Enables or disables verbose mode for the search pipeline.'),
            ),
            query: CommonQueryDslQueryContainerSchema,
            rescore: v.pipe(
              v.union([CoreSearchRescoreSchema, v.array(CoreSearchRescoreSchema)]),
              v.description(
                'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
              ),
            ),
            script_fields: v.pipe(
              v.record(v.string(), CommonScriptFieldSchema),
              v.description(
                'Retrieve a script evaluation (based on different fields) for each hit.',
              ),
            ),
            search_after: CommonSortResultsSchema,
            size: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description(
                'The number of hits to return.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
              ),
            ),
            slice: CommonSlicedScrollSchema,
            sort: CommonSortSchema,
            _source: CoreSearchSourceConfigSchema,
            fields: v.pipe(
              v.array(CommonQueryDslFieldAndFormatSchema),
              v.description(
                'Array of wildcard (`*`) patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
              ),
            ),
            suggest: CoreSearchSuggesterSchema,
            terminate_after: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description(
                'Maximum number of documents to collect for each shard.\nIf a query reaches this limit, OpenSearch terminates the query early.\nOpenSearch collects documents before sorting.\nUse with caution.\nOpenSearch applies this parameter to each shard handling the request.\nWhen possible, let OpenSearch perform early termination automatically.\nAvoid specifying this parameter for requests that target data streams with backing indexes across multiple data tiers.\nIf set to `0` (default), the query does not terminate early.',
              ),
            ),
            timeout: v.pipe(
              v.string(),
              v.description(
                'Specifies the period of time to wait for a response from each shard.\nIf no response is received before the timeout expires, the request fails and returns an error.\nDefaults to no timeout.',
              ),
            ),
            track_scores: v.pipe(
              v.boolean(),
              v.description(
                'If `true`, calculate and return document scores, even if the scores are not used for sorting.',
              ),
            ),
            include_named_queries_score: v.pipe(
              v.boolean(),
              v.description('Whether to return scores with named queries. Default is false.'),
            ),
            version: v.pipe(
              v.boolean(),
              v.description('If `true`, returns document version as part of a hit.'),
            ),
            seq_no_primary_term: v.pipe(
              v.boolean(),
              v.description(
                'If `true`, returns sequence number and primary term of the last modification of each hit.',
              ),
            ),
            stored_fields: CommonFieldsSchema,
            pit: CoreSearchPointInTimeReferenceSchema,
            stats: v.pipe(
              v.array(v.string()),
              v.description(
                'Stats groups to associate with the search.\nEach group maintains a statistics aggregation for its associated searches.\nYou can retrieve these stats using the indexes stats API.',
              ),
            ),
            derived: v.record(v.string(), CommonDerivedFieldSchema),
          }),
        ),
        v.description('The search definition using the Query DSL'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_search',
    describeRoute({
      operationId: 'search.3',
      description: 'Returns results matching a query.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/search/' },
      responses: { '200': Search200Response, '400': Search400Response, '404': Search404Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        _source: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.pipe(
                v.union([
                  CommonFieldSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(CommonFieldSchema),
                  ),
                ]),
                v.description(
                  'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
                ),
              ),
            ]),
            v.description(
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
            ),
          ),
        ),
        _source_excludes: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        _source_includes: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        allow_partial_search_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        analyze_wildcard: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        analyzer: v.optional(v.string()),
        batched_reduce_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '512',
          ),
          v.metadata({ default: 512 }),
        ),
        cancel_after_time_interval: v.optional(CommonDurationSchema),
        ccs_minimize_roundtrips: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        default_operator: v.optional(CommonQueryDslOperatorSchema),
        df: v.optional(v.string()),
        docvalue_fields: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        explain: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        from: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        ignore_throttled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_named_queries_score: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'Indicates whether `hit.matched_queries` should be rendered as a map that includes the name of the matched query associated with its score (true) or as an array containing the name of the matched queries (false)',
          ),
        ),
        index: v.optional(
          v.pipe(
            v.union([
              CommonIndexNameSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonIndexNameSchema),
              ),
            ]),
            v.description(
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
            ),
          ),
        ),
        lenient: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        max_concurrent_shard_requests: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
        phase_took: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pre_filter_shard_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        preference: v.optional(v.string(), 'random'),
        q: v.optional(v.string()),
        request_cache: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        rest_total_hits_as_int: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        routing: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        scroll: v.optional(CommonDurationSchema),
        search_pipeline: v.optional(
          v.pipe(
            v.string(),
            v.description('Customizable sequence of processing stages applied to search queries.'),
          ),
        ),
        search_type: v.optional(CommonSearchTypeSchema),
        seq_no_primary_term: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        sort: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        stats: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        stored_fields: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        suggest_field: v.optional(CommonFieldSchema),
        suggest_mode: v.optional(CommonSuggestModeSchema),
        suggest_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        suggest_text: v.optional(v.string()),
        terminate_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        timeout: v.optional(CommonDurationSchema),
        track_scores: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        track_total_hits: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ]),
            v.description(
              'The number of hits matching the query. When `true`, the exact\nnumber of hits is returned at the cost of some performance. When `false`, the\nresponse does not include the total number of hits matching the query.\nDefault is `10,000` hits.',
            ),
          ),
        ),
        typed_keys: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        verbose_pipeline: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            aggregations: v.pipe(
              v.record(v.string(), CommonAggregationsAggregationContainerSchema),
              v.description('Defines the aggregations that are run as part of the search request.'),
            ),
            aggs: v.pipe(
              v.record(v.string(), CommonAggregationsAggregationContainerSchema),
              v.description('Defines the aggregations that are run as part of the search request.'),
            ),
            collapse: CoreSearchFieldCollapseSchema,
            explain: v.pipe(
              v.boolean(),
              v.description(
                'If `true`, returns detailed information about score computation as part of a hit.',
              ),
            ),
            ext: v.pipe(
              v.any(),
              v.description('Configuration of search extensions defined by OpenSearch plugins.'),
            ),
            from: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description(
                'Starting document offset.\nNeeds to be non-negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
              ),
            ),
            highlight: CoreSearchHighlightSchema,
            track_total_hits: CoreSearchTrackHitsSchema,
            indices_boost: v.pipe(
              v.array(
                v.record(
                  v.string(),
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                ),
              ),
              v.description('Boosts the `_score` of documents from specified indexes.'),
            ),
            docvalue_fields: v.pipe(
              v.array(CommonQueryDslFieldAndFormatSchema),
              v.description(
                'Array of wildcard (`*`) patterns.\nThe request returns doc values for field names matching these patterns in the `hits.fields` property of the response.',
              ),
            ),
            min_score: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description(
                'Minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in the search results.',
              ),
            ),
            post_filter: CommonQueryDslQueryContainerSchema,
            profile: v.pipe(
              v.boolean(),
              v.description(
                'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
              ),
            ),
            search_pipeline: v.pipe(
              v.string(),
              v.description(
                'Customizable sequence of processing stages applied to search queries.',
              ),
            ),
            verbose_pipeline: v.pipe(
              v.boolean(),
              v.description('Enables or disables verbose mode for the search pipeline.'),
            ),
            query: CommonQueryDslQueryContainerSchema,
            rescore: v.pipe(
              v.union([CoreSearchRescoreSchema, v.array(CoreSearchRescoreSchema)]),
              v.description(
                'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
              ),
            ),
            script_fields: v.pipe(
              v.record(v.string(), CommonScriptFieldSchema),
              v.description(
                'Retrieve a script evaluation (based on different fields) for each hit.',
              ),
            ),
            search_after: CommonSortResultsSchema,
            size: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description(
                'The number of hits to return.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
              ),
            ),
            slice: CommonSlicedScrollSchema,
            sort: CommonSortSchema,
            _source: CoreSearchSourceConfigSchema,
            fields: v.pipe(
              v.array(CommonQueryDslFieldAndFormatSchema),
              v.description(
                'Array of wildcard (`*`) patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
              ),
            ),
            suggest: CoreSearchSuggesterSchema,
            terminate_after: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description(
                'Maximum number of documents to collect for each shard.\nIf a query reaches this limit, OpenSearch terminates the query early.\nOpenSearch collects documents before sorting.\nUse with caution.\nOpenSearch applies this parameter to each shard handling the request.\nWhen possible, let OpenSearch perform early termination automatically.\nAvoid specifying this parameter for requests that target data streams with backing indexes across multiple data tiers.\nIf set to `0` (default), the query does not terminate early.',
              ),
            ),
            timeout: v.pipe(
              v.string(),
              v.description(
                'Specifies the period of time to wait for a response from each shard.\nIf no response is received before the timeout expires, the request fails and returns an error.\nDefaults to no timeout.',
              ),
            ),
            track_scores: v.pipe(
              v.boolean(),
              v.description(
                'If `true`, calculate and return document scores, even if the scores are not used for sorting.',
              ),
            ),
            include_named_queries_score: v.pipe(
              v.boolean(),
              v.description('Whether to return scores with named queries. Default is false.'),
            ),
            version: v.pipe(
              v.boolean(),
              v.description('If `true`, returns document version as part of a hit.'),
            ),
            seq_no_primary_term: v.pipe(
              v.boolean(),
              v.description(
                'If `true`, returns sequence number and primary term of the last modification of each hit.',
              ),
            ),
            stored_fields: CommonFieldsSchema,
            pit: CoreSearchPointInTimeReferenceSchema,
            stats: v.pipe(
              v.array(v.string()),
              v.description(
                'Stats groups to associate with the search.\nEach group maintains a statistics aggregation for its associated searches.\nYou can retrieve these stats using the indexes stats API.',
              ),
            ),
            derived: v.record(v.string(), CommonDerivedFieldSchema),
          }),
        ),
        v.description('The search definition using the Query DSL'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_search_shards',
    describeRoute({
      operationId: 'search_shards.2',
      description:
        'Returns information about the indexes and shards that a search request would be executed against.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': SearchShards200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        local: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        preference: v.optional(v.string(), 'random'),
        routing: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator('json', v.partial(v.object({ slice: CommonSlicedScrollSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_search_shards',
    describeRoute({
      operationId: 'search_shards.3',
      description:
        'Returns information about the indexes and shards that a search request would be executed against.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': SearchShards200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        local: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        preference: v.optional(v.string(), 'random'),
        routing: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator('json', v.partial(v.object({ slice: CommonSlicedScrollSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_search/point_in_time',
    describeRoute({
      operationId: 'create_pit.0',
      description: 'Creates point in time context.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/search-plugins/point-in-time-api/#create-a-pit',
      },
      responses: { '200': CreatePit200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.description(
            'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        allow_partial_pit_creation: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Allow if point in time can be created with partial failures.'),
          ),
        ),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        keep_alive: v.optional(CommonDurationSchema),
        preference: v.pipe(
          v.optional(v.string(), 'random'),
          v.description('Specify the node or shard the operation should be performed on.'),
        ),
        routing: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_search/template',
    describeRoute({
      operationId: 'search_template.2',
      description: 'Allows to use the Mustache language to pre-render a search definition.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/search-plugins/search-template/' },
      responses: { '200': SearchTemplate200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ccs_minimize_roundtrips: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        explain: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ignore_throttled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        phase_took: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        preference: v.optional(v.string(), 'random'),
        profile: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        rest_total_hits_as_int: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        routing: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        scroll: v.optional(CommonDurationSchema),
        search_pipeline: v.optional(
          v.pipe(
            v.string(),
            v.description('Customizable sequence of processing stages applied to search queries.'),
          ),
        ),
        search_type: v.optional(CommonSearchTypeSchema),
        typed_keys: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            explain: v.pipe(
              v.boolean(),
              v.description(
                'If `true`, returns detailed information about score calculation as part of each hit.',
              ),
            ),
            id: CommonIdSchema,
            params: v.pipe(
              v.any(),
              v.description(
                'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
              ),
            ),
            profile: v.pipe(
              v.boolean(),
              v.description('If `true`, the query execution is profiled.'),
            ),
            source: v.pipe(
              v.string(),
              v.description(
                'An inline search template. Supports the same parameters as the search API\nrequest body. Also supports Mustache variables. If no id is specified, this\nparameter is required.',
              ),
            ),
          }),
        ),
        v.description('The search definition template and its parameters.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_search/template',
    describeRoute({
      operationId: 'search_template.3',
      description: 'Allows to use the Mustache language to pre-render a search definition.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/search-plugins/search-template/' },
      responses: { '200': SearchTemplate200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ccs_minimize_roundtrips: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        explain: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ignore_throttled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        phase_took: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        preference: v.optional(v.string(), 'random'),
        profile: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        rest_total_hits_as_int: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        routing: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        scroll: v.optional(CommonDurationSchema),
        search_pipeline: v.optional(
          v.pipe(
            v.string(),
            v.description('Customizable sequence of processing stages applied to search queries.'),
          ),
        ),
        search_type: v.optional(CommonSearchTypeSchema),
        typed_keys: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            explain: v.pipe(
              v.boolean(),
              v.description(
                'If `true`, returns detailed information about score calculation as part of each hit.',
              ),
            ),
            id: CommonIdSchema,
            params: v.pipe(
              v.any(),
              v.description(
                'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
              ),
            ),
            profile: v.pipe(
              v.boolean(),
              v.description('If `true`, the query execution is profiled.'),
            ),
            source: v.pipe(
              v.string(),
              v.description(
                'An inline search template. Supports the same parameters as the search API\nrequest body. Also supports Mustache variables. If no id is specified, this\nparameter is required.',
              ),
            ),
          }),
        ),
        v.description('The search definition template and its parameters.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_segments',
    describeRoute({
      operationId: 'indices.segments.1',
      description: 'Provides low-level information about segments in a Lucene index.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': IndicesSegments200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        verbose: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_settings',
    describeRoute({
      operationId: 'indices.get_settings.2',
      description: 'Returns settings for one or more indexes.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/index-apis/get-settings/',
      },
      responses: { '200': IndicesGetSettings200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        flat_settings: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_defaults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        local: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        master_timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index/_settings',
    describeRoute({
      operationId: 'indices.put_settings.1',
      description: 'Updates the index settings.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/index-apis/update-settings/',
      },
      responses: { '200': IndicesPutSettings200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        flat_settings: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        master_timeout: v.optional(CommonDurationSchema),
        preserve_existing: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator('json', IndicesCommonIndexSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_settings/:name',
    describeRoute({
      operationId: 'indices.get_settings.3',
      description: 'Returns settings for one or more indexes.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/index-apis/get-settings/',
      },
      responses: { '200': IndicesGetSettings200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
        name: v.pipe(
          v.union([
            CommonNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of aliases to retrieve. Supports wildcards (`*`).  To retrieve all aliases, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        flat_settings: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_defaults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        local: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        master_timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_shard_stores',
    describeRoute({
      operationId: 'indices.shard_stores.1',
      description: 'Provides store information for shard copies of indexes.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': IndicesShardStores200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        expand_wildcards: v.pipe(
          v.optional(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            'open',
          ),
          v.description(
            'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        status: v.optional(
          v.union([
            IndicesShardStoresShardStoreStatusSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(IndicesShardStoresShardStoreStatusSchema),
            ),
          ]),
          ['yellow', 'red'],
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index/_shrink/:target',
    describeRoute({
      operationId: 'indices.shrink.1',
      description: 'Allow to shrink an existing index into a new index with fewer primary shards.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/index-apis/shrink-index/',
      },
      responses: { '200': IndicesShrink200Response },
    }),
    validator('param', v.object({ index: CommonIndexNameSchema, target: CommonIndexNameSchema })),
    validator(
      'query',
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        copy_settings: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('whether or not to copy settings from the source index.'),
        ),
        master_timeout: v.optional(CommonDurationSchema),
        task_execution_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        wait_for_active_shards: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.pipe(v.string(), v.regex(/^[+-]?\d+$/)),
                ]),
                v.description('The number of active shards to wait for.'),
              ),
              v.pipe(
                v.union([
                  v.pipe(v.literal('all'), v.description('Wait for all shards to be active.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.null(),
                    ),
                    v.description(
                      'null represents the default value (which defaults to one shard copy).',
                    ),
                  ),
                ]),
                v.description('Determines how many shards to wait for.'),
              ),
            ]),
            v.description(
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
            ),
          ),
        ),
        wait_for_completion: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description(
            'Should this request wait until the operation has completed before returning.',
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            aliases: v.pipe(
              v.record(v.string(), IndicesCommonAliasSchema),
              v.description('The key is the alias name.\nIndex alias names support date math.'),
            ),
            settings: v.pipe(v.any(), v.description('Configuration options for the target index.')),
          }),
        ),
        v.description('The configuration for the target index (`settings` and `aliases`)'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_shrink/:target',
    describeRoute({
      operationId: 'indices.shrink.0',
      description: 'Allow to shrink an existing index into a new index with fewer primary shards.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/index-apis/shrink-index/',
      },
      responses: { '200': IndicesShrink200Response },
    }),
    validator('param', v.object({ index: CommonIndexNameSchema, target: CommonIndexNameSchema })),
    validator(
      'query',
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        copy_settings: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('whether or not to copy settings from the source index.'),
        ),
        master_timeout: v.optional(CommonDurationSchema),
        task_execution_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        wait_for_active_shards: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.pipe(v.string(), v.regex(/^[+-]?\d+$/)),
                ]),
                v.description('The number of active shards to wait for.'),
              ),
              v.pipe(
                v.union([
                  v.pipe(v.literal('all'), v.description('Wait for all shards to be active.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.null(),
                    ),
                    v.description(
                      'null represents the default value (which defaults to one shard copy).',
                    ),
                  ),
                ]),
                v.description('Determines how many shards to wait for.'),
              ),
            ]),
            v.description(
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
            ),
          ),
        ),
        wait_for_completion: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description(
            'Should this request wait until the operation has completed before returning.',
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            aliases: v.pipe(
              v.record(v.string(), IndicesCommonAliasSchema),
              v.description('The key is the alias name.\nIndex alias names support date math.'),
            ),
            settings: v.pipe(v.any(), v.description('Configuration options for the target index.')),
          }),
        ),
        v.description('The configuration for the target index (`settings` and `aliases`)'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_source/:id',
    describeRoute({
      operationId: 'get_source.0',
      description: 'Returns the source of a document.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/document-apis/get-documents/',
      },
      responses: { '200': GetSource200Response, '404': GetSource404Response },
    }),
    validator('param', v.object({ id: CommonIdSchema, index: CommonIndexNameSchema })),
    validator(
      'query',
      v.object({
        _source: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.pipe(
                v.union([
                  CommonFieldSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(CommonFieldSchema),
                  ),
                ]),
                v.description(
                  'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
                ),
              ),
            ]),
            v.description(
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
            ),
          ),
        ),
        _source_excludes: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        _source_includes: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        preference: v.optional(v.string(), 'random'),
        realtime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        refresh: v.optional(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Whether to refresh the affected shards immediately.'),
            ),
            v.pipe(v.literal('false'), v.description('Do not refresh the affected shards.')),
            v.pipe(v.literal('true'), v.description('Refresh the affected shards immediately.')),
            v.pipe(
              v.literal('wait_for'),
              v.description('Wait for the changes to become visible before replying.'),
            ),
          ]),
        ),
        routing: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        version_type: v.optional(CommonVersionTypeSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/:index/_source/:id',
    describeRoute({
      operationId: 'exists_source.0',
      description: 'Returns information about whether a document source exists in an index.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/document-apis/get-documents/',
      },
      responses: { '200': ExistsSource200Response, '404': ExistsSource404Response },
    }),
    validator('param', v.object({ id: CommonIdSchema, index: CommonIndexNameSchema })),
    validator(
      'query',
      v.object({
        _source: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.pipe(
                v.union([
                  CommonFieldSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(CommonFieldSchema),
                  ),
                ]),
                v.description(
                  'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
                ),
              ),
            ]),
            v.description(
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
            ),
          ),
        ),
        _source_excludes: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        _source_includes: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        preference: v.optional(v.string(), 'random'),
        realtime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        refresh: v.optional(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Whether to refresh the affected shards immediately.'),
            ),
            v.pipe(v.literal('false'), v.description('Do not refresh the affected shards.')),
            v.pipe(v.literal('true'), v.description('Refresh the affected shards immediately.')),
            v.pipe(
              v.literal('wait_for'),
              v.description('Wait for the changes to become visible before replying.'),
            ),
          ]),
        ),
        routing: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        version_type: v.optional(CommonVersionTypeSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:index/_split/:target',
    describeRoute({
      operationId: 'indices.split.1',
      description:
        'Allows you to split an existing index into a new index with more primary shards.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/index-apis/split/' },
      responses: { '200': IndicesSplit200Response },
    }),
    validator('param', v.object({ index: CommonIndexNameSchema, target: CommonIndexNameSchema })),
    validator(
      'query',
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        copy_settings: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('whether or not to copy settings from the source index.'),
        ),
        master_timeout: v.optional(CommonDurationSchema),
        task_execution_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        wait_for_active_shards: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.pipe(v.string(), v.regex(/^[+-]?\d+$/)),
                ]),
                v.description('The number of active shards to wait for.'),
              ),
              v.pipe(
                v.union([
                  v.pipe(v.literal('all'), v.description('Wait for all shards to be active.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.null(),
                    ),
                    v.description(
                      'null represents the default value (which defaults to one shard copy).',
                    ),
                  ),
                ]),
                v.description('Determines how many shards to wait for.'),
              ),
            ]),
            v.description(
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
            ),
          ),
        ),
        wait_for_completion: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description(
            'Should this request wait until the operation has completed before returning.',
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            aliases: v.pipe(
              v.record(v.string(), IndicesCommonAliasSchema),
              v.description('Aliases for the resulting index.'),
            ),
            settings: v.pipe(
              v.record(v.string(), v.any()),
              v.description('Configuration options for the target index.'),
            ),
          }),
        ),
        v.description('The configuration for the target index (`settings` and `aliases`)'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_split/:target',
    describeRoute({
      operationId: 'indices.split.0',
      description:
        'Allows you to split an existing index into a new index with more primary shards.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/index-apis/split/' },
      responses: { '200': IndicesSplit200Response },
    }),
    validator('param', v.object({ index: CommonIndexNameSchema, target: CommonIndexNameSchema })),
    validator(
      'query',
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        copy_settings: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('whether or not to copy settings from the source index.'),
        ),
        master_timeout: v.optional(CommonDurationSchema),
        task_execution_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        wait_for_active_shards: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.pipe(v.string(), v.regex(/^[+-]?\d+$/)),
                ]),
                v.description('The number of active shards to wait for.'),
              ),
              v.pipe(
                v.union([
                  v.pipe(v.literal('all'), v.description('Wait for all shards to be active.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.null(),
                    ),
                    v.description(
                      'null represents the default value (which defaults to one shard copy).',
                    ),
                  ),
                ]),
                v.description('Determines how many shards to wait for.'),
              ),
            ]),
            v.description(
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
            ),
          ),
        ),
        wait_for_completion: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description(
            'Should this request wait until the operation has completed before returning.',
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            aliases: v.pipe(
              v.record(v.string(), IndicesCommonAliasSchema),
              v.description('Aliases for the resulting index.'),
            ),
            settings: v.pipe(
              v.record(v.string(), v.any()),
              v.description('Configuration options for the target index.'),
            ),
          }),
        ),
        v.description('The configuration for the target index (`settings` and `aliases`)'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_stats',
    describeRoute({
      operationId: 'indices.stats.2',
      description: 'Provides statistics on operations happening in an index.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': IndicesStats200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        completion_fields: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        fielddata_fields: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        forbid_closed_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        groups: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        include_segment_file_sizes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        include_unloaded_segments: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        level: v.optional(CommonLevelSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_stats/:metric',
    describeRoute({
      operationId: 'indices.stats.3',
      description: 'Provides statistics on operations happening in an index.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': IndicesStats200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
        metric: v.union([
          IndicesStatsMetricSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(IndicesStatsMetricSchema),
          ),
        ]),
      }),
    ),
    validator(
      'query',
      v.object({
        completion_fields: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        fielddata_fields: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        forbid_closed_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        groups: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        include_segment_file_sizes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        include_unloaded_segments: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        level: v.optional(CommonLevelSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_termvectors',
    describeRoute({
      operationId: 'termvectors.0',
      description:
        'Returns information and statistics about terms in the fields of a particular document.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': Termvectors200Response },
    }),
    validator('param', v.object({ index: CommonIndexNameSchema })),
    validator(
      'query',
      v.object({
        field_statistics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        fields: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        offsets: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        payloads: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        positions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        preference: v.optional(v.string()),
        realtime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        routing: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        term_statistics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        version_type: v.optional(CommonVersionTypeSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            doc: v.pipe(
              v.object({}),
              v.description(
                'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
              ),
            ),
            filter: CoreTermvectorsFilterSchema,
            per_field_analyzer: v.pipe(
              v.record(v.string(), v.string()),
              v.description('Overrides the default per-field analyzer.'),
            ),
          }),
        ),
        v.description(
          'Define parameters and or supply a document to get termvectors for. See documentation.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_termvectors',
    describeRoute({
      operationId: 'termvectors.1',
      description:
        'Returns information and statistics about terms in the fields of a particular document.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': Termvectors200Response },
    }),
    validator('param', v.object({ index: CommonIndexNameSchema })),
    validator(
      'query',
      v.object({
        field_statistics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        fields: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        offsets: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        payloads: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        positions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        preference: v.optional(v.string()),
        realtime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        routing: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        term_statistics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        version_type: v.optional(CommonVersionTypeSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            doc: v.pipe(
              v.object({}),
              v.description(
                'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
              ),
            ),
            filter: CoreTermvectorsFilterSchema,
            per_field_analyzer: v.pipe(
              v.record(v.string(), v.string()),
              v.description('Overrides the default per-field analyzer.'),
            ),
          }),
        ),
        v.description(
          'Define parameters and or supply a document to get termvectors for. See documentation.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_termvectors/:id',
    describeRoute({
      operationId: 'termvectors.2',
      description:
        'Returns information and statistics about terms in the fields of a particular document.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': Termvectors200Response },
    }),
    validator('param', v.object({ id: CommonIdSchema, index: CommonIndexNameSchema })),
    validator(
      'query',
      v.object({
        field_statistics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        fields: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        offsets: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        payloads: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        positions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        preference: v.optional(v.string()),
        realtime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        routing: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        term_statistics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        version_type: v.optional(CommonVersionTypeSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            doc: v.pipe(
              v.object({}),
              v.description(
                'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
              ),
            ),
            filter: CoreTermvectorsFilterSchema,
            per_field_analyzer: v.pipe(
              v.record(v.string(), v.string()),
              v.description('Overrides the default per-field analyzer.'),
            ),
          }),
        ),
        v.description(
          'Define parameters and or supply a document to get termvectors for. See documentation.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_termvectors/:id',
    describeRoute({
      operationId: 'termvectors.3',
      description:
        'Returns information and statistics about terms in the fields of a particular document.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': Termvectors200Response },
    }),
    validator('param', v.object({ id: CommonIdSchema, index: CommonIndexNameSchema })),
    validator(
      'query',
      v.object({
        field_statistics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        fields: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        offsets: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        payloads: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        positions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        preference: v.optional(v.string()),
        realtime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        routing: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        term_statistics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        version_type: v.optional(CommonVersionTypeSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            doc: v.pipe(
              v.object({}),
              v.description(
                'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
              ),
            ),
            filter: CoreTermvectorsFilterSchema,
            per_field_analyzer: v.pipe(
              v.record(v.string(), v.string()),
              v.description('Overrides the default per-field analyzer.'),
            ),
          }),
        ),
        v.description(
          'Define parameters and or supply a document to get termvectors for. See documentation.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_update_by_query',
    describeRoute({
      operationId: 'update_by_query.0',
      description:
        'Performs an update on every document in the index without changing the source,\nfor example to pick up a mapping change.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/document-apis/update-by-query/',
      },
      responses: { '200': UpdateByQuery200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        _source: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.pipe(
                v.union([
                  CommonFieldSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(CommonFieldSchema),
                  ),
                ]),
                v.description(
                  'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
                ),
              ),
            ]),
            v.description(
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
            ),
          ),
        ),
        _source_excludes: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description('List of fields to exclude from the returned `_source` field.'),
          ),
        ),
        _source_includes: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description('List of fields to extract and return from the `_source` field.'),
          ),
        ),
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        analyze_wildcard: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        analyzer: v.optional(v.string()),
        conflicts: v.optional(CommonConflictsSchema),
        default_operator: v.optional(CommonQueryDslOperatorSchema),
        df: v.optional(v.string()),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        from: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        lenient: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        max_docs: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        pipeline: v.optional(v.string()),
        preference: v.optional(v.string(), 'random'),
        q: v.optional(
          v.pipe(v.string(), v.description('Query in the Lucene query string syntax.')),
        ),
        refresh: v.optional(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Whether to refresh the affected shards immediately.'),
            ),
            v.pipe(v.literal('false'), v.description('Do not refresh the affected shards.')),
            v.pipe(v.literal('true'), v.description('Refresh the affected shards immediately.')),
            v.pipe(
              v.literal('wait_for'),
              v.description('Wait for the changes to become visible before replying.'),
            ),
          ]),
        ),
        request_cache: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        requests_per_second: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        routing: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        scroll: v.optional(CommonDurationSchema),
        scroll_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        search_timeout: v.optional(CommonDurationSchema),
        search_type: v.optional(CommonSearchTypeSchema),
        size: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Deprecated, use `max_docs` instead.'),
          ),
        ),
        slices: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
                v.description('The number of slices to use.'),
              ),
              v.pipe(
                CommonSlicesCalculationSchema,
                v.description('The method to calculate the number of slices.'),
              ),
            ]),
            v.description('The slice configuration used to parallelize a process.'),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        stats: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        terminate_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        timeout: v.optional(CommonDurationSchema),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        wait_for_active_shards: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.pipe(v.string(), v.regex(/^[+-]?\d+$/)),
                ]),
                v.description('The number of active shards to wait for.'),
              ),
              v.pipe(
                v.union([
                  v.pipe(v.literal('all'), v.description('Wait for all shards to be active.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.null(),
                    ),
                    v.description(
                      'null represents the default value (which defaults to one shard copy).',
                    ),
                  ),
                ]),
                v.description('Determines how many shards to wait for.'),
              ),
            ]),
            v.description(
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
            ),
          ),
        ),
        wait_for_completion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            max_docs: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('The maximum number of documents to update.'),
            ),
            query: CommonQueryDslQueryContainerSchema,
            script: CommonScriptSchema,
            slice: CommonSlicedScrollSchema,
            conflicts: CommonConflictsSchema,
          }),
        ),
        v.description('The search definition using the Query DSL'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_update/:id',
    describeRoute({
      operationId: 'update.0',
      description: 'Updates a document with a script or partial document.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/document-apis/update-document/',
      },
      responses: { '200': Update200Response },
    }),
    validator('param', v.object({ id: CommonIdSchema, index: CommonIndexNameSchema })),
    validator(
      'query',
      v.object({
        _source: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.pipe(
                v.union([
                  CommonFieldSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(CommonFieldSchema),
                  ),
                ]),
                v.description(
                  'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
                ),
              ),
            ]),
            v.description(
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
            ),
          ),
        ),
        _source_excludes: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        _source_includes: v.optional(
          v.pipe(
            v.union([
              CommonFieldSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonFieldSchema),
              ),
            ]),
            v.description(
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            ),
          ),
        ),
        if_primary_term: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        if_seq_no: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The sequence number of the document.'),
          ),
        ),
        lang: v.optional(v.string(), 'painless'),
        refresh: v.optional(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Whether to refresh the affected shards immediately.'),
            ),
            v.pipe(v.literal('false'), v.description('Do not refresh the affected shards.')),
            v.pipe(v.literal('true'), v.description('Refresh the affected shards immediately.')),
            v.pipe(
              v.literal('wait_for'),
              v.description('Wait for the changes to become visible before replying.'),
            ),
          ]),
        ),
        require_alias: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        retry_on_conflict: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        routing: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        timeout: v.optional(CommonDurationSchema),
        wait_for_active_shards: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.pipe(v.string(), v.regex(/^[+-]?\d+$/)),
                ]),
                v.description('The number of active shards to wait for.'),
              ),
              v.pipe(
                v.union([
                  v.pipe(v.literal('all'), v.description('Wait for all shards to be active.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.null(),
                    ),
                    v.description(
                      'null represents the default value (which defaults to one shard copy).',
                    ),
                  ),
                ]),
                v.description('Determines how many shards to wait for.'),
              ),
            ]),
            v.description(
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
            ),
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            detect_noop: v.pipe(
              v.boolean(),
              v.description(
                'Set to `false` to disable setting `result` in the response\nto `noop` if no change to the document occurred.',
              ),
            ),
            doc: v.pipe(v.object({}), v.description('A partial update to an existing document.')),
            doc_as_upsert: v.pipe(
              v.boolean(),
              v.description("Set to `true` to use the contents of 'doc' as the value of 'upsert'"),
            ),
            script: CommonScriptSchema,
            scripted_upsert: v.pipe(
              v.boolean(),
              v.description(
                'Set to `true` to execute the script whether or not the document exists.',
              ),
            ),
            _source: CoreSearchSourceConfigSchema,
            upsert: v.pipe(
              v.object({}),
              v.description(
                "If the document does not already exist, the contents of 'upsert' are inserted as a\nnew document. If the document exists, the 'script' is executed.",
              ),
            ),
          }),
        ),
        v.description('The request definition requires either `script` or partial `doc`'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_upgrade',
    describeRoute({
      operationId: 'indices.get_upgrade.1',
      description: 'The `_upgrade` API is no longer useful and will be removed.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': IndicesGetUpgrade200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.description(
            'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Whether to ignore if a wildcard indexes expression resolves into no concrete indexes. (This includes `_all` string or when no indexes have been specified).',
            ),
          ),
        ),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Whether specified concrete indexes should be ignored when unavailable (missing or closed).',
            ),
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_upgrade',
    describeRoute({
      operationId: 'indices.upgrade.1',
      description: 'The `_upgrade` API is no longer useful and will be removed.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': IndicesUpgrade200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.description(
            'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        allow_no_indices: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Whether to ignore if a wildcard indexes expression resolves into no concrete indexes. (This includes `_all` string or when no indexes have been specified).',
            ),
          ),
        ),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Whether specified concrete indexes should be ignored when unavailable (missing or closed).',
            ),
          ),
        ),
        only_ancient_segments: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'If `true`, only ancient (an older Lucene major release) segments will be upgraded.',
            ),
          ),
        ),
        wait_for_completion: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'Should this request wait until the operation has completed before returning.',
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/_validate/query',
    describeRoute({
      operationId: 'indices.validate_query.2',
      description: 'Allows a user to validate a potentially expensive query without executing it.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': IndicesValidateQuery200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        all_shards: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        analyze_wildcard: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        analyzer: v.optional(v.string()),
        default_operator: v.optional(CommonQueryDslOperatorSchema),
        df: v.optional(v.string()),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        explain: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        lenient: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        q: v.optional(v.string()),
        rewrite: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(v.object({ query: CommonQueryDslQueryContainerSchema })),
        v.description('The query definition specified with the Query DSL'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/_validate/query',
    describeRoute({
      operationId: 'indices.validate_query.3',
      description: 'Allows a user to validate a potentially expensive query without executing it.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': IndicesValidateQuery200Response },
    }),
    validator(
      'param',
      v.object({
        index: v.pipe(
          v.union([
            CommonIndexNameSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommonIndexNameSchema),
            ),
          ]),
          v.description(
            'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        all_shards: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        allow_no_indices: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        analyze_wildcard: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        analyzer: v.optional(v.string()),
        default_operator: v.optional(CommonQueryDslOperatorSchema),
        df: v.optional(v.string()),
        expand_wildcards: v.optional(
          v.pipe(
            v.union([
              CommonExpandWildcardSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommonExpandWildcardSchema),
              ),
            ]),
            v.description(
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
            ),
          ),
        ),
        explain: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        lenient: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        q: v.optional(v.string()),
        rewrite: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(v.object({ query: CommonQueryDslQueryContainerSchema })),
        v.description('The query definition specified with the Query DSL'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/ingestion/_pause',
    describeRoute({
      summary: 'Pause streaming ingestion for the given index.',
      operationId: 'ingestion.pause.0',
      description: 'Use this API to pause ingestion for a given index.',
      externalDocs: {
        url: 'https://docs.opensearch.org/docs/latest/api-reference/document-apis/pull-based-ingestion-management/',
      },
      responses: { '200': IngestionPause200Response },
    }),
    validator('param', v.object({ index: v.string() })),
    validator(
      'query',
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:index/ingestion/_resume',
    describeRoute({
      summary: 'Resume streaming ingestion for the given index.',
      operationId: 'ingestion.resume.0',
      description: 'Use this API to resume ingestion for the given index.',
      externalDocs: {
        url: 'https://docs.opensearch.org/docs/latest/api-reference/document-apis/pull-based-ingestion-management/',
      },
      responses: { '200': IngestionResume200Response },
    }),
    validator('param', v.object({ index: v.string() })),
    validator(
      'query',
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator('json', IngestionCommonResumeIngestionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:index/ingestion/_state',
    describeRoute({
      summary: 'Get the current ingestion state for a given index.',
      operationId: 'ingestion.get_state.0',
      description: 'Use this API to retrieve the ingestion state for a given index.',
      externalDocs: {
        url: 'https://docs.opensearch.org/docs/latest/api-reference/document-apis/pull-based-ingestion-management/',
      },
      responses: { '200': IngestionGetState200Response },
    }),
    validator('param', v.object({ index: v.string() })),
    validator(
      'query',
      v.object({
        next_token: v.optional(v.string()),
        size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
