import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CommonConflictsSchema,
  CommonDerivedFieldSchema,
  CommonDurationSchema,
  CommonFieldSchema,
  CommonFieldsSchema,
  CommonIdSchema,
  CommonIdsSchema,
  CommonIndexNameSchema,
  CommonLevelSchema,
  CommonMetadataSchema,
  CommonNameSchema,
  CommonRoutingSchema,
  CommonScriptSchema,
  CommonScriptFieldSchema,
  CommonSlicedScrollSchema,
  CommonSortSchema,
  CommonSortResultsSchema,
  CommonSuggestModeSchema,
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
  IndicesAnalyzeTextToAnalyzeSchema,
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(false).exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        flat_settings: z.stringbool().default(false).exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        include_defaults: z.stringbool().default(false).exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
    validator('param', z.object({ index: CommonIndexNameSchema })),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: z
          .union([
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string().regex(/^[+-]?\d+$/),
              ])
              .meta({ description: 'The number of active shards to wait for.' }),
            z
              .union([
                z.literal('all').meta({ description: 'Wait for all shards to be active.' }),
                z.preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .null()
                    .meta({
                      description:
                        'null represents the default value (which defaults to one shard copy).',
                    }),
                ),
              ])
              .meta({ description: 'Determines how many shards to wait for.' }),
          ])
          .meta({
            description:
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          aliases: z
            .record(z.string(), IndicesCommonAliasSchema)
            .meta({ description: 'Aliases for the index.' })
            .exactOptional(),
          mappings: CommonMappingTypeMappingSchema.exactOptional(),
          settings: IndicesCommonIndexSettingsSchema.exactOptional(),
        })
        .meta({ description: 'The configuration for the index (`settings` and `mappings`)' }),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(false).exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(false).exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        flat_settings: z.stringbool().default(false).exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        include_defaults: z.stringbool().default(false).exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          alias: z.string().exactOptional(),
          filter: CommonQueryDslQueryContainerSchema.exactOptional(),
          index: z.string().exactOptional(),
          index_routing: CommonRoutingSchema.exactOptional(),
          is_write_index: z
            .boolean()
            .meta({
              description:
                "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
            })
            .exactOptional(),
          routing: CommonRoutingSchema.exactOptional(),
          search_routing: CommonRoutingSchema.exactOptional(),
          is_hidden: z
            .boolean()
            .default(false)
            .meta({ description: 'If `true`, the alias will be hidden`.' })
            .exactOptional(),
        })
        .meta({ description: 'The settings for the alias, such as `routing` or `filter`' }),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
        name: z
          .union([
            CommonNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of aliases to retrieve. Supports wildcards (`*`).  To retrieve all aliases, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
        name: CommonNameSchema,
      }),
    ),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          alias: z.string().exactOptional(),
          filter: CommonQueryDslQueryContainerSchema.exactOptional(),
          index: z.string().exactOptional(),
          index_routing: CommonRoutingSchema.exactOptional(),
          is_write_index: z
            .boolean()
            .meta({
              description:
                "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
            })
            .exactOptional(),
          routing: CommonRoutingSchema.exactOptional(),
          search_routing: CommonRoutingSchema.exactOptional(),
          is_hidden: z
            .boolean()
            .default(false)
            .meta({ description: 'If `true`, the alias will be hidden`.' })
            .exactOptional(),
        })
        .meta({ description: 'The settings for the alias, such as `routing` or `filter`' }),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
        name: CommonNameSchema,
      }),
    ),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          alias: z.string().exactOptional(),
          filter: CommonQueryDslQueryContainerSchema.exactOptional(),
          index: z.string().exactOptional(),
          index_routing: CommonRoutingSchema.exactOptional(),
          is_write_index: z
            .boolean()
            .meta({
              description:
                "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
            })
            .exactOptional(),
          routing: CommonRoutingSchema.exactOptional(),
          search_routing: CommonRoutingSchema.exactOptional(),
          is_hidden: z
            .boolean()
            .default(false)
            .meta({ description: 'If `true`, the alias will be hidden`.' })
            .exactOptional(),
        })
        .meta({ description: 'The settings for the alias, such as `routing` or `filter`' }),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
        name: z
          .union([
            CommonNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of aliases to retrieve. Supports wildcards (`*`).  To retrieve all aliases, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
        name: z
          .union([
            CommonNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of aliases to retrieve. Supports wildcards (`*`).  To retrieve all aliases, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          alias: z.string().exactOptional(),
          filter: CommonQueryDslQueryContainerSchema.exactOptional(),
          index: z.string().exactOptional(),
          index_routing: CommonRoutingSchema.exactOptional(),
          is_write_index: z
            .boolean()
            .meta({
              description:
                "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
            })
            .exactOptional(),
          routing: CommonRoutingSchema.exactOptional(),
          search_routing: CommonRoutingSchema.exactOptional(),
          is_hidden: z
            .boolean()
            .default(false)
            .meta({ description: 'If `true`, the alias will be hidden`.' })
            .exactOptional(),
        })
        .meta({ description: 'The settings for the alias, such as `routing` or `filter`' }),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
        name: CommonNameSchema,
      }),
    ),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          alias: z.string().exactOptional(),
          filter: CommonQueryDslQueryContainerSchema.exactOptional(),
          index: z.string().exactOptional(),
          index_routing: CommonRoutingSchema.exactOptional(),
          is_write_index: z
            .boolean()
            .meta({
              description:
                "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
            })
            .exactOptional(),
          routing: CommonRoutingSchema.exactOptional(),
          search_routing: CommonRoutingSchema.exactOptional(),
          is_hidden: z
            .boolean()
            .default(false)
            .meta({ description: 'If `true`, the alias will be hidden`.' })
            .exactOptional(),
        })
        .meta({ description: 'The settings for the alias, such as `routing` or `filter`' }),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
        name: CommonNameSchema,
      }),
    ),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          alias: z.string().exactOptional(),
          filter: CommonQueryDslQueryContainerSchema.exactOptional(),
          index: z.string().exactOptional(),
          index_routing: CommonRoutingSchema.exactOptional(),
          is_write_index: z
            .boolean()
            .meta({
              description:
                "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
            })
            .exactOptional(),
          routing: CommonRoutingSchema.exactOptional(),
          search_routing: CommonRoutingSchema.exactOptional(),
          is_hidden: z
            .boolean()
            .default(false)
            .meta({ description: 'If `true`, the alias will be hidden`.' })
            .exactOptional(),
        })
        .meta({ description: 'The settings for the alias, such as `routing` or `filter`' }),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
        name: z
          .union([
            CommonNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of aliases to retrieve. Supports wildcards (`*`).  To retrieve all aliases, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
    validator('param', z.object({ index: CommonIndexNameSchema })),
    validator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ description: 'The name of the index to scope the operation.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          analyzer: z
            .string()
            .meta({
              description:
                "The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that's been configured in the index.",
            })
            .exactOptional(),
          attributes: z
            .array(z.string())
            .meta({
              description:
                'Array of token attributes used to filter the output of the `explain` parameter.',
            })
            .exactOptional(),
          char_filter: z
            .array(CommonAnalysisCharFilterSchema)
            .meta({
              description:
                'Array of character filters used to preprocess characters before the tokenizer.',
            })
            .exactOptional(),
          explain: z
            .boolean()
            .meta({
              description:
                'If `true`, the response includes token attributes and additional details.',
            })
            .exactOptional(),
          field: CommonFieldSchema.exactOptional(),
          filter: z
            .array(CommonAnalysisTokenFilterSchema)
            .meta({ description: 'Array of token filters used to apply after the tokenizer.' })
            .exactOptional(),
          normalizer: z
            .string()
            .meta({ description: 'Normalizer to use to convert text into a single token.' })
            .exactOptional(),
          text: IndicesAnalyzeTextToAnalyzeSchema.exactOptional(),
          tokenizer: CommonAnalysisTokenizerSchema.exactOptional(),
        })
        .meta({
          description:
            'Define analyzer/tokenizer parameters and the text on which the analysis should be performed',
        }),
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
    validator('param', z.object({ index: CommonIndexNameSchema })),
    validator(
      'query',
      z.object({
        index: z
          .string()
          .meta({ description: 'The name of the index to scope the operation.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          analyzer: z
            .string()
            .meta({
              description:
                "The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that's been configured in the index.",
            })
            .exactOptional(),
          attributes: z
            .array(z.string())
            .meta({
              description:
                'Array of token attributes used to filter the output of the `explain` parameter.',
            })
            .exactOptional(),
          char_filter: z
            .array(CommonAnalysisCharFilterSchema)
            .meta({
              description:
                'Array of character filters used to preprocess characters before the tokenizer.',
            })
            .exactOptional(),
          explain: z
            .boolean()
            .meta({
              description:
                'If `true`, the response includes token attributes and additional details.',
            })
            .exactOptional(),
          field: CommonFieldSchema.exactOptional(),
          filter: z
            .array(CommonAnalysisTokenFilterSchema)
            .meta({ description: 'Array of token filters used to apply after the tokenizer.' })
            .exactOptional(),
          normalizer: z
            .string()
            .meta({ description: 'Normalizer to use to convert text into a single token.' })
            .exactOptional(),
          text: IndicesAnalyzeTextToAnalyzeSchema.exactOptional(),
          tokenizer: CommonAnalysisTokenizerSchema.exactOptional(),
        })
        .meta({
          description:
            'Define analyzer/tokenizer parameters and the text on which the analysis should be performed',
        }),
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
      z.object({
        block: z
          .union([
            z.literal('metadata').meta({ description: 'Blocks metadata changes to the index.' }),
            z.literal('read').meta({ description: 'Blocks read operations on the index.' }),
            z.literal('read_only').meta({ description: 'Makes the index read-only.' }),
            z.literal('write').meta({ description: 'Blocks write operations on the index.' }),
          ])
          .meta({ description: 'The type of block to add to an index.' }),
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
    validator('param', z.object({ index: CommonIndexNameSchema })),
    validator(
      'query',
      z.object({
        _source: z
          .union([
            z.stringbool(),
            z
              .union([
                CommonFieldSchema,
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(CommonFieldSchema),
                ),
              ])
              .meta({
                description:
                  'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
              }),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
          })
          .exactOptional(),
        _source_excludes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        _source_includes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        index: CommonIndexNameSchema.exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: z
          .union([
            z
              .stringbool()
              .meta({ description: 'Whether to refresh the affected shards immediately.' }),
            z.literal('false').meta({ description: 'Do not refresh the affected shards.' }),
            z.literal('true').meta({ description: 'Refresh the affected shards immediately.' }),
            z
              .literal('wait_for')
              .meta({ description: 'Wait for the changes to become visible before replying.' }),
          ])
          .exactOptional(),
        require_alias: z.stringbool().default(false).exactOptional(),
        routing: CommonRoutingSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        type: z
          .string()
          .meta({ description: "Default document type for items which don't provide one." })
          .exactOptional(),
        wait_for_active_shards: z
          .union([
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string().regex(/^[+-]?\d+$/),
              ])
              .meta({ description: 'The number of active shards to wait for.' }),
            z
              .union([
                z.literal('all').meta({ description: 'Wait for all shards to be active.' }),
                z.preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .null()
                    .meta({
                      description:
                        'null represents the default value (which defaults to one shard copy).',
                    }),
                ),
              ])
              .meta({ description: 'Determines how many shards to wait for.' }),
          ])
          .meta({
            description:
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
    validator('param', z.object({ index: CommonIndexNameSchema })),
    validator(
      'query',
      z.object({
        _source: z
          .union([
            z.stringbool(),
            z
              .union([
                CommonFieldSchema,
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(CommonFieldSchema),
                ),
              ])
              .meta({
                description:
                  'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
              }),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
          })
          .exactOptional(),
        _source_excludes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        _source_includes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        index: CommonIndexNameSchema.exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: z
          .union([
            z
              .stringbool()
              .meta({ description: 'Whether to refresh the affected shards immediately.' }),
            z.literal('false').meta({ description: 'Do not refresh the affected shards.' }),
            z.literal('true').meta({ description: 'Refresh the affected shards immediately.' }),
            z
              .literal('wait_for')
              .meta({ description: 'Wait for the changes to become visible before replying.' }),
          ])
          .exactOptional(),
        require_alias: z.stringbool().default(false).exactOptional(),
        routing: CommonRoutingSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        type: z
          .string()
          .meta({ description: "Default document type for items which don't provide one." })
          .exactOptional(),
        wait_for_active_shards: z
          .union([
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string().regex(/^[+-]?\d+$/),
              ])
              .meta({ description: 'The number of active shards to wait for.' }),
            z
              .union([
                z.literal('all').meta({ description: 'Wait for all shards to be active.' }),
                z.preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .null()
                    .meta({
                      description:
                        'null represents the default value (which defaults to one shard copy).',
                    }),
                ),
              ])
              .meta({ description: 'Determines how many shards to wait for.' }),
          ])
          .meta({
            description:
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
    validator('param', z.object({ index: CommonIndexNameSchema })),
    validator(
      'query',
      z.object({
        _source: z
          .union([
            z.stringbool(),
            z
              .union([
                CommonFieldSchema,
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(CommonFieldSchema),
                ),
              ])
              .meta({
                description:
                  'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
              }),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
          })
          .exactOptional(),
        _source_excludes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        _source_includes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        batch_interval: CommonDurationSchema.exactOptional(),
        batch_size: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The size of a batch operation.' })
          .exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: z
          .union([
            z
              .stringbool()
              .meta({ description: 'Whether to refresh the affected shards immediately.' }),
            z.literal('false').meta({ description: 'Do not refresh the affected shards.' }),
            z.literal('true').meta({ description: 'Refresh the affected shards immediately.' }),
            z
              .literal('wait_for')
              .meta({ description: 'Wait for the changes to become visible before replying.' }),
          ])
          .exactOptional(),
        require_alias: z.stringbool().default(false).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        type: z
          .string()
          .meta({ description: "Default document type for items which don't provide one." })
          .exactOptional(),
        wait_for_active_shards: z
          .union([
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string().regex(/^[+-]?\d+$/),
              ])
              .meta({ description: 'The number of active shards to wait for.' }),
            z
              .union([
                z.literal('all').meta({ description: 'Wait for all shards to be active.' }),
                z.preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .null()
                    .meta({
                      description:
                        'null represents the default value (which defaults to one shard copy).',
                    }),
                ),
              ])
              .meta({ description: 'Determines how many shards to wait for.' }),
          ])
          .meta({
            description:
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
    validator('param', z.object({ index: CommonIndexNameSchema })),
    validator(
      'query',
      z.object({
        _source: z
          .union([
            z.stringbool(),
            z
              .union([
                CommonFieldSchema,
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(CommonFieldSchema),
                ),
              ])
              .meta({
                description:
                  'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
              }),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
          })
          .exactOptional(),
        _source_excludes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        _source_includes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        batch_interval: CommonDurationSchema.exactOptional(),
        batch_size: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The size of a batch operation.' })
          .exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: z
          .union([
            z
              .stringbool()
              .meta({ description: 'Whether to refresh the affected shards immediately.' }),
            z.literal('false').meta({ description: 'Do not refresh the affected shards.' }),
            z.literal('true').meta({ description: 'Refresh the affected shards immediately.' }),
            z
              .literal('wait_for')
              .meta({ description: 'Wait for the changes to become visible before replying.' }),
          ])
          .exactOptional(),
        require_alias: z.stringbool().default(false).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        type: z
          .string()
          .meta({ description: "Default document type for items which don't provide one." })
          .exactOptional(),
        wait_for_active_shards: z
          .union([
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string().regex(/^[+-]?\d+$/),
              ])
              .meta({ description: 'The number of active shards to wait for.' }),
            z
              .union([
                z.literal('all').meta({ description: 'Wait for all shards to be active.' }),
                z.preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .null()
                    .meta({
                      description:
                        'null represents the default value (which defaults to one shard copy).',
                    }),
                ),
              ])
              .meta({ description: 'Determines how many shards to wait for.' }),
          ])
          .meta({
            description:
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        fielddata: z.stringbool().exactOptional(),
        fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        file: z.stringbool().default(false).exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        index: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
          })
          .exactOptional(),
        query: z.stringbool().exactOptional(),
        request: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
    validator('param', z.object({ index: CommonIndexNameSchema, target: CommonNameSchema })),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        task_execution_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: z
          .union([
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string().regex(/^[+-]?\d+$/),
              ])
              .meta({ description: 'The number of active shards to wait for.' }),
            z
              .union([
                z.literal('all').meta({ description: 'Wait for all shards to be active.' }),
                z.preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .null()
                    .meta({
                      description:
                        'null represents the default value (which defaults to one shard copy).',
                    }),
                ),
              ])
              .meta({ description: 'Determines how many shards to wait for.' }),
          ])
          .meta({
            description:
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
          })
          .exactOptional(),
        wait_for_completion: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'Should this request wait until the operation has completed before returning.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          aliases: z
            .record(z.string(), IndicesCommonAliasSchema)
            .meta({ description: 'Aliases for the resulting index.' })
            .exactOptional(),
          settings: z
            .any()
            .meta({ description: 'Configuration options for the target index.' })
            .exactOptional(),
        })
        .meta({ description: 'The configuration for the target index (`settings` and `aliases`)' }),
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
    validator('param', z.object({ index: CommonIndexNameSchema, target: CommonNameSchema })),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        task_execution_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: z
          .union([
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string().regex(/^[+-]?\d+$/),
              ])
              .meta({ description: 'The number of active shards to wait for.' }),
            z
              .union([
                z.literal('all').meta({ description: 'Wait for all shards to be active.' }),
                z.preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .null()
                    .meta({
                      description:
                        'null represents the default value (which defaults to one shard copy).',
                    }),
                ),
              ])
              .meta({ description: 'Determines how many shards to wait for.' }),
          ])
          .meta({
            description:
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
          })
          .exactOptional(),
        wait_for_completion: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'Should this request wait until the operation has completed before returning.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          aliases: z
            .record(z.string(), IndicesCommonAliasSchema)
            .meta({ description: 'Aliases for the resulting index.' })
            .exactOptional(),
          settings: z
            .any()
            .meta({ description: 'Configuration options for the target index.' })
            .exactOptional(),
        })
        .meta({ description: 'The configuration for the target index (`settings` and `aliases`)' }),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: z
          .union([
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string().regex(/^[+-]?\d+$/),
              ])
              .meta({ description: 'The number of active shards to wait for.' }),
            z
              .union([
                z.literal('all').meta({ description: 'Wait for all shards to be active.' }),
                z.preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .null()
                    .meta({
                      description:
                        'null represents the default value (which defaults to one shard copy).',
                    }),
                ),
              ])
              .meta({ description: 'Determines how many shards to wait for.' }),
          ])
          .meta({
            description:
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        ignore_throttled: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        lenient: z.stringbool().exactOptional(),
        min_score: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        preference: z.string().default('random').exactOptional(),
        q: z.string().exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        terminate_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({ query: CommonQueryDslQueryContainerSchema.exactOptional() })
        .meta({
          description: 'Query to restrict the results specified with the Query DSL (optional)',
        }),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        ignore_throttled: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        lenient: z.stringbool().exactOptional(),
        min_score: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        preference: z.string().default('random').exactOptional(),
        q: z.string().exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        terminate_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({ query: CommonQueryDslQueryContainerSchema.exactOptional() })
        .meta({
          description: 'Query to restrict the results specified with the Query DSL (optional)',
        }),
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
    validator('param', z.object({ id: CommonIdSchema, index: CommonIndexNameSchema })),
    validator(
      'query',
      z.object({
        pipeline: z.string().exactOptional(),
        refresh: z
          .union([
            z
              .stringbool()
              .meta({ description: 'Whether to refresh the affected shards immediately.' }),
            z.literal('false').meta({ description: 'Do not refresh the affected shards.' }),
            z.literal('true').meta({ description: 'Refresh the affected shards immediately.' }),
            z
              .literal('wait_for')
              .meta({ description: 'Wait for the changes to become visible before replying.' }),
          ])
          .exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        version: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        version_type: z
          .union([
            z
              .literal('external')
              .meta({
                description: 'The version number must be greater than the current version.',
              }),
            z
              .literal('external_gte')
              .meta({
                description:
                  'The version number must be greater than or equal to the current version.',
              }),
            z
              .literal('internal')
              .meta({ description: 'The version number is managed internally by OpenSearch.' }),
          ])
          .exactOptional(),
        wait_for_active_shards: z
          .union([
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string().regex(/^[+-]?\d+$/),
              ])
              .meta({ description: 'The number of active shards to wait for.' }),
            z
              .union([
                z.literal('all').meta({ description: 'Wait for all shards to be active.' }),
                z.preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .null()
                    .meta({
                      description:
                        'null represents the default value (which defaults to one shard copy).',
                    }),
                ),
              ])
              .meta({ description: 'Determines how many shards to wait for.' }),
          ])
          .meta({
            description:
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator('json', z.object({}).meta({ description: 'The document' })),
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
    validator('param', z.object({ id: CommonIdSchema, index: CommonIndexNameSchema })),
    validator(
      'query',
      z.object({
        pipeline: z.string().exactOptional(),
        refresh: z
          .union([
            z
              .stringbool()
              .meta({ description: 'Whether to refresh the affected shards immediately.' }),
            z.literal('false').meta({ description: 'Do not refresh the affected shards.' }),
            z.literal('true').meta({ description: 'Refresh the affected shards immediately.' }),
            z
              .literal('wait_for')
              .meta({ description: 'Wait for the changes to become visible before replying.' }),
          ])
          .exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        version: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        version_type: z
          .union([
            z
              .literal('external')
              .meta({
                description: 'The version number must be greater than the current version.',
              }),
            z
              .literal('external_gte')
              .meta({
                description:
                  'The version number must be greater than or equal to the current version.',
              }),
            z
              .literal('internal')
              .meta({ description: 'The version number is managed internally by OpenSearch.' }),
          ])
          .exactOptional(),
        wait_for_active_shards: z
          .union([
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string().regex(/^[+-]?\d+$/),
              ])
              .meta({ description: 'The number of active shards to wait for.' }),
            z
              .union([
                z.literal('all').meta({ description: 'Wait for all shards to be active.' }),
                z.preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .null()
                    .meta({
                      description:
                        'null represents the default value (which defaults to one shard copy).',
                    }),
                ),
              ])
              .meta({ description: 'Determines how many shards to wait for.' }),
          ])
          .meta({
            description:
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator('json', z.object({}).meta({ description: 'The document' })),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        _source: z
          .union([
            z.stringbool(),
            z
              .union([
                CommonFieldSchema,
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(CommonFieldSchema),
                ),
              ])
              .meta({
                description:
                  'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
              }),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
          })
          .exactOptional(),
        _source_excludes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'List of fields to exclude from the returned `_source` field.' })
          .exactOptional(),
        _source_includes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'List of fields to extract and return from the `_source` field.' })
          .exactOptional(),
        allow_no_indices: z.stringbool().exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        conflicts: z
          .union([
            z.literal('abort').meta({ description: 'Abort the operation on version conflicts.' }),
            z
              .literal('proceed')
              .meta({ description: 'Proceed with the operation on version conflicts.' }),
          ])
          .exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        lenient: z.stringbool().exactOptional(),
        max_docs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        preference: z.string().default('random').exactOptional(),
        q: z.string().exactOptional(),
        refresh: z
          .union([
            z
              .stringbool()
              .meta({ description: 'Whether to refresh the affected shards immediately.' }),
            z.literal('false').meta({ description: 'Do not refresh the affected shards.' }),
            z.literal('true').meta({ description: 'Refresh the affected shards immediately.' }),
            z
              .literal('wait_for')
              .meta({ description: 'Wait for the changes to become visible before replying.' }),
          ])
          .exactOptional(),
        request_cache: z.stringbool().exactOptional(),
        requests_per_second: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .default(0)
          .exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        scroll: CommonDurationSchema.exactOptional(),
        scroll_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        search_timeout: CommonDurationSchema.exactOptional(),
        search_type: z
          .union([
            z
              .literal('dfs_query_then_fetch')
              .meta({
                description:
                  'Documents are scored using global term and document frequencies across all shards. This is usually slower but more accurate.',
              }),
            z
              .literal('query_then_fetch')
              .meta({
                description:
                  'Documents are scored using local term and document frequencies for the shard. This is usually faster but less accurate.',
              }),
          ])
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Deprecated, use `max_docs` instead.' })
          .exactOptional(),
        slices: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'The number of slices to use.' }),
            z
              .union([
                z
                  .literal('auto')
                  .meta({ description: 'Automatically determine the number of slices.' }),
              ])
              .meta({ description: 'The method to calculate the number of slices.' }),
          ])
          .meta({ description: 'The slice configuration used to parallelize a process.' })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        stats: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        terminate_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        version: z.stringbool().exactOptional(),
        wait_for_active_shards: z
          .union([
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string().regex(/^[+-]?\d+$/),
              ])
              .meta({ description: 'The number of active shards to wait for.' }),
            z
              .union([
                z.literal('all').meta({ description: 'Wait for all shards to be active.' }),
                z.preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .null()
                    .meta({
                      description:
                        'null represents the default value (which defaults to one shard copy).',
                    }),
                ),
              ])
              .meta({ description: 'Determines how many shards to wait for.' }),
          ])
          .meta({
            description:
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
          })
          .exactOptional(),
        wait_for_completion: z.stringbool().default(true).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          max_docs: z
            .int32()
            .meta({ description: 'The maximum number of documents to delete.' })
            .exactOptional(),
          query: CommonQueryDslQueryContainerSchema.exactOptional(),
          slice: CommonSlicedScrollSchema.exactOptional(),
        })
        .meta({ description: 'The search definition using the Query DSL' }),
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
    validator('param', z.object({ index: CommonIndexNameSchema })),
    validator(
      'query',
      z.object({
        if_primary_term: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        if_seq_no: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The sequence number of the document.' })
          .exactOptional(),
        op_type: z
          .union([
            z.literal('create').meta({ description: 'Create a new document.' }),
            z
              .literal('index')
              .meta({ description: 'Create a new document or replace an existing one.' }),
          ])
          .exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: z
          .union([
            z
              .stringbool()
              .meta({ description: 'Whether to refresh the affected shards immediately.' }),
            z.literal('false').meta({ description: 'Do not refresh the affected shards.' }),
            z.literal('true').meta({ description: 'Refresh the affected shards immediately.' }),
            z
              .literal('wait_for')
              .meta({ description: 'Wait for the changes to become visible before replying.' }),
          ])
          .exactOptional(),
        require_alias: z.stringbool().default(false).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        version: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        version_type: z
          .union([
            z
              .literal('external')
              .meta({
                description: 'The version number must be greater than the current version.',
              }),
            z
              .literal('external_gte')
              .meta({
                description:
                  'The version number must be greater than or equal to the current version.',
              }),
            z
              .literal('internal')
              .meta({ description: 'The version number is managed internally by OpenSearch.' }),
          ])
          .exactOptional(),
        wait_for_active_shards: z
          .union([
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string().regex(/^[+-]?\d+$/),
              ])
              .meta({ description: 'The number of active shards to wait for.' }),
            z
              .union([
                z.literal('all').meta({ description: 'Wait for all shards to be active.' }),
                z.preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .null()
                    .meta({
                      description:
                        'null represents the default value (which defaults to one shard copy).',
                    }),
                ),
              ])
              .meta({ description: 'Determines how many shards to wait for.' }),
          ])
          .meta({
            description:
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator('json', z.object({}).meta({ description: 'The document' })),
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
    validator('param', z.object({ id: CommonIdSchema, index: CommonIndexNameSchema })),
    validator(
      'query',
      z.object({
        _source: z
          .union([
            z.stringbool(),
            z
              .union([
                CommonFieldSchema,
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(CommonFieldSchema),
                ),
              ])
              .meta({
                description:
                  'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
              }),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
          })
          .exactOptional(),
        _source_excludes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        _source_includes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        preference: z.string().default('random').exactOptional(),
        realtime: z.stringbool().exactOptional(),
        refresh: z
          .union([
            z
              .stringbool()
              .meta({ description: 'Whether to refresh the affected shards immediately.' }),
            z.literal('false').meta({ description: 'Do not refresh the affected shards.' }),
            z.literal('true').meta({ description: 'Refresh the affected shards immediately.' }),
            z
              .literal('wait_for')
              .meta({ description: 'Wait for the changes to become visible before replying.' }),
          ])
          .exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        stored_fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        version: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        version_type: z
          .union([
            z
              .literal('external')
              .meta({
                description: 'The version number must be greater than the current version.',
              }),
            z
              .literal('external_gte')
              .meta({
                description:
                  'The version number must be greater than or equal to the current version.',
              }),
            z
              .literal('internal')
              .meta({ description: 'The version number is managed internally by OpenSearch.' }),
          ])
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
    validator('param', z.object({ id: CommonIdSchema, index: CommonIndexNameSchema })),
    validator(
      'query',
      z.object({
        if_primary_term: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        if_seq_no: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The sequence number of the document.' })
          .exactOptional(),
        op_type: z
          .union([
            z.literal('create').meta({ description: 'Create a new document.' }),
            z
              .literal('index')
              .meta({ description: 'Create a new document or replace an existing one.' }),
          ])
          .exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: z
          .union([
            z
              .stringbool()
              .meta({ description: 'Whether to refresh the affected shards immediately.' }),
            z.literal('false').meta({ description: 'Do not refresh the affected shards.' }),
            z.literal('true').meta({ description: 'Refresh the affected shards immediately.' }),
            z
              .literal('wait_for')
              .meta({ description: 'Wait for the changes to become visible before replying.' }),
          ])
          .exactOptional(),
        require_alias: z.stringbool().default(false).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        version: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        version_type: z
          .union([
            z
              .literal('external')
              .meta({
                description: 'The version number must be greater than the current version.',
              }),
            z
              .literal('external_gte')
              .meta({
                description:
                  'The version number must be greater than or equal to the current version.',
              }),
            z
              .literal('internal')
              .meta({ description: 'The version number is managed internally by OpenSearch.' }),
          ])
          .exactOptional(),
        wait_for_active_shards: z
          .union([
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string().regex(/^[+-]?\d+$/),
              ])
              .meta({ description: 'The number of active shards to wait for.' }),
            z
              .union([
                z.literal('all').meta({ description: 'Wait for all shards to be active.' }),
                z.preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .null()
                    .meta({
                      description:
                        'null represents the default value (which defaults to one shard copy).',
                    }),
                ),
              ])
              .meta({ description: 'Determines how many shards to wait for.' }),
          ])
          .meta({
            description:
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator('json', z.object({}).meta({ description: 'The document' })),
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
    validator('param', z.object({ id: CommonIdSchema, index: CommonIndexNameSchema })),
    validator(
      'query',
      z.object({
        if_primary_term: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        if_seq_no: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The sequence number of the document.' })
          .exactOptional(),
        op_type: z
          .union([
            z.literal('create').meta({ description: 'Create a new document.' }),
            z
              .literal('index')
              .meta({ description: 'Create a new document or replace an existing one.' }),
          ])
          .exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: z
          .union([
            z
              .stringbool()
              .meta({ description: 'Whether to refresh the affected shards immediately.' }),
            z.literal('false').meta({ description: 'Do not refresh the affected shards.' }),
            z.literal('true').meta({ description: 'Refresh the affected shards immediately.' }),
            z
              .literal('wait_for')
              .meta({ description: 'Wait for the changes to become visible before replying.' }),
          ])
          .exactOptional(),
        require_alias: z.stringbool().default(false).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        version: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        version_type: z
          .union([
            z
              .literal('external')
              .meta({
                description: 'The version number must be greater than the current version.',
              }),
            z
              .literal('external_gte')
              .meta({
                description:
                  'The version number must be greater than or equal to the current version.',
              }),
            z
              .literal('internal')
              .meta({ description: 'The version number is managed internally by OpenSearch.' }),
          ])
          .exactOptional(),
        wait_for_active_shards: z
          .union([
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string().regex(/^[+-]?\d+$/),
              ])
              .meta({ description: 'The number of active shards to wait for.' }),
            z
              .union([
                z.literal('all').meta({ description: 'Wait for all shards to be active.' }),
                z.preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .null()
                    .meta({
                      description:
                        'null represents the default value (which defaults to one shard copy).',
                    }),
                ),
              ])
              .meta({ description: 'Determines how many shards to wait for.' }),
          ])
          .meta({
            description:
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator('json', z.object({}).meta({ description: 'The document' })),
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
    validator('param', z.object({ id: CommonIdSchema, index: CommonIndexNameSchema })),
    validator(
      'query',
      z.object({
        if_primary_term: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        if_seq_no: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The sequence number of the document.' })
          .exactOptional(),
        refresh: z
          .union([
            z
              .stringbool()
              .meta({ description: 'Whether to refresh the affected shards immediately.' }),
            z.literal('false').meta({ description: 'Do not refresh the affected shards.' }),
            z.literal('true').meta({ description: 'Refresh the affected shards immediately.' }),
            z
              .literal('wait_for')
              .meta({ description: 'Wait for the changes to become visible before replying.' }),
          ])
          .exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        version: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        version_type: z
          .union([
            z
              .literal('external')
              .meta({
                description: 'The version number must be greater than the current version.',
              }),
            z
              .literal('external_gte')
              .meta({
                description:
                  'The version number must be greater than or equal to the current version.',
              }),
            z
              .literal('internal')
              .meta({ description: 'The version number is managed internally by OpenSearch.' }),
          ])
          .exactOptional(),
        wait_for_active_shards: z
          .union([
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string().regex(/^[+-]?\d+$/),
              ])
              .meta({ description: 'The number of active shards to wait for.' }),
            z
              .union([
                z.literal('all').meta({ description: 'Wait for all shards to be active.' }),
                z.preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .null()
                    .meta({
                      description:
                        'null represents the default value (which defaults to one shard copy).',
                    }),
                ),
              ])
              .meta({ description: 'Determines how many shards to wait for.' }),
          ])
          .meta({
            description:
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
    validator('param', z.object({ id: CommonIdSchema, index: CommonIndexNameSchema })),
    validator(
      'query',
      z.object({
        _source: z
          .union([
            z.stringbool(),
            z
              .union([
                CommonFieldSchema,
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(CommonFieldSchema),
                ),
              ])
              .meta({
                description:
                  'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
              }),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
          })
          .exactOptional(),
        _source_excludes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        _source_includes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        preference: z.string().default('random').exactOptional(),
        realtime: z.stringbool().exactOptional(),
        refresh: z
          .union([
            z
              .stringbool()
              .meta({ description: 'Whether to refresh the affected shards immediately.' }),
            z.literal('false').meta({ description: 'Do not refresh the affected shards.' }),
            z.literal('true').meta({ description: 'Refresh the affected shards immediately.' }),
            z
              .literal('wait_for')
              .meta({ description: 'Wait for the changes to become visible before replying.' }),
          ])
          .exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        stored_fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        version: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        version_type: z
          .union([
            z
              .literal('external')
              .meta({
                description: 'The version number must be greater than the current version.',
              }),
            z
              .literal('external_gte')
              .meta({
                description:
                  'The version number must be greater than or equal to the current version.',
              }),
            z
              .literal('internal')
              .meta({ description: 'The version number is managed internally by OpenSearch.' }),
          ])
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
    validator('param', z.object({ id: CommonIdSchema, index: CommonIndexNameSchema })),
    validator(
      'query',
      z.object({
        _source: z
          .union([
            z.stringbool(),
            z
              .union([
                CommonFieldSchema,
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(CommonFieldSchema),
                ),
              ])
              .meta({
                description:
                  'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
              }),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
          })
          .exactOptional(),
        _source_excludes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        _source_includes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().default('_all').exactOptional(),
        lenient: z.stringbool().exactOptional(),
        preference: z.string().default('random').exactOptional(),
        q: z.string().exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        stored_fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({ query: CommonQueryDslQueryContainerSchema.exactOptional() })
        .meta({ description: 'The query definition using the Query DSL' }),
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
    validator('param', z.object({ id: CommonIdSchema, index: CommonIndexNameSchema })),
    validator(
      'query',
      z.object({
        _source: z
          .union([
            z.stringbool(),
            z
              .union([
                CommonFieldSchema,
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(CommonFieldSchema),
                ),
              ])
              .meta({
                description:
                  'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
              }),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
          })
          .exactOptional(),
        _source_excludes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        _source_includes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().default('_all').exactOptional(),
        lenient: z.stringbool().exactOptional(),
        preference: z.string().default('random').exactOptional(),
        q: z.string().exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        stored_fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({ query: CommonQueryDslQueryContainerSchema.exactOptional() })
        .meta({ description: 'The query definition using the Query DSL' }),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        include_unmapped: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          fields: CommonFieldsSchema.exactOptional(),
          index_filter: CommonQueryDslQueryContainerSchema.exactOptional(),
        })
        .meta({ description: 'An index filter specified with the Query DSL' }),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        include_unmapped: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          fields: CommonFieldsSchema.exactOptional(),
          index_filter: CommonQueryDslQueryContainerSchema.exactOptional(),
        })
        .meta({ description: 'An index filter specified with the Query DSL' }),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        force: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        wait_if_ongoing: z.stringbool().default(true).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        force: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        wait_if_ongoing: z.stringbool().default(true).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        flush: z.stringbool().default(true).exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        max_num_segments: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        only_expunge_deletes: z.stringbool().exactOptional(),
        primary_only: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Specify whether the operation should only perform on primary shards. Defaults to false.',
          })
          .exactOptional(),
        wait_for_completion: z.stringbool().default(true).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          })
          .exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        write_index_only: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          date_detection: z
            .boolean()
            .meta({ description: 'Controls whether dynamic date detection is enabled.' })
            .exactOptional(),
          dynamic: CommonMappingDynamicMappingSchema.exactOptional(),
          dynamic_date_formats: z
            .array(z.string())
            .meta({
              description:
                'If date detection is enabled then new string fields are checked\nagainst `dynamic_date_formats` and if the value matches then\na new date field is added instead of string.',
            })
            .exactOptional(),
          dynamic_templates: z
            .xor([
              z.record(z.string(), CommonMappingDynamicTemplateSchema),
              z.array(z.record(z.string(), CommonMappingDynamicTemplateSchema)),
            ])
            .meta({ description: 'Specify dynamic templates for the mapping.' })
            .exactOptional(),
          _field_names: CommonMappingFieldNamesFieldSchema.exactOptional(),
          _meta: CommonMetadataSchema.exactOptional(),
          numeric_detection: z
            .boolean()
            .meta({
              description: 'Automatically map strings into numeric data types for all fields.',
            })
            .exactOptional(),
          properties: z
            .record(z.string(), CommonMappingPropertySchema)
            .meta({
              description:
                'Mapping for a field. For new fields, this mapping can include:\n\n- Field name\n- Field data type\n- Mapping parameters',
            })
            .exactOptional(),
          _routing: CommonMappingRoutingFieldSchema.exactOptional(),
          _source: CommonMappingSourceFieldSchema.exactOptional(),
        })
        .meta({ description: 'The mapping definition' }),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        write_index_only: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          date_detection: z
            .boolean()
            .meta({ description: 'Controls whether dynamic date detection is enabled.' })
            .exactOptional(),
          dynamic: CommonMappingDynamicMappingSchema.exactOptional(),
          dynamic_date_formats: z
            .array(z.string())
            .meta({
              description:
                'If date detection is enabled then new string fields are checked\nagainst `dynamic_date_formats` and if the value matches then\na new date field is added instead of string.',
            })
            .exactOptional(),
          dynamic_templates: z
            .xor([
              z.record(z.string(), CommonMappingDynamicTemplateSchema),
              z.array(z.record(z.string(), CommonMappingDynamicTemplateSchema)),
            ])
            .meta({ description: 'Specify dynamic templates for the mapping.' })
            .exactOptional(),
          _field_names: CommonMappingFieldNamesFieldSchema.exactOptional(),
          _meta: CommonMetadataSchema.exactOptional(),
          numeric_detection: z
            .boolean()
            .meta({
              description: 'Automatically map strings into numeric data types for all fields.',
            })
            .exactOptional(),
          properties: z
            .record(z.string(), CommonMappingPropertySchema)
            .meta({
              description:
                'Mapping for a field. For new fields, this mapping can include:\n\n- Field name\n- Field data type\n- Mapping parameters',
            })
            .exactOptional(),
          _routing: CommonMappingRoutingFieldSchema.exactOptional(),
          _source: CommonMappingSourceFieldSchema.exactOptional(),
        })
        .meta({ description: 'The mapping definition' }),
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
      z.object({
        fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          }),
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        include_defaults: z.stringbool().exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
    validator('param', z.object({ index: CommonIndexNameSchema })),
    validator(
      'query',
      z.object({
        _source: z
          .union([
            z.stringbool(),
            z
              .union([
                CommonFieldSchema,
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(CommonFieldSchema),
                ),
              ])
              .meta({
                description:
                  'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
              }),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
          })
          .exactOptional(),
        _source_excludes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        _source_includes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        preference: z.string().default('random').exactOptional(),
        realtime: z.stringbool().exactOptional(),
        refresh: z
          .union([
            z
              .stringbool()
              .meta({ description: 'Whether to refresh the affected shards immediately.' }),
            z.literal('false').meta({ description: 'Do not refresh the affected shards.' }),
            z.literal('true').meta({ description: 'Refresh the affected shards immediately.' }),
            z
              .literal('wait_for')
              .meta({ description: 'Wait for the changes to become visible before replying.' }),
          ])
          .exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        stored_fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          docs: z
            .array(CoreMgetOperationSchema)
            .meta({
              description:
                'The documents you want to retrieve. Required if no index is specified in the request URI.',
            })
            .exactOptional(),
          ids: CommonIdsSchema.exactOptional(),
        })
        .meta({
          description:
            'Document identifiers; can be either `docs` (containing full document information) or `ids` (when index is provided in the URL.',
        }),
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
    validator('param', z.object({ index: CommonIndexNameSchema })),
    validator(
      'query',
      z.object({
        _source: z
          .union([
            z.stringbool(),
            z
              .union([
                CommonFieldSchema,
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(CommonFieldSchema),
                ),
              ])
              .meta({
                description:
                  'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
              }),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
          })
          .exactOptional(),
        _source_excludes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        _source_includes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        preference: z.string().default('random').exactOptional(),
        realtime: z.stringbool().exactOptional(),
        refresh: z
          .union([
            z
              .stringbool()
              .meta({ description: 'Whether to refresh the affected shards immediately.' }),
            z.literal('false').meta({ description: 'Do not refresh the affected shards.' }),
            z.literal('true').meta({ description: 'Refresh the affected shards immediately.' }),
            z
              .literal('wait_for')
              .meta({ description: 'Wait for the changes to become visible before replying.' }),
          ])
          .exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        stored_fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          docs: z
            .array(CoreMgetOperationSchema)
            .meta({
              description:
                'The documents you want to retrieve. Required if no index is specified in the request URI.',
            })
            .exactOptional(),
          ids: CommonIdsSchema.exactOptional(),
        })
        .meta({
          description:
            'Document identifiers; can be either `docs` (containing full document information) or `ids` (when index is provided in the URL.',
        }),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_partial_results: z.stringbool().default(true).exactOptional(),
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        max_concurrent_searches: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max_concurrent_shard_requests: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(5)
          .exactOptional(),
        pre_filter_shard_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        search_type: z
          .union([
            z
              .literal('dfs_query_then_fetch')
              .meta({
                description:
                  'Documents are scored using global term and document frequencies across all shards. This is usually slower but more accurate.',
              }),
            z
              .literal('query_then_fetch')
              .meta({
                description:
                  'Documents are scored using local term and document frequencies for the shard. This is usually faster but less accurate.',
              }),
          ])
          .exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_partial_results: z.stringbool().default(true).exactOptional(),
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        max_concurrent_searches: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max_concurrent_shard_requests: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(5)
          .exactOptional(),
        pre_filter_shard_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        search_type: z
          .union([
            z
              .literal('dfs_query_then_fetch')
              .meta({
                description:
                  'Documents are scored using global term and document frequencies across all shards. This is usually slower but more accurate.',
              }),
            z
              .literal('query_then_fetch')
              .meta({
                description:
                  'Documents are scored using local term and document frequencies for the shard. This is usually faster but less accurate.',
              }),
          ])
          .exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        max_concurrent_searches: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        search_type: z
          .union([
            z
              .literal('dfs_query_then_fetch')
              .meta({
                description:
                  'Documents are scored using global term and document frequencies across all shards. This is usually slower but more accurate.',
              }),
            z
              .literal('query_then_fetch')
              .meta({
                description:
                  'Documents are scored using local term and document frequencies for the shard. This is usually faster but less accurate.',
              }),
          ])
          .exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        max_concurrent_searches: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        search_type: z
          .union([
            z
              .literal('dfs_query_then_fetch')
              .meta({
                description:
                  'Documents are scored using global term and document frequencies across all shards. This is usually slower but more accurate.',
              }),
            z
              .literal('query_then_fetch')
              .meta({
                description:
                  'Documents are scored using local term and document frequencies for the shard. This is usually faster but less accurate.',
              }),
          ])
          .exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
    validator('param', z.object({ index: CommonIndexNameSchema })),
    validator(
      'query',
      z.object({
        field_statistics: z.stringbool().default(true).exactOptional(),
        fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CommonIdSchema),
          )
          .exactOptional(),
        offsets: z.stringbool().default(true).exactOptional(),
        payloads: z.stringbool().default(true).exactOptional(),
        positions: z.stringbool().default(true).exactOptional(),
        preference: z.string().exactOptional(),
        realtime: z.stringbool().default(true).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        term_statistics: z.stringbool().default(false).exactOptional(),
        version: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        version_type: z
          .union([
            z
              .literal('external')
              .meta({
                description: 'The version number must be greater than the current version.',
              }),
            z
              .literal('external_gte')
              .meta({
                description:
                  'The version number must be greater than or equal to the current version.',
              }),
            z
              .literal('internal')
              .meta({ description: 'The version number is managed internally by OpenSearch.' }),
          ])
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          docs: z
            .array(CoreMtermvectorsOperationSchema)
            .meta({ description: 'Array of existing or artificial documents.' })
            .exactOptional(),
          ids: z
            .array(CommonIdSchema)
            .meta({
              description:
                "Simplified syntax to specify documents by their ID if they're in the same index.",
            })
            .exactOptional(),
        })
        .meta({
          description:
            'Define ids, documents, parameters or a list of parameters per document here. You must at least provide a list of document ids. See documentation.',
        }),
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
    validator('param', z.object({ index: CommonIndexNameSchema })),
    validator(
      'query',
      z.object({
        field_statistics: z.stringbool().default(true).exactOptional(),
        fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CommonIdSchema),
          )
          .exactOptional(),
        offsets: z.stringbool().default(true).exactOptional(),
        payloads: z.stringbool().default(true).exactOptional(),
        positions: z.stringbool().default(true).exactOptional(),
        preference: z.string().exactOptional(),
        realtime: z.stringbool().default(true).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        term_statistics: z.stringbool().default(false).exactOptional(),
        version: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        version_type: z
          .union([
            z
              .literal('external')
              .meta({
                description: 'The version number must be greater than the current version.',
              }),
            z
              .literal('external_gte')
              .meta({
                description:
                  'The version number must be greater than or equal to the current version.',
              }),
            z
              .literal('internal')
              .meta({ description: 'The version number is managed internally by OpenSearch.' }),
          ])
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          docs: z
            .array(CoreMtermvectorsOperationSchema)
            .meta({ description: 'Array of existing or artificial documents.' })
            .exactOptional(),
          ids: z
            .array(CommonIdSchema)
            .meta({
              description:
                "Simplified syntax to specify documents by their ID if they're in the same index.",
            })
            .exactOptional(),
        })
        .meta({
          description:
            'Define ids, documents, parameters or a list of parameters per document here. You must at least provide a list of document ids. See documentation.',
        }),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        task_execution_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: z
          .union([
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string().regex(/^[+-]?\d+$/),
              ])
              .meta({ description: 'The number of active shards to wait for.' }),
            z
              .union([
                z.literal('all').meta({ description: 'Wait for all shards to be active.' }),
                z.preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .null()
                    .meta({
                      description:
                        'null represents the default value (which defaults to one shard copy).',
                    }),
                ),
              ])
              .meta({ description: 'Determines how many shards to wait for.' }),
          ])
          .meta({
            description:
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
          })
          .exactOptional(),
        wait_for_completion: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'Should this request wait until the operation has completed before returning.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        search_type: z
          .union([
            z
              .literal('dfs_query_then_fetch')
              .meta({
                description:
                  'Documents are scored using global term and document frequencies across all shards. This is usually slower but more accurate.',
              }),
            z
              .literal('query_then_fetch')
              .meta({
                description:
                  'Documents are scored using local term and document frequencies for the shard. This is usually faster but less accurate.',
              }),
          ])
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          requests: z
            .array(CoreRankEvalRankEvalRequestItemSchema)
            .meta({
              description:
                'A set of typical search requests, together with their provided ratings.',
            }),
          metric: CoreRankEvalRankEvalMetricSchema.exactOptional(),
        })
        .meta({
          description:
            'The ranking evaluation search definition, including search requests, document ratings and ranking metric definition.',
        }),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        search_type: z
          .union([
            z
              .literal('dfs_query_then_fetch')
              .meta({
                description:
                  'Documents are scored using global term and document frequencies across all shards. This is usually slower but more accurate.',
              }),
            z
              .literal('query_then_fetch')
              .meta({
                description:
                  'Documents are scored using local term and document frequencies for the shard. This is usually faster but less accurate.',
              }),
          ])
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          requests: z
            .array(CoreRankEvalRankEvalRequestItemSchema)
            .meta({
              description:
                'A set of typical search requests, together with their provided ratings.',
            }),
          metric: CoreRankEvalRankEvalMetricSchema.exactOptional(),
        })
        .meta({
          description:
            'The ranking evaluation search definition, including search requests, document ratings and ranking metric definition.',
        }),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        active_only: z.stringbool().default(false).exactOptional(),
        detailed: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        _source: z
          .union([
            z.stringbool(),
            z
              .union([
                CommonFieldSchema,
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(CommonFieldSchema),
                ),
              ])
              .meta({
                description:
                  'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
              }),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
          })
          .exactOptional(),
        _source_excludes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        _source_includes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        allow_no_indices: z.stringbool().exactOptional(),
        allow_partial_search_results: z.stringbool().default(true).exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        batched_reduce_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(512)
          .exactOptional(),
        cancel_after_time_interval: CommonDurationSchema.exactOptional(),
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        docvalue_fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        explain: z.stringbool().exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        ignore_throttled: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        include_named_queries_score: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Indicates whether `hit.matched_queries` should be rendered as a map that includes the name of the matched query associated with its score (true) or as an array containing the name of the matched queries (false)',
          })
          .exactOptional(),
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          })
          .exactOptional(),
        lenient: z.stringbool().exactOptional(),
        max_concurrent_shard_requests: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(5)
          .exactOptional(),
        phase_took: z.stringbool().default(false).exactOptional(),
        pre_filter_shard_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        preference: z.string().default('random').exactOptional(),
        q: z.string().exactOptional(),
        request_cache: z.stringbool().exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        scroll: CommonDurationSchema.exactOptional(),
        search_pipeline: z
          .string()
          .meta({
            description: 'Customizable sequence of processing stages applied to search queries.',
          })
          .exactOptional(),
        search_type: z
          .union([
            z
              .literal('dfs_query_then_fetch')
              .meta({
                description:
                  'Documents are scored using global term and document frequencies across all shards. This is usually slower but more accurate.',
              }),
            z
              .literal('query_then_fetch')
              .meta({
                description:
                  'Documents are scored using local term and document frequencies for the shard. This is usually faster but less accurate.',
              }),
          ])
          .exactOptional(),
        seq_no_primary_term: z.stringbool().exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        sort: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        stats: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        stored_fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        suggest_field: CommonFieldSchema.exactOptional(),
        suggest_mode: CommonSuggestModeSchema.exactOptional(),
        suggest_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        suggest_text: z.string().exactOptional(),
        terminate_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        track_scores: z.stringbool().exactOptional(),
        track_total_hits: z
          .union([
            z.stringbool(),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ])
          .meta({
            description:
              'The number of hits matching the query. When `true`, the exact\nnumber of hits is returned at the cost of some performance. When `false`, the\nresponse does not include the total number of hits matching the query.\nDefault is `10,000` hits.',
          })
          .exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
        verbose_pipeline: z.stringbool().exactOptional(),
        version: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          aggregations: z
            .record(z.string(), CommonAggregationsAggregationContainerSchema)
            .meta({
              description: 'Defines the aggregations that are run as part of the search request.',
            })
            .exactOptional(),
          aggs: z
            .record(z.string(), CommonAggregationsAggregationContainerSchema)
            .meta({
              description: 'Defines the aggregations that are run as part of the search request.',
            })
            .exactOptional(),
          collapse: CoreSearchFieldCollapseSchema.exactOptional(),
          explain: z
            .boolean()
            .meta({
              description:
                'If `true`, returns detailed information about score computation as part of a hit.',
            })
            .exactOptional(),
          ext: z
            .any()
            .meta({
              description: 'Configuration of search extensions defined by OpenSearch plugins.',
            })
            .exactOptional(),
          from: z
            .int32()
            .meta({
              description:
                'Starting document offset.\nNeeds to be non-negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
            })
            .exactOptional(),
          highlight: CoreSearchHighlightSchema.exactOptional(),
          track_total_hits: CoreSearchTrackHitsSchema.exactOptional(),
          indices_boost: z
            .array(z.record(z.string(), z.float32()))
            .meta({ description: 'Boosts the `_score` of documents from specified indexes.' })
            .exactOptional(),
          docvalue_fields: z
            .array(CommonQueryDslFieldAndFormatSchema)
            .meta({
              description:
                'Array of wildcard (`*`) patterns.\nThe request returns doc values for field names matching these patterns in the `hits.fields` property of the response.',
            })
            .exactOptional(),
          min_score: z
            .float32()
            .meta({
              description:
                'Minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in the search results.',
            })
            .exactOptional(),
          post_filter: CommonQueryDslQueryContainerSchema.exactOptional(),
          profile: z
            .boolean()
            .meta({
              description:
                'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
            })
            .exactOptional(),
          search_pipeline: z
            .string()
            .meta({
              description: 'Customizable sequence of processing stages applied to search queries.',
            })
            .exactOptional(),
          verbose_pipeline: z
            .boolean()
            .meta({ description: 'Enables or disables verbose mode for the search pipeline.' })
            .exactOptional(),
          query: CommonQueryDslQueryContainerSchema.exactOptional(),
          rescore: z
            .xor([CoreSearchRescoreSchema, z.array(CoreSearchRescoreSchema)])
            .meta({
              description:
                'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
            })
            .exactOptional(),
          script_fields: z
            .record(z.string(), CommonScriptFieldSchema)
            .meta({
              description: 'Retrieve a script evaluation (based on different fields) for each hit.',
            })
            .exactOptional(),
          search_after: CommonSortResultsSchema.exactOptional(),
          size: z
            .int32()
            .meta({
              description:
                'The number of hits to return.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
            })
            .exactOptional(),
          slice: CommonSlicedScrollSchema.exactOptional(),
          sort: CommonSortSchema.exactOptional(),
          _source: CoreSearchSourceConfigSchema.exactOptional(),
          fields: z
            .array(CommonQueryDslFieldAndFormatSchema)
            .meta({
              description:
                'Array of wildcard (`*`) patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
            })
            .exactOptional(),
          suggest: CoreSearchSuggesterSchema.exactOptional(),
          terminate_after: z
            .int32()
            .meta({
              description:
                'Maximum number of documents to collect for each shard.\nIf a query reaches this limit, OpenSearch terminates the query early.\nOpenSearch collects documents before sorting.\nUse with caution.\nOpenSearch applies this parameter to each shard handling the request.\nWhen possible, let OpenSearch perform early termination automatically.\nAvoid specifying this parameter for requests that target data streams with backing indexes across multiple data tiers.\nIf set to `0` (default), the query does not terminate early.',
            })
            .exactOptional(),
          timeout: z
            .string()
            .meta({
              description:
                'Specifies the period of time to wait for a response from each shard.\nIf no response is received before the timeout expires, the request fails and returns an error.\nDefaults to no timeout.',
            })
            .exactOptional(),
          track_scores: z
            .boolean()
            .meta({
              description:
                'If `true`, calculate and return document scores, even if the scores are not used for sorting.',
            })
            .exactOptional(),
          include_named_queries_score: z
            .boolean()
            .meta({ description: 'Whether to return scores with named queries. Default is false.' })
            .exactOptional(),
          version: z
            .boolean()
            .meta({ description: 'If `true`, returns document version as part of a hit.' })
            .exactOptional(),
          seq_no_primary_term: z
            .boolean()
            .meta({
              description:
                'If `true`, returns sequence number and primary term of the last modification of each hit.',
            })
            .exactOptional(),
          stored_fields: CommonFieldsSchema.exactOptional(),
          pit: CoreSearchPointInTimeReferenceSchema.exactOptional(),
          stats: z
            .array(z.string())
            .meta({
              description:
                'Stats groups to associate with the search.\nEach group maintains a statistics aggregation for its associated searches.\nYou can retrieve these stats using the indexes stats API.',
            })
            .exactOptional(),
          derived: z.record(z.string(), CommonDerivedFieldSchema).exactOptional(),
        })
        .meta({ description: 'The search definition using the Query DSL' }),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        _source: z
          .union([
            z.stringbool(),
            z
              .union([
                CommonFieldSchema,
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(CommonFieldSchema),
                ),
              ])
              .meta({
                description:
                  'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
              }),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
          })
          .exactOptional(),
        _source_excludes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        _source_includes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        allow_no_indices: z.stringbool().exactOptional(),
        allow_partial_search_results: z.stringbool().default(true).exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        batched_reduce_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(512)
          .exactOptional(),
        cancel_after_time_interval: CommonDurationSchema.exactOptional(),
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        docvalue_fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        explain: z.stringbool().exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        ignore_throttled: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        include_named_queries_score: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Indicates whether `hit.matched_queries` should be rendered as a map that includes the name of the matched query associated with its score (true) or as an array containing the name of the matched queries (false)',
          })
          .exactOptional(),
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          })
          .exactOptional(),
        lenient: z.stringbool().exactOptional(),
        max_concurrent_shard_requests: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(5)
          .exactOptional(),
        phase_took: z.stringbool().default(false).exactOptional(),
        pre_filter_shard_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        preference: z.string().default('random').exactOptional(),
        q: z.string().exactOptional(),
        request_cache: z.stringbool().exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        scroll: CommonDurationSchema.exactOptional(),
        search_pipeline: z
          .string()
          .meta({
            description: 'Customizable sequence of processing stages applied to search queries.',
          })
          .exactOptional(),
        search_type: z
          .union([
            z
              .literal('dfs_query_then_fetch')
              .meta({
                description:
                  'Documents are scored using global term and document frequencies across all shards. This is usually slower but more accurate.',
              }),
            z
              .literal('query_then_fetch')
              .meta({
                description:
                  'Documents are scored using local term and document frequencies for the shard. This is usually faster but less accurate.',
              }),
          ])
          .exactOptional(),
        seq_no_primary_term: z.stringbool().exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        sort: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        stats: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        stored_fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        suggest_field: CommonFieldSchema.exactOptional(),
        suggest_mode: CommonSuggestModeSchema.exactOptional(),
        suggest_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        suggest_text: z.string().exactOptional(),
        terminate_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        track_scores: z.stringbool().exactOptional(),
        track_total_hits: z
          .union([
            z.stringbool(),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ])
          .meta({
            description:
              'The number of hits matching the query. When `true`, the exact\nnumber of hits is returned at the cost of some performance. When `false`, the\nresponse does not include the total number of hits matching the query.\nDefault is `10,000` hits.',
          })
          .exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
        verbose_pipeline: z.stringbool().exactOptional(),
        version: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          aggregations: z
            .record(z.string(), CommonAggregationsAggregationContainerSchema)
            .meta({
              description: 'Defines the aggregations that are run as part of the search request.',
            })
            .exactOptional(),
          aggs: z
            .record(z.string(), CommonAggregationsAggregationContainerSchema)
            .meta({
              description: 'Defines the aggregations that are run as part of the search request.',
            })
            .exactOptional(),
          collapse: CoreSearchFieldCollapseSchema.exactOptional(),
          explain: z
            .boolean()
            .meta({
              description:
                'If `true`, returns detailed information about score computation as part of a hit.',
            })
            .exactOptional(),
          ext: z
            .any()
            .meta({
              description: 'Configuration of search extensions defined by OpenSearch plugins.',
            })
            .exactOptional(),
          from: z
            .int32()
            .meta({
              description:
                'Starting document offset.\nNeeds to be non-negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
            })
            .exactOptional(),
          highlight: CoreSearchHighlightSchema.exactOptional(),
          track_total_hits: CoreSearchTrackHitsSchema.exactOptional(),
          indices_boost: z
            .array(z.record(z.string(), z.float32()))
            .meta({ description: 'Boosts the `_score` of documents from specified indexes.' })
            .exactOptional(),
          docvalue_fields: z
            .array(CommonQueryDslFieldAndFormatSchema)
            .meta({
              description:
                'Array of wildcard (`*`) patterns.\nThe request returns doc values for field names matching these patterns in the `hits.fields` property of the response.',
            })
            .exactOptional(),
          min_score: z
            .float32()
            .meta({
              description:
                'Minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in the search results.',
            })
            .exactOptional(),
          post_filter: CommonQueryDslQueryContainerSchema.exactOptional(),
          profile: z
            .boolean()
            .meta({
              description:
                'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
            })
            .exactOptional(),
          search_pipeline: z
            .string()
            .meta({
              description: 'Customizable sequence of processing stages applied to search queries.',
            })
            .exactOptional(),
          verbose_pipeline: z
            .boolean()
            .meta({ description: 'Enables or disables verbose mode for the search pipeline.' })
            .exactOptional(),
          query: CommonQueryDslQueryContainerSchema.exactOptional(),
          rescore: z
            .xor([CoreSearchRescoreSchema, z.array(CoreSearchRescoreSchema)])
            .meta({
              description:
                'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
            })
            .exactOptional(),
          script_fields: z
            .record(z.string(), CommonScriptFieldSchema)
            .meta({
              description: 'Retrieve a script evaluation (based on different fields) for each hit.',
            })
            .exactOptional(),
          search_after: CommonSortResultsSchema.exactOptional(),
          size: z
            .int32()
            .meta({
              description:
                'The number of hits to return.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
            })
            .exactOptional(),
          slice: CommonSlicedScrollSchema.exactOptional(),
          sort: CommonSortSchema.exactOptional(),
          _source: CoreSearchSourceConfigSchema.exactOptional(),
          fields: z
            .array(CommonQueryDslFieldAndFormatSchema)
            .meta({
              description:
                'Array of wildcard (`*`) patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
            })
            .exactOptional(),
          suggest: CoreSearchSuggesterSchema.exactOptional(),
          terminate_after: z
            .int32()
            .meta({
              description:
                'Maximum number of documents to collect for each shard.\nIf a query reaches this limit, OpenSearch terminates the query early.\nOpenSearch collects documents before sorting.\nUse with caution.\nOpenSearch applies this parameter to each shard handling the request.\nWhen possible, let OpenSearch perform early termination automatically.\nAvoid specifying this parameter for requests that target data streams with backing indexes across multiple data tiers.\nIf set to `0` (default), the query does not terminate early.',
            })
            .exactOptional(),
          timeout: z
            .string()
            .meta({
              description:
                'Specifies the period of time to wait for a response from each shard.\nIf no response is received before the timeout expires, the request fails and returns an error.\nDefaults to no timeout.',
            })
            .exactOptional(),
          track_scores: z
            .boolean()
            .meta({
              description:
                'If `true`, calculate and return document scores, even if the scores are not used for sorting.',
            })
            .exactOptional(),
          include_named_queries_score: z
            .boolean()
            .meta({ description: 'Whether to return scores with named queries. Default is false.' })
            .exactOptional(),
          version: z
            .boolean()
            .meta({ description: 'If `true`, returns document version as part of a hit.' })
            .exactOptional(),
          seq_no_primary_term: z
            .boolean()
            .meta({
              description:
                'If `true`, returns sequence number and primary term of the last modification of each hit.',
            })
            .exactOptional(),
          stored_fields: CommonFieldsSchema.exactOptional(),
          pit: CoreSearchPointInTimeReferenceSchema.exactOptional(),
          stats: z
            .array(z.string())
            .meta({
              description:
                'Stats groups to associate with the search.\nEach group maintains a statistics aggregation for its associated searches.\nYou can retrieve these stats using the indexes stats API.',
            })
            .exactOptional(),
          derived: z.record(z.string(), CommonDerivedFieldSchema).exactOptional(),
        })
        .meta({ description: 'The search definition using the Query DSL' }),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        preference: z.string().default('random').exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator('json', z.object({ slice: CommonSlicedScrollSchema.exactOptional() })),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        preference: z.string().default('random').exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator('json', z.object({ slice: CommonSlicedScrollSchema.exactOptional() })),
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
      z.object({
        index: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_partial_pit_creation: z
          .stringbool()
          .meta({ description: 'Allow if point in time can be created with partial failures.' })
          .exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        keep_alive: CommonDurationSchema.exactOptional(),
        preference: z
          .string()
          .default('random')
          .meta({ description: 'Specify the node or shard the operation should be performed on.' })
          .exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        explain: z.stringbool().exactOptional(),
        ignore_throttled: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        phase_took: z.stringbool().default(false).exactOptional(),
        preference: z.string().default('random').exactOptional(),
        profile: z.stringbool().exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        scroll: CommonDurationSchema.exactOptional(),
        search_pipeline: z
          .string()
          .meta({
            description: 'Customizable sequence of processing stages applied to search queries.',
          })
          .exactOptional(),
        search_type: z
          .union([
            z
              .literal('dfs_query_then_fetch')
              .meta({
                description:
                  'Documents are scored using global term and document frequencies across all shards. This is usually slower but more accurate.',
              }),
            z
              .literal('query_then_fetch')
              .meta({
                description:
                  'Documents are scored using local term and document frequencies for the shard. This is usually faster but less accurate.',
              }),
          ])
          .exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          explain: z
            .boolean()
            .meta({
              description:
                'If `true`, returns detailed information about score calculation as part of each hit.',
            })
            .exactOptional(),
          id: CommonIdSchema.exactOptional(),
          params: z
            .any()
            .meta({
              description:
                'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
            })
            .exactOptional(),
          profile: z
            .boolean()
            .meta({ description: 'If `true`, the query execution is profiled.' })
            .exactOptional(),
          source: z
            .string()
            .meta({
              description:
                'An inline search template. Supports the same parameters as the search API\nrequest body. Also supports Mustache variables. If no id is specified, this\nparameter is required.',
            })
            .exactOptional(),
        })
        .meta({ description: 'The search definition template and its parameters.' }),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        explain: z.stringbool().exactOptional(),
        ignore_throttled: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        phase_took: z.stringbool().default(false).exactOptional(),
        preference: z.string().default('random').exactOptional(),
        profile: z.stringbool().exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        scroll: CommonDurationSchema.exactOptional(),
        search_pipeline: z
          .string()
          .meta({
            description: 'Customizable sequence of processing stages applied to search queries.',
          })
          .exactOptional(),
        search_type: z
          .union([
            z
              .literal('dfs_query_then_fetch')
              .meta({
                description:
                  'Documents are scored using global term and document frequencies across all shards. This is usually slower but more accurate.',
              }),
            z
              .literal('query_then_fetch')
              .meta({
                description:
                  'Documents are scored using local term and document frequencies for the shard. This is usually faster but less accurate.',
              }),
          ])
          .exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          explain: z
            .boolean()
            .meta({
              description:
                'If `true`, returns detailed information about score calculation as part of each hit.',
            })
            .exactOptional(),
          id: CommonIdSchema.exactOptional(),
          params: z
            .any()
            .meta({
              description:
                'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
            })
            .exactOptional(),
          profile: z
            .boolean()
            .meta({ description: 'If `true`, the query execution is profiled.' })
            .exactOptional(),
          source: z
            .string()
            .meta({
              description:
                'An inline search template. Supports the same parameters as the search API\nrequest body. Also supports Mustache variables. If no id is specified, this\nparameter is required.',
            })
            .exactOptional(),
        })
        .meta({ description: 'The search definition template and its parameters.' }),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        verbose: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        flat_settings: z.stringbool().default(false).exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        include_defaults: z.stringbool().default(false).exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        flat_settings: z.stringbool().default(false).exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        preserve_existing: z.stringbool().default(false).exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
        name: z
          .union([
            CommonNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of aliases to retrieve. Supports wildcards (`*`).  To retrieve all aliases, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        flat_settings: z.stringbool().default(false).exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        include_defaults: z.stringbool().default(false).exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().default(false).exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .default('open')
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        status: z
          .union([
            z
              .union([
                z
                  .literal('all')
                  .meta({ description: 'Return all shards, regardless of health status.' }),
                z
                  .literal('green')
                  .meta({ description: 'The primary shard and all replica shards are assigned.' }),
                z.literal('red').meta({ description: 'The primary shard is unassigned.' }),
                z
                  .literal('yellow')
                  .meta({ description: 'One or more replica shards are unassigned.' }),
              ])
              .meta({ description: 'The status of shard stores.' }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .union([
                    z
                      .literal('all')
                      .meta({ description: 'Return all shards, regardless of health status.' }),
                    z
                      .literal('green')
                      .meta({
                        description: 'The primary shard and all replica shards are assigned.',
                      }),
                    z.literal('red').meta({ description: 'The primary shard is unassigned.' }),
                    z
                      .literal('yellow')
                      .meta({ description: 'One or more replica shards are unassigned.' }),
                  ])
                  .meta({ description: 'The status of shard stores.' }),
              ),
            ),
          ])
          .default(['yellow', 'red'])
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
    validator('param', z.object({ index: CommonIndexNameSchema, target: CommonIndexNameSchema })),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        copy_settings: z
          .stringbool()
          .default(false)
          .meta({ description: 'whether or not to copy settings from the source index.' })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        task_execution_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: z
          .union([
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string().regex(/^[+-]?\d+$/),
              ])
              .meta({ description: 'The number of active shards to wait for.' }),
            z
              .union([
                z.literal('all').meta({ description: 'Wait for all shards to be active.' }),
                z.preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .null()
                    .meta({
                      description:
                        'null represents the default value (which defaults to one shard copy).',
                    }),
                ),
              ])
              .meta({ description: 'Determines how many shards to wait for.' }),
          ])
          .meta({
            description:
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
          })
          .exactOptional(),
        wait_for_completion: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'Should this request wait until the operation has completed before returning.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          aliases: z
            .record(z.string(), IndicesCommonAliasSchema)
            .meta({
              description: 'The key is the alias name.\nIndex alias names support date math.',
            })
            .exactOptional(),
          settings: z
            .any()
            .meta({ description: 'Configuration options for the target index.' })
            .exactOptional(),
        })
        .meta({ description: 'The configuration for the target index (`settings` and `aliases`)' }),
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
    validator('param', z.object({ index: CommonIndexNameSchema, target: CommonIndexNameSchema })),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        copy_settings: z
          .stringbool()
          .default(false)
          .meta({ description: 'whether or not to copy settings from the source index.' })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        task_execution_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: z
          .union([
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string().regex(/^[+-]?\d+$/),
              ])
              .meta({ description: 'The number of active shards to wait for.' }),
            z
              .union([
                z.literal('all').meta({ description: 'Wait for all shards to be active.' }),
                z.preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .null()
                    .meta({
                      description:
                        'null represents the default value (which defaults to one shard copy).',
                    }),
                ),
              ])
              .meta({ description: 'Determines how many shards to wait for.' }),
          ])
          .meta({
            description:
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
          })
          .exactOptional(),
        wait_for_completion: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'Should this request wait until the operation has completed before returning.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          aliases: z
            .record(z.string(), IndicesCommonAliasSchema)
            .meta({
              description: 'The key is the alias name.\nIndex alias names support date math.',
            })
            .exactOptional(),
          settings: z
            .any()
            .meta({ description: 'Configuration options for the target index.' })
            .exactOptional(),
        })
        .meta({ description: 'The configuration for the target index (`settings` and `aliases`)' }),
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
    validator('param', z.object({ id: CommonIdSchema, index: CommonIndexNameSchema })),
    validator(
      'query',
      z.object({
        _source: z
          .union([
            z.stringbool(),
            z
              .union([
                CommonFieldSchema,
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(CommonFieldSchema),
                ),
              ])
              .meta({
                description:
                  'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
              }),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
          })
          .exactOptional(),
        _source_excludes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        _source_includes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        preference: z.string().default('random').exactOptional(),
        realtime: z.stringbool().exactOptional(),
        refresh: z
          .union([
            z
              .stringbool()
              .meta({ description: 'Whether to refresh the affected shards immediately.' }),
            z.literal('false').meta({ description: 'Do not refresh the affected shards.' }),
            z.literal('true').meta({ description: 'Refresh the affected shards immediately.' }),
            z
              .literal('wait_for')
              .meta({ description: 'Wait for the changes to become visible before replying.' }),
          ])
          .exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        version: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        version_type: z
          .union([
            z
              .literal('external')
              .meta({
                description: 'The version number must be greater than the current version.',
              }),
            z
              .literal('external_gte')
              .meta({
                description:
                  'The version number must be greater than or equal to the current version.',
              }),
            z
              .literal('internal')
              .meta({ description: 'The version number is managed internally by OpenSearch.' }),
          ])
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
    validator('param', z.object({ id: CommonIdSchema, index: CommonIndexNameSchema })),
    validator(
      'query',
      z.object({
        _source: z
          .union([
            z.stringbool(),
            z
              .union([
                CommonFieldSchema,
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(CommonFieldSchema),
                ),
              ])
              .meta({
                description:
                  'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
              }),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
          })
          .exactOptional(),
        _source_excludes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        _source_includes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        preference: z.string().default('random').exactOptional(),
        realtime: z.stringbool().exactOptional(),
        refresh: z
          .union([
            z
              .stringbool()
              .meta({ description: 'Whether to refresh the affected shards immediately.' }),
            z.literal('false').meta({ description: 'Do not refresh the affected shards.' }),
            z.literal('true').meta({ description: 'Refresh the affected shards immediately.' }),
            z
              .literal('wait_for')
              .meta({ description: 'Wait for the changes to become visible before replying.' }),
          ])
          .exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        version: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        version_type: z
          .union([
            z
              .literal('external')
              .meta({
                description: 'The version number must be greater than the current version.',
              }),
            z
              .literal('external_gte')
              .meta({
                description:
                  'The version number must be greater than or equal to the current version.',
              }),
            z
              .literal('internal')
              .meta({ description: 'The version number is managed internally by OpenSearch.' }),
          ])
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
    validator('param', z.object({ index: CommonIndexNameSchema, target: CommonIndexNameSchema })),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        copy_settings: z
          .stringbool()
          .default(false)
          .meta({ description: 'whether or not to copy settings from the source index.' })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        task_execution_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: z
          .union([
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string().regex(/^[+-]?\d+$/),
              ])
              .meta({ description: 'The number of active shards to wait for.' }),
            z
              .union([
                z.literal('all').meta({ description: 'Wait for all shards to be active.' }),
                z.preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .null()
                    .meta({
                      description:
                        'null represents the default value (which defaults to one shard copy).',
                    }),
                ),
              ])
              .meta({ description: 'Determines how many shards to wait for.' }),
          ])
          .meta({
            description:
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
          })
          .exactOptional(),
        wait_for_completion: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'Should this request wait until the operation has completed before returning.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          aliases: z
            .record(z.string(), IndicesCommonAliasSchema)
            .meta({ description: 'Aliases for the resulting index.' })
            .exactOptional(),
          settings: z
            .record(z.string(), z.any())
            .meta({ description: 'Configuration options for the target index.' })
            .exactOptional(),
        })
        .meta({ description: 'The configuration for the target index (`settings` and `aliases`)' }),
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
    validator('param', z.object({ index: CommonIndexNameSchema, target: CommonIndexNameSchema })),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        copy_settings: z
          .stringbool()
          .default(false)
          .meta({ description: 'whether or not to copy settings from the source index.' })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        task_execution_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: z
          .union([
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string().regex(/^[+-]?\d+$/),
              ])
              .meta({ description: 'The number of active shards to wait for.' }),
            z
              .union([
                z.literal('all').meta({ description: 'Wait for all shards to be active.' }),
                z.preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .null()
                    .meta({
                      description:
                        'null represents the default value (which defaults to one shard copy).',
                    }),
                ),
              ])
              .meta({ description: 'Determines how many shards to wait for.' }),
          ])
          .meta({
            description:
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
          })
          .exactOptional(),
        wait_for_completion: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'Should this request wait until the operation has completed before returning.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          aliases: z
            .record(z.string(), IndicesCommonAliasSchema)
            .meta({ description: 'Aliases for the resulting index.' })
            .exactOptional(),
          settings: z
            .record(z.string(), z.any())
            .meta({ description: 'Configuration options for the target index.' })
            .exactOptional(),
        })
        .meta({ description: 'The configuration for the target index (`settings` and `aliases`)' }),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        completion_fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        fielddata_fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        forbid_closed_indices: z.stringbool().default(true).exactOptional(),
        groups: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
        include_unloaded_segments: z.stringbool().default(false).exactOptional(),
        level: CommonLevelSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
        metric: z.union([
          IndicesStatsMetricSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(IndicesStatsMetricSchema),
          ),
        ]),
      }),
    ),
    validator(
      'query',
      z.object({
        completion_fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        fielddata_fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        forbid_closed_indices: z.stringbool().default(true).exactOptional(),
        groups: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
        include_unloaded_segments: z.stringbool().default(false).exactOptional(),
        level: CommonLevelSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
    validator('param', z.object({ index: CommonIndexNameSchema })),
    validator(
      'query',
      z.object({
        field_statistics: z.stringbool().default(true).exactOptional(),
        fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        offsets: z.stringbool().default(true).exactOptional(),
        payloads: z.stringbool().default(true).exactOptional(),
        positions: z.stringbool().default(true).exactOptional(),
        preference: z.string().exactOptional(),
        realtime: z.stringbool().default(true).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        term_statistics: z.stringbool().default(false).exactOptional(),
        version: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        version_type: z
          .union([
            z
              .literal('external')
              .meta({
                description: 'The version number must be greater than the current version.',
              }),
            z
              .literal('external_gte')
              .meta({
                description:
                  'The version number must be greater than or equal to the current version.',
              }),
            z
              .literal('internal')
              .meta({ description: 'The version number is managed internally by OpenSearch.' }),
          ])
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          doc: z
            .object({})
            .meta({
              description:
                'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
            })
            .exactOptional(),
          filter: CoreTermvectorsFilterSchema.exactOptional(),
          per_field_analyzer: z
            .record(z.string(), z.string())
            .meta({ description: 'Overrides the default per-field analyzer.' })
            .exactOptional(),
        })
        .meta({
          description:
            'Define parameters and or supply a document to get termvectors for. See documentation.',
        }),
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
    validator('param', z.object({ index: CommonIndexNameSchema })),
    validator(
      'query',
      z.object({
        field_statistics: z.stringbool().default(true).exactOptional(),
        fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        offsets: z.stringbool().default(true).exactOptional(),
        payloads: z.stringbool().default(true).exactOptional(),
        positions: z.stringbool().default(true).exactOptional(),
        preference: z.string().exactOptional(),
        realtime: z.stringbool().default(true).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        term_statistics: z.stringbool().default(false).exactOptional(),
        version: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        version_type: z
          .union([
            z
              .literal('external')
              .meta({
                description: 'The version number must be greater than the current version.',
              }),
            z
              .literal('external_gte')
              .meta({
                description:
                  'The version number must be greater than or equal to the current version.',
              }),
            z
              .literal('internal')
              .meta({ description: 'The version number is managed internally by OpenSearch.' }),
          ])
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          doc: z
            .object({})
            .meta({
              description:
                'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
            })
            .exactOptional(),
          filter: CoreTermvectorsFilterSchema.exactOptional(),
          per_field_analyzer: z
            .record(z.string(), z.string())
            .meta({ description: 'Overrides the default per-field analyzer.' })
            .exactOptional(),
        })
        .meta({
          description:
            'Define parameters and or supply a document to get termvectors for. See documentation.',
        }),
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
    validator('param', z.object({ id: CommonIdSchema, index: CommonIndexNameSchema })),
    validator(
      'query',
      z.object({
        field_statistics: z.stringbool().default(true).exactOptional(),
        fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        offsets: z.stringbool().default(true).exactOptional(),
        payloads: z.stringbool().default(true).exactOptional(),
        positions: z.stringbool().default(true).exactOptional(),
        preference: z.string().exactOptional(),
        realtime: z.stringbool().default(true).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        term_statistics: z.stringbool().default(false).exactOptional(),
        version: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        version_type: z
          .union([
            z
              .literal('external')
              .meta({
                description: 'The version number must be greater than the current version.',
              }),
            z
              .literal('external_gte')
              .meta({
                description:
                  'The version number must be greater than or equal to the current version.',
              }),
            z
              .literal('internal')
              .meta({ description: 'The version number is managed internally by OpenSearch.' }),
          ])
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          doc: z
            .object({})
            .meta({
              description:
                'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
            })
            .exactOptional(),
          filter: CoreTermvectorsFilterSchema.exactOptional(),
          per_field_analyzer: z
            .record(z.string(), z.string())
            .meta({ description: 'Overrides the default per-field analyzer.' })
            .exactOptional(),
        })
        .meta({
          description:
            'Define parameters and or supply a document to get termvectors for. See documentation.',
        }),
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
    validator('param', z.object({ id: CommonIdSchema, index: CommonIndexNameSchema })),
    validator(
      'query',
      z.object({
        field_statistics: z.stringbool().default(true).exactOptional(),
        fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        offsets: z.stringbool().default(true).exactOptional(),
        payloads: z.stringbool().default(true).exactOptional(),
        positions: z.stringbool().default(true).exactOptional(),
        preference: z.string().exactOptional(),
        realtime: z.stringbool().default(true).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        term_statistics: z.stringbool().default(false).exactOptional(),
        version: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        version_type: z
          .union([
            z
              .literal('external')
              .meta({
                description: 'The version number must be greater than the current version.',
              }),
            z
              .literal('external_gte')
              .meta({
                description:
                  'The version number must be greater than or equal to the current version.',
              }),
            z
              .literal('internal')
              .meta({ description: 'The version number is managed internally by OpenSearch.' }),
          ])
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          doc: z
            .object({})
            .meta({
              description:
                'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
            })
            .exactOptional(),
          filter: CoreTermvectorsFilterSchema.exactOptional(),
          per_field_analyzer: z
            .record(z.string(), z.string())
            .meta({ description: 'Overrides the default per-field analyzer.' })
            .exactOptional(),
        })
        .meta({
          description:
            'Define parameters and or supply a document to get termvectors for. See documentation.',
        }),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        _source: z
          .union([
            z.stringbool(),
            z
              .union([
                CommonFieldSchema,
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(CommonFieldSchema),
                ),
              ])
              .meta({
                description:
                  'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
              }),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
          })
          .exactOptional(),
        _source_excludes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'List of fields to exclude from the returned `_source` field.' })
          .exactOptional(),
        _source_includes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'List of fields to extract and return from the `_source` field.' })
          .exactOptional(),
        allow_no_indices: z.stringbool().exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        conflicts: z
          .union([
            z.literal('abort').meta({ description: 'Abort the operation on version conflicts.' }),
            z
              .literal('proceed')
              .meta({ description: 'Proceed with the operation on version conflicts.' }),
          ])
          .exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        lenient: z.stringbool().exactOptional(),
        max_docs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pipeline: z.string().exactOptional(),
        preference: z.string().default('random').exactOptional(),
        q: z
          .string()
          .meta({ description: 'Query in the Lucene query string syntax.' })
          .exactOptional(),
        refresh: z
          .union([
            z
              .stringbool()
              .meta({ description: 'Whether to refresh the affected shards immediately.' }),
            z.literal('false').meta({ description: 'Do not refresh the affected shards.' }),
            z.literal('true').meta({ description: 'Refresh the affected shards immediately.' }),
            z
              .literal('wait_for')
              .meta({ description: 'Wait for the changes to become visible before replying.' }),
          ])
          .exactOptional(),
        request_cache: z.stringbool().exactOptional(),
        requests_per_second: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .default(0)
          .exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        scroll: CommonDurationSchema.exactOptional(),
        scroll_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        search_timeout: CommonDurationSchema.exactOptional(),
        search_type: z
          .union([
            z
              .literal('dfs_query_then_fetch')
              .meta({
                description:
                  'Documents are scored using global term and document frequencies across all shards. This is usually slower but more accurate.',
              }),
            z
              .literal('query_then_fetch')
              .meta({
                description:
                  'Documents are scored using local term and document frequencies for the shard. This is usually faster but less accurate.',
              }),
          ])
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Deprecated, use `max_docs` instead.' })
          .exactOptional(),
        slices: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'The number of slices to use.' }),
            z
              .union([
                z
                  .literal('auto')
                  .meta({ description: 'Automatically determine the number of slices.' }),
              ])
              .meta({ description: 'The method to calculate the number of slices.' }),
          ])
          .meta({ description: 'The slice configuration used to parallelize a process.' })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        stats: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        terminate_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        version: z.stringbool().exactOptional(),
        wait_for_active_shards: z
          .union([
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string().regex(/^[+-]?\d+$/),
              ])
              .meta({ description: 'The number of active shards to wait for.' }),
            z
              .union([
                z.literal('all').meta({ description: 'Wait for all shards to be active.' }),
                z.preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .null()
                    .meta({
                      description:
                        'null represents the default value (which defaults to one shard copy).',
                    }),
                ),
              ])
              .meta({ description: 'Determines how many shards to wait for.' }),
          ])
          .meta({
            description:
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
          })
          .exactOptional(),
        wait_for_completion: z.stringbool().default(true).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          max_docs: z
            .int32()
            .meta({ description: 'The maximum number of documents to update.' })
            .exactOptional(),
          query: CommonQueryDslQueryContainerSchema.exactOptional(),
          script: CommonScriptSchema.exactOptional(),
          slice: CommonSlicedScrollSchema.exactOptional(),
          conflicts: CommonConflictsSchema.exactOptional(),
        })
        .meta({ description: 'The search definition using the Query DSL' }),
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
    validator('param', z.object({ id: CommonIdSchema, index: CommonIndexNameSchema })),
    validator(
      'query',
      z.object({
        _source: z
          .union([
            z.stringbool(),
            z
              .union([
                CommonFieldSchema,
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(CommonFieldSchema),
                ),
              ])
              .meta({
                description:
                  'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
              }),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
          })
          .exactOptional(),
        _source_excludes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        _source_includes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        if_primary_term: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        if_seq_no: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The sequence number of the document.' })
          .exactOptional(),
        lang: z.string().default('painless').exactOptional(),
        refresh: z
          .union([
            z
              .stringbool()
              .meta({ description: 'Whether to refresh the affected shards immediately.' }),
            z.literal('false').meta({ description: 'Do not refresh the affected shards.' }),
            z.literal('true').meta({ description: 'Refresh the affected shards immediately.' }),
            z
              .literal('wait_for')
              .meta({ description: 'Wait for the changes to become visible before replying.' }),
          ])
          .exactOptional(),
        require_alias: z.stringbool().default(false).exactOptional(),
        retry_on_conflict: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: z
          .union([
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string().regex(/^[+-]?\d+$/),
              ])
              .meta({ description: 'The number of active shards to wait for.' }),
            z
              .union([
                z.literal('all').meta({ description: 'Wait for all shards to be active.' }),
                z.preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .null()
                    .meta({
                      description:
                        'null represents the default value (which defaults to one shard copy).',
                    }),
                ),
              ])
              .meta({ description: 'Determines how many shards to wait for.' }),
          ])
          .meta({
            description:
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          detect_noop: z
            .boolean()
            .meta({
              description:
                'Set to `false` to disable setting `result` in the response\nto `noop` if no change to the document occurred.',
            })
            .exactOptional(),
          doc: z
            .object({})
            .meta({ description: 'A partial update to an existing document.' })
            .exactOptional(),
          doc_as_upsert: z
            .boolean()
            .meta({
              description: "Set to `true` to use the contents of 'doc' as the value of 'upsert'",
            })
            .exactOptional(),
          script: CommonScriptSchema.exactOptional(),
          scripted_upsert: z
            .boolean()
            .meta({
              description:
                'Set to `true` to execute the script whether or not the document exists.',
            })
            .exactOptional(),
          _source: CoreSearchSourceConfigSchema.exactOptional(),
          upsert: z
            .object({})
            .meta({
              description:
                "If the document does not already exist, the contents of 'upsert' are inserted as a\nnew document. If the document exists, the 'script' is executed.",
            })
            .exactOptional(),
        })
        .meta({ description: 'The request definition requires either `script` or partial `doc`' }),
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
      z.object({
        index: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_no_indices: z
          .stringbool()
          .meta({
            description:
              'Whether to ignore if a wildcard indexes expression resolves into no concrete indexes. (This includes `_all` string or when no indexes have been specified).',
          })
          .exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        ignore_unavailable: z
          .stringbool()
          .meta({
            description:
              'Whether specified concrete indexes should be ignored when unavailable (missing or closed).',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
      z.object({
        index: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        allow_no_indices: z
          .stringbool()
          .meta({
            description:
              'Whether to ignore if a wildcard indexes expression resolves into no concrete indexes. (This includes `_all` string or when no indexes have been specified).',
          })
          .exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        ignore_unavailable: z
          .stringbool()
          .meta({
            description:
              'Whether specified concrete indexes should be ignored when unavailable (missing or closed).',
          })
          .exactOptional(),
        only_ancient_segments: z
          .stringbool()
          .meta({
            description:
              'If `true`, only ancient (an older Lucene major release) segments will be upgraded.',
          })
          .exactOptional(),
        wait_for_completion: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Should this request wait until the operation has completed before returning.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        all_shards: z.stringbool().exactOptional(),
        allow_no_indices: z.stringbool().exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        explain: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        lenient: z.stringbool().exactOptional(),
        q: z.string().exactOptional(),
        rewrite: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({ query: CommonQueryDslQueryContainerSchema.exactOptional() })
        .meta({ description: 'The query definition specified with the Query DSL' }),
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
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        all_shards: z.stringbool().exactOptional(),
        allow_no_indices: z.stringbool().exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        explain: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        lenient: z.stringbool().exactOptional(),
        q: z.string().exactOptional(),
        rewrite: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({ query: CommonQueryDslQueryContainerSchema.exactOptional() })
        .meta({ description: 'The query definition specified with the Query DSL' }),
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
    validator('param', z.object({ index: z.string() })),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
    validator('param', z.object({ index: z.string() })),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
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
    validator('param', z.object({ index: z.string() })),
    validator(
      'query',
      z.object({
        next_token: z.string().exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
