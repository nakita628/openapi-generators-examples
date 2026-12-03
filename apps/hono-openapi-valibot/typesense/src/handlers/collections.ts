import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CollectionSchemaSchema,
  CollectionUpdateSchemaSchema,
  CollectionResponseSchema,
  SearchResultSchema,
  ApiResponseSchema,
  DirtyValuesSchema,
  IndexActionSchema,
  DropTokensModeSchema,
} from '../components'

export const collectionsHandler = new Hono()
  .get(
    '/collections',
    describeRoute({
      tags: ['collections'],
      summary: 'List all collections',
      description:
        'Returns a summary of all your collections. The collections are returned sorted by creation date, with the most recent collections appearing first.',
      operationId: 'getCollections',
      responses: {
        '200': {
          description: 'List of all collections',
          content: { 'application/json': { schema: resolver(v.array(CollectionResponseSchema)) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          getCollectionsParameters: v.partial(
            v.object({
              exclude_fields: v.pipe(
                v.string(),
                v.description(
                  'Comma-separated list of fields from the collection to exclude from the response',
                ),
              ),
              limit: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.description(
                  'Number of collections to fetch. Default: returns all collections.\n',
                ),
              ),
              offset: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.description(
                  'Identifies the starting point to return collections when paginating.',
                ),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections',
    describeRoute({
      tags: ['collections'],
      summary: 'Create a new collection',
      description:
        'When a collection is created, we give it a name and describe the fields that will be indexed from the documents added to the collection.',
      operationId: 'createCollection',
      responses: {
        '201': {
          description: 'Collection successfully created',
          content: { 'application/json': { schema: resolver(CollectionResponseSchema) } },
        },
        '400': {
          description: 'Bad request, see error message for details',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
        '409': {
          description: 'Collection already exists',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          src_name: v.string(),
          copy_documents: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('json', CollectionSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionName',
    describeRoute({
      tags: ['collections'],
      summary: 'Retrieve a single collection',
      description: 'Retrieve the details of a collection, given its name.',
      operationId: 'getCollection',
      responses: {
        '200': {
          description: 'Collection fetched',
          content: { 'application/json': { schema: resolver(CollectionResponseSchema) } },
        },
        '404': {
          description: 'Collection not found',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collectionName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collectionName',
    describeRoute({
      tags: ['collections'],
      summary: 'Delete a collection',
      description:
        'Permanently drops a collection. This action cannot be undone. For large collections, this might have an impact on read latencies.',
      operationId: 'deleteCollection',
      responses: {
        '200': {
          description: 'Collection deleted',
          content: { 'application/json': { schema: resolver(CollectionResponseSchema) } },
        },
        '404': {
          description: 'Collection not found',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collectionName: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          compact_store: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/collections/:collectionName',
    describeRoute({
      tags: ['collections'],
      summary: 'Update a collection',
      description: "Update a collection's schema to modify the fields and their types.",
      operationId: 'updateCollection',
      responses: {
        '200': {
          description: 'The updated partial collection schema',
          content: { 'application/json': { schema: resolver(CollectionUpdateSchemaSchema) } },
        },
        '400': {
          description: 'Bad request, see error message for details',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
        '404': {
          description: 'The collection was not found',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collectionName: v.string() })),
    validator('json', CollectionUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionName/documents',
    describeRoute({
      tags: ['documents'],
      summary: 'Index a document',
      description:
        'A document to be indexed in a given collection must conform to the schema of the collection.',
      operationId: 'indexDocument',
      responses: {
        '201': {
          description: 'Document successfully created/indexed',
          content: {
            'application/json': {
              schema: resolver(v.pipe(v.object({}), v.description('Can be any key-value pair'))),
            },
          },
        },
        '404': {
          description: 'Collection not found',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collectionName: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          action: v.pipe(IndexActionSchema, v.metadata({ examples: ['upsert'] })),
          dirty_values: DirtyValuesSchema,
          remote_embedding_timeout_ms: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          remote_embedding_num_tries: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator('json', v.pipe(v.object({}), v.description('Can be any key-value pair'))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collectionName/documents',
    describeRoute({
      tags: ['documents'],
      summary: 'Delete a bunch of documents',
      description:
        'Delete a bunch of documents that match a specific filter condition. Use the `batch_size` parameter to control the number of documents that should deleted at a time. A larger value will speed up deletions, but will impact performance of other operations running on the server.',
      operationId: 'deleteDocuments',
      responses: {
        '200': {
          description: 'Documents successfully deleted',
          content: {
            'application/json': {
              schema: resolver(v.object({ num_deleted: v.pipe(v.number(), v.integer()) })),
            },
          },
        },
        '404': {
          description: 'Collection not found',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collectionName: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          deleteDocumentsParameters: v.object({
            filter_by: v.pipe(
              v.string(),
              v.metadata({ examples: ['num_employees:>100 && country: [USA, UK]'] }),
            ),
            batch_size: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.description(
                  'Batch size parameter controls the number of documents that should be deleted at a time. A larger value will speed up deletions, but will impact performance of other operations running on the server.',
                ),
              ),
            ),
            ignore_not_found: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            truncate: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description(
                  'When true, removes all documents from the collection while preserving the collection and its schema.',
                ),
              ),
            ),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/collections/:collectionName/documents',
    describeRoute({
      tags: ['documents'],
      summary: 'Update documents with conditional query',
      description:
        'The filter_by query parameter is used to filter to specify a condition against which the documents are matched. The request body contains the fields that should be updated for any documents that match the filter condition. This endpoint is only available if the Typesense server is version `0.25.0.rc12` or later.',
      operationId: 'updateDocuments',
      responses: {
        '200': {
          description:
            'The response contains a single field, `num_updated`, indicating the number of documents affected.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  num_updated: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The number of documents that have been updated'),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request, see error message for details',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
        '404': {
          description: 'The collection was not found',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collectionName: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          updateDocumentsParameters: v.partial(
            v.object({
              filter_by: v.pipe(
                v.string(),
                v.metadata({ examples: ['num_employees:>100 && country: [USA, UK]'] }),
              ),
            }),
          ),
        }),
      ),
    ),
    validator('json', v.pipe(v.object({}), v.description('Can be any key-value pair'))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionName/documents/search',
    describeRoute({
      tags: ['documents'],
      summary: 'Search for documents in a collection',
      description: 'Search for documents in a collection that match the search criteria.',
      operationId: 'searchCollection',
      responses: {
        '200': {
          description: 'Search results',
          content: { 'application/json': { schema: resolver(SearchResultSchema) } },
        },
        '400': {
          description: 'Bad request, see error message for details',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
        '404': {
          description: 'The collection or field was not found',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collectionName: v.string() })),
    validator(
      'query',
      v.object({
        searchParameters: v.object({
          q: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The query text to search for in the collection. Use * as the search string to return all documents. This is typically useful when used in conjunction with filter_by.',
              ),
            ),
          ),
          query_by: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'A list of `string` fields that should be queried against. Multiple fields are separated with a comma.',
              ),
            ),
          ),
          validate_field_names: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'Controls whether Typesense should validate if the fields exist in the schema. When set to false, Typesense will not throw an error if a field is missing. This is useful for programmatic grouping where not all fields may exist.\n',
              ),
            ),
          ),
          nl_query: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Whether to use natural language processing to parse the query.'),
            ),
          ),
          nl_model_id: v.optional(
            v.pipe(v.string(), v.description('The ID of the natural language model to use.')),
          ),
          nl_query_prompt_cache_ttl: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'How long (in seconds) the collection schema prompt sent to the natural language model is cached. Default: 86400.\n',
              ),
            ),
          ),
          query_by_weights: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The relative weight to give each `query_by` field when ranking results. This can be used to boost fields in priority, when looking for matches. Multiple fields are separated with a comma.',
              ),
            ),
          ),
          text_match_type: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'In a multi-field matching context, this parameter determines how the representative text match score of a record is calculated. Possible values are max_score (default) or max_weight.',
              ),
            ),
          ),
          prefix: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Boolean field to indicate that the last word in the query should be treated as a prefix, and not as a whole word. This is used for building autocomplete and instant search interfaces. Defaults to true.',
              ),
            ),
          ),
          infix: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'If infix index is enabled for this field, infix searching can be done on a per-field basis by sending a comma separated string parameter called infix to the search query. This parameter can have 3 values; `off` infix search is disabled, which is default `always` infix search is performed along with regular search `fallback` infix search is performed if regular search does not produce results',
              ),
            ),
          ),
          max_extra_prefix: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
              ),
            ),
          ),
          max_extra_suffix: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
              ),
            ),
          ),
          filter_by: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Filter conditions for refining your open api validator search results. Separate multiple conditions with &&.',
              ),
              v.metadata({ examples: ['num_employees:>100 && country: [USA, UK]'] }),
            ),
          ),
          enable_lazy_filter: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'Applies the filtering operation incrementally / lazily. Set this to true when you are potentially filtering on large values but the tokens in the query are expected to match very few documents. Default: false\n',
              ),
            ),
          ),
          max_filter_by_candidates: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'Controls the number of similar words that Typesense considers during fuzzy search on filter_by values. Useful for controlling prefix matches like company_name:Acm*.',
              ),
            ),
          ),
          sort_by: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'A list of numerical fields and their corresponding sort orders that will be used for ordering your results. Up to 3 sort fields can be specified. The text similarity score is exposed as a special `_text_match` field that you can use in the list of sorting fields. If no `sort_by` parameter is specified, results are sorted by `_text_match:desc,default_sorting_field:desc`',
              ),
              v.metadata({ examples: ['num_employees:desc'] }),
            ),
          ),
          facet_by: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'A list of fields that will be used for faceting your results on. Separate multiple fields with a comma.',
              ),
            ),
          ),
          max_facet_values: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Maximum number of facet values to be returned.'),
            ),
          ),
          facet_query: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Facet values that are returned can now be filtered via this parameter. The matching facet text is also highlighted. For example, when faceting by `category`, you can set `facet_query=category:shoe` to return only facet values that contain the prefix "shoe".',
              ),
            ),
          ),
          facet_query_num_typos: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Controls the fuzziness of the facet query filter. Default: 2.\n'),
            ),
          ),
          num_typos: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The number of typographical errors (1 or 2) that would be tolerated. Default: 2\n',
              ),
            ),
          ),
          page: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Results from this specific page number would be fetched.'),
            ),
          ),
          per_page: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Number of results to fetch per page. Default: 10'),
            ),
          ),
          limit: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'Number of hits to fetch. Can be used as an alternative to the per_page parameter. Default: 10.\n',
              ),
            ),
          ),
          offset: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'Identifies the starting point to return hits from a result set. Can be used as an alternative to the page parameter.',
              ),
            ),
          ),
          group_by: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'You can aggregate search results into groups or buckets by specify one or more `group_by` fields. Separate multiple fields with a comma. To group on a particular field, it must be a faceted field.',
              ),
            ),
          ),
          group_limit: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'Maximum number of hits to be returned for every group. If the `group_limit` is set as `K` then only the top K hits in each group are returned in the response. Default: 3\n',
              ),
            ),
          ),
          group_missing_values: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'Setting this parameter to true will place all documents that have a null value in the group_by field, into a single group. Setting this parameter to false, will cause each document with a null value in the group_by field to not be grouped with other documents. Default: true\n',
              ),
            ),
          ),
          group_max_candidates: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'Overrides the behavior of group_by queries where found value is an approximation. When group_max_candidates is passed, found will be accurate up until its value.\n',
              ),
            ),
          ),
          include_fields: v.optional(
            v.pipe(
              v.string(),
              v.description('List of fields from the document to include in the search result'),
            ),
          ),
          exclude_fields: v.optional(
            v.pipe(
              v.string(),
              v.description('List of fields from the document to exclude in the search result'),
            ),
          ),
          highlight_full_fields: v.optional(
            v.pipe(
              v.string(),
              v.description('List of fields which should be highlighted fully without snippeting'),
            ),
          ),
          highlight_affix_num_tokens: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'The number of tokens that should surround the highlighted text on each side. Default: 4\n',
              ),
            ),
          ),
          highlight_start_tag: v.optional(
            v.pipe(
              v.string(),
              v.description('The start tag used for the highlighted snippets. Default: `<mark>`\n'),
            ),
          ),
          highlight_end_tag: v.optional(
            v.pipe(
              v.string(),
              v.description('The end tag used for the highlighted snippets. Default: `</mark>`\n'),
            ),
          ),
          enable_highlight_v1: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description(
              'Flag for enabling/disabling the deprecated, old highlight structure in the response. Default: true\n',
            ),
          ),
          enable_analytics: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description(
              'Flag for enabling/disabling analytics aggregation for specific search queries (for e.g. those originating from a test script).\n',
            ),
          ),
          analytics_tag: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'A tag recorded with the analytics events this search query generates.\n',
              ),
            ),
          ),
          snippet_threshold: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'Field values under this length will be fully highlighted, instead of showing a snippet of relevant portion. Default: 30\n',
              ),
            ),
          ),
          synonym_sets: v.optional(
            v.pipe(
              v.string(),
              v.description('List of synonym set names to associate with this search query'),
              v.metadata({ examples: ['synonym_set_1,synonym_set_2'] }),
            ),
          ),
          drop_tokens_threshold: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'If the number of results found for a specific query is less than this number, Typesense will attempt to drop the tokens in the query until enough results are found. Tokens that have the least individual hits are dropped first. Set to 0 to disable. Default: 10\n',
              ),
            ),
          ),
          drop_tokens_mode: v.optional(DropTokensModeSchema),
          typo_tokens_threshold: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'If the number of results found for a specific query is less than this number, Typesense will attempt to look for tokens with more typos until enough results are found. Default: 100\n',
              ),
            ),
          ),
          enable_typos_for_alpha_numerical_tokens: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'Set this parameter to false to disable typos on alphanumerical query tokens. Default: true.\n',
              ),
            ),
          ),
          filter_curated_hits: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'Whether the filter_by condition of the search query should be applicable to curated results (curation definitions, pinned hits, hidden hits, etc.). Default: false\n',
              ),
            ),
          ),
          enable_synonyms: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'If you have some synonyms defined but want to disable all of them for a particular search query, set enable_synonyms to false. Default: true\n',
              ),
            ),
          ),
          synonym_prefix: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'Allow synonym resolution on word prefixes in the query. Default: false\n',
              ),
            ),
          ),
          demote_synonym_match: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'When set to true, search results that matched via synonyms will be demoted in ranking, appearing below results that have a direct match. Default: false\n',
              ),
            ),
          ),
          synonym_num_typos: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'Allow synonym resolution on typo-corrected words in the query. Default: 0\n',
              ),
            ),
          ),
          pinned_hits: v.optional(
            v.pipe(
              v.string(),
              v.description(
                "A list of records to unconditionally include in the search results at specific positions. An example use case would be to feature or promote certain items on the top of search results. A list of `record_id:hit_position`. Eg: to include a record with ID 123 at Position 1 and another record with ID 456 at Position 5, you'd specify `123:1,456:5`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
              ),
            ),
          ),
          hidden_hits: v.optional(
            v.pipe(
              v.string(),
              v.description(
                "A list of records to unconditionally hide from search results. A list of `record_id`s to hide. Eg: to hide records with IDs 123 and 456, you'd specify `123,456`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
              ),
            ),
          ),
          curation_tags: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Comma separated list of tags to trigger the curations rules that match the tags.',
              ),
            ),
          ),
          highlight_fields: v.optional(
            v.pipe(
              v.string(),
              v.description(
                "A list of custom fields that must be highlighted even if you don't query for them\n",
              ),
            ),
          ),
          rerank_hybrid_matches: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description(
              'When true, computes both text match and vector distance scores for all matches in hybrid search. Documents found only through keyword search will get a vector distance score, and documents found only through vector search will get a text match score.\n',
            ),
          ),
          split_join_tokens: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Treat space as typo: search for q=basket ball if q=basketball is not found or vice-versa. Splitting/joining of tokens will only be attempted if the original query produces no results. To always trigger this behavior, set value to `always`. To disable, set value to `off`. Default is `fallback`.\n',
              ),
            ),
          ),
          pre_segmented_query: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'You can index content from any logographic language into Typesense if you are able to segment / split the text into space-separated words yourself before indexing and querying.\nSet this parameter to true to do the same\n',
              ),
            ),
          ),
          preset: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Search using a bunch of search parameters by setting this parameter to the name of the existing Preset.\n',
              ),
            ),
          ),
          enable_curations: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description(
              'If you have some curation sets defined but want to disable all of them during query time, you can do that by setting this parameter to false\n',
            ),
          ),
          prioritize_exact_match: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description(
              'Set this parameter to true to ensure that an exact match is ranked above the others\n',
            ),
          ),
          max_candidates: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'Control the number of words that Typesense considers for typo and prefix searching.\n',
              ),
            ),
          ),
          prioritize_token_position: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description(
              'Make Typesense prioritize documents where the query words appear earlier in the text.\n',
            ),
          ),
          prioritize_num_matching_fields: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description(
              'Make Typesense prioritize documents where the query words appear in more number of fields.\n',
            ),
          ),
          enable_typos_for_numerical_tokens: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description('Make Typesense disable typos for numerical tokens.\n'),
          ),
          exhaustive_search: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'Setting this to true will make Typesense consider all prefixes and typo corrections of the words in the query without stopping early when enough results are found (drop_tokens_threshold and typo_tokens_threshold configurations are ignored).\n',
              ),
            ),
          ),
          search_cutoff_ms: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'Typesense will attempt to return results early if the cutoff time has elapsed. This is not a strict guarantee and facet computation is not bound by this parameter.\n',
              ),
            ),
          ),
          limit_hits: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'Maximum number of hits that can be fetched from the collection. page * per_page should be less than this number for the search request to return results.\n',
              ),
            ),
          ),
          use_cache: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'Enable server side caching of search query results. By default, caching is disabled.\n',
              ),
            ),
          ),
          cache_ttl: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'The duration (in seconds) that determines how long the search query is cached. This value can be set on a per-query basis. Default: 60.\n',
              ),
            ),
          ),
          min_len_1typo: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'Minimum word length for 1-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
              ),
            ),
          ),
          min_len_2typo: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'Minimum word length for 2-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
              ),
            ),
          ),
          vector_query: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Vector query expression for fetching documents "closest" to a given query/document vector.\n',
              ),
            ),
          ),
          remote_embedding_timeout_ms: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Timeout (in milliseconds) for fetching remote embeddings.\n'),
            ),
          ),
          remote_embedding_num_tries: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Number of times to retry fetching remote embeddings.\n'),
            ),
          ),
          facet_strategy: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Choose the underlying faceting strategy used. Comma separated string of allows values: exhaustive, top_values or automatic (default).\n',
              ),
            ),
          ),
          stopwords: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Name of the stopwords set to apply for this search, the keywords present in the set will be removed from the search query.\n',
              ),
            ),
          ),
          facet_return_parent: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Comma separated string of nested facet fields whose parent object should be returned in facet response.\n',
              ),
            ),
          ),
          facet_sample_percent: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'Percentage of hits that will be used to estimate facet counts. Default: 100.\n',
              ),
            ),
          ),
          facet_sample_threshold: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'Minimum number of hits above which the facet counts are sampled. Default: 0.\n',
              ),
            ),
          ),
          facet_sample_slope: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.description(
                'Controls how steeply facet_sample_percent falls as the collection grows. facet_sample_threshold should be non-zero for facet_sample_slope to be effective. Default: 0.\n',
              ),
            ),
          ),
          voice_query: v.optional(
            v.pipe(
              v.string(),
              v.description('The base64 encoded audio file in 16 khz 16-bit WAV format.\n'),
            ),
          ),
          conversation: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Enable conversational search.\n'),
            ),
          ),
          conversation_model_id: v.optional(
            v.pipe(v.string(), v.description('The Id of Conversation Model to be used.\n')),
          ),
          conversation_id: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The Id of a previous conversation to continue, this tells Typesense to include prior context when communicating with the LLM.\n',
              ),
            ),
          ),
          diversity_lambda: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.description(
                'Balances relevance against diversity when a matching curation rule diversifies results: 1 ranks purely by relevance, 0 purely by diversity. Values outside 0 to 1 fall back to the default. Default: 0.5.\n',
              ),
            ),
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionName/documents/export',
    describeRoute({
      tags: ['documents'],
      summary: 'Export all documents in a collection',
      description: 'Export all documents in a collection in JSON lines format.',
      operationId: 'exportDocuments',
      responses: {
        '200': {
          description: 'Exports all the documents in a given collection.',
          content: {
            'application/octet-stream': {
              schema: resolver(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      '{"id": "124", "company_name": "Stark Industries", "num_employees": 5215, "country": "US"}\n{"id": "125", "company_name": "Future Technology", "num_employees": 1232,"country": "UK"}\n{"id": "126", "company_name": "Random Corp.", "num_employees": 531,"country": "AU"}\n',
                    ],
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'The collection was not found',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collectionName: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          exportDocumentsParameters: v.partial(
            v.object({
              filter_by: v.pipe(
                v.string(),
                v.description(
                  'Filter conditions for refining your search results. Separate multiple conditions with &&.',
                ),
              ),
              include_fields: v.pipe(
                v.string(),
                v.description('List of fields from the document to include in the search result'),
              ),
              exclude_fields: v.pipe(
                v.string(),
                v.description('List of fields from the document to exclude in the search result'),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionName/documents/import',
    describeRoute({
      tags: ['documents'],
      summary: 'Import documents into a collection',
      description:
        'The documents to be imported must be formatted in a newline delimited JSON structure. You can feed the output file from a Typesense export operation directly as import.',
      operationId: 'importDocuments',
      responses: {
        '200': {
          description:
            'Result of the import operation. Each line of the response indicates the result of each document present in the request body (in the same order). If the import of a single document fails, it does not affect the other documents. If there is a failure, the response line will include a corresponding error message and as well as the actual document content.',
          content: {
            'application/octet-stream': {
              schema: resolver(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      '{"success": true}\n{"success": false, "error": "Bad JSON.", "document": "[bad doc"}\n',
                    ],
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request, see error message for details',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
        '404': {
          description: 'The collection was not found',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collectionName: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          importDocumentsParameters: v.partial(
            v.object({
              batch_size: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              return_id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description(
                  "Returning the id of the imported documents. If you want the import response to return the ingested document's id in the response, you can use the return_id parameter.",
                ),
              ),
              remote_embedding_batch_size: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              remote_embedding_timeout_ms: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.description(
                  'Timeout (in milliseconds) for fetching remote embeddings. Default: 60000.',
                ),
              ),
              remote_embedding_num_tries: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.description('Number of times to retry fetching remote embeddings. Default: 2.'),
              ),
              return_doc: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              action: IndexActionSchema,
              dirty_values: DirtyValuesSchema,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionName/documents/:documentId',
    describeRoute({
      tags: ['documents'],
      summary: 'Retrieve a document',
      description: 'Fetch an individual document from a collection by using its ID.',
      operationId: 'getDocument',
      responses: {
        '200': {
          description: 'The document referenced by the ID',
          content: {
            'application/json': {
              schema: resolver(v.pipe(v.object({}), v.description('Can be any key-value pair'))),
            },
          },
        },
        '404': {
          description: 'The document or collection was not found',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collectionName: v.string(), documentId: v.string() })),
    validator(
      'query',
      v.partial(v.object({ include_fields: v.string(), exclude_fields: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collectionName/documents/:documentId',
    describeRoute({
      tags: ['documents'],
      summary: 'Delete a document',
      description: 'Delete an individual document from a collection by using its ID.',
      operationId: 'deleteDocument',
      responses: {
        '200': {
          description: 'The document referenced by the ID was deleted',
          content: {
            'application/json': {
              schema: resolver(v.pipe(v.object({}), v.description('Can be any key-value pair'))),
            },
          },
        },
        '404': {
          description: 'The document or collection was not found',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collectionName: v.string(), documentId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          ignore_not_found: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/collections/:collectionName/documents/:documentId',
    describeRoute({
      tags: ['documents'],
      summary: 'Update a document',
      description:
        'Update an individual document from a collection by using its ID. The update can be partial.',
      operationId: 'updateDocument',
      responses: {
        '200': {
          description: 'The document referenced by the ID was updated',
          content: {
            'application/json': {
              schema: resolver(v.pipe(v.object({}), v.description('Can be any key-value pair'))),
            },
          },
        },
        '404': {
          description: 'The document or collection was not found',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ collectionName: v.string(), documentId: v.string() })),
    validator('query', v.partial(v.object({ dirty_values: DirtyValuesSchema }))),
    validator('json', v.pipe(v.object({}), v.description('Can be any key-value pair'))),
    (c) => { throw new Error('Not implemented') },
  )
