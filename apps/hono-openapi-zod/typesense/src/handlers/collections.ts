import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(z.array(CollectionResponseSchema)) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        getCollectionsParameters: z
          .object({
            exclude_fields: z
              .string()
              .meta({
                description:
                  'Comma-separated list of fields from the collection to exclude from the response',
              })
              .exactOptional(),
            limit: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Number of collections to fetch. Default: returns all collections.\n',
              })
              .exactOptional(),
            offset: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Identifies the starting point to return collections when paginating.',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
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
      z.object({
        src_name: z.string().exactOptional(),
        copy_documents: z.stringbool().exactOptional(),
      }),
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
    validator('param', z.object({ collectionName: z.string() })),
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
    validator('param', z.object({ collectionName: z.string() })),
    validator('query', z.object({ compact_store: z.stringbool().exactOptional() })),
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
    validator('param', z.object({ collectionName: z.string() })),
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
              schema: resolver(z.object({}).meta({ description: 'Can be any key-value pair' })),
            },
          },
        },
        '404': {
          description: 'Collection not found',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ collectionName: z.string() })),
    validator(
      'query',
      z.object({
        action: IndexActionSchema.meta({ examples: ['upsert'] }).exactOptional(),
        dirty_values: DirtyValuesSchema.exactOptional(),
        remote_embedding_timeout_ms: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        remote_embedding_num_tries: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator('json', z.object({}).meta({ description: 'Can be any key-value pair' })),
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
          content: { 'application/json': { schema: resolver(z.object({ num_deleted: z.int() })) } },
        },
        '404': {
          description: 'Collection not found',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ collectionName: z.string() })),
    validator(
      'query',
      z.object({
        deleteDocumentsParameters: z
          .object({
            filter_by: z.string().meta({ examples: ['num_employees:>100 && country: [USA, UK]'] }),
            batch_size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  'Batch size parameter controls the number of documents that should be deleted at a time. A larger value will speed up deletions, but will impact performance of other operations running on the server.',
              })
              .exactOptional(),
            ignore_not_found: z.stringbool().exactOptional(),
            truncate: z
              .stringbool()
              .meta({
                description:
                  'When true, removes all documents from the collection while preserving the collection and its schema.',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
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
                z.object({
                  num_updated: z
                    .int()
                    .meta({
                      description: 'The number of documents that have been updated',
                      examples: [1],
                    }),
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
    validator('param', z.object({ collectionName: z.string() })),
    validator(
      'query',
      z.object({
        updateDocumentsParameters: z
          .object({
            filter_by: z
              .string()
              .meta({ examples: ['num_employees:>100 && country: [USA, UK]'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    validator('json', z.object({}).meta({ description: 'Can be any key-value pair' })),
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
    validator('param', z.object({ collectionName: z.string() })),
    validator(
      'query',
      z.object({
        searchParameters: z.object({
          q: z
            .string()
            .meta({
              description:
                'The query text to search for in the collection. Use * as the search string to return all documents. This is typically useful when used in conjunction with filter_by.',
            })
            .exactOptional(),
          query_by: z
            .string()
            .meta({
              description:
                'A list of `string` fields that should be queried against. Multiple fields are separated with a comma.',
            })
            .exactOptional(),
          validate_field_names: z
            .stringbool()
            .meta({
              description:
                'Controls whether Typesense should validate if the fields exist in the schema. When set to false, Typesense will not throw an error if a field is missing. This is useful for programmatic grouping where not all fields may exist.\n',
            })
            .exactOptional(),
          nl_query: z
            .stringbool()
            .meta({ description: 'Whether to use natural language processing to parse the query.' })
            .exactOptional(),
          nl_model_id: z
            .string()
            .meta({ description: 'The ID of the natural language model to use.' })
            .exactOptional(),
          nl_query_prompt_cache_ttl: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'How long (in seconds) the collection schema prompt sent to the natural language model is cached. Default: 86400.\n',
            })
            .exactOptional(),
          query_by_weights: z
            .string()
            .meta({
              description:
                'The relative weight to give each `query_by` field when ranking results. This can be used to boost fields in priority, when looking for matches. Multiple fields are separated with a comma.',
            })
            .exactOptional(),
          text_match_type: z
            .string()
            .meta({
              description:
                'In a multi-field matching context, this parameter determines how the representative text match score of a record is calculated. Possible values are max_score (default) or max_weight.',
            })
            .exactOptional(),
          prefix: z
            .string()
            .meta({
              description:
                'Boolean field to indicate that the last word in the query should be treated as a prefix, and not as a whole word. This is used for building autocomplete and instant search interfaces. Defaults to true.',
            })
            .exactOptional(),
          infix: z
            .string()
            .meta({
              description:
                'If infix index is enabled for this field, infix searching can be done on a per-field basis by sending a comma separated string parameter called infix to the search query. This parameter can have 3 values; `off` infix search is disabled, which is default `always` infix search is performed along with regular search `fallback` infix search is performed if regular search does not produce results',
            })
            .exactOptional(),
          max_extra_prefix: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
            })
            .exactOptional(),
          max_extra_suffix: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
            })
            .exactOptional(),
          filter_by: z
            .string()
            .meta({
              description:
                'Filter conditions for refining your open api validator search results. Separate multiple conditions with &&.',
              examples: ['num_employees:>100 && country: [USA, UK]'],
            })
            .exactOptional(),
          enable_lazy_filter: z
            .stringbool()
            .meta({
              description:
                'Applies the filtering operation incrementally / lazily. Set this to true when you are potentially filtering on large values but the tokens in the query are expected to match very few documents. Default: false\n',
            })
            .exactOptional(),
          max_filter_by_candidates: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'Controls the number of similar words that Typesense considers during fuzzy search on filter_by values. Useful for controlling prefix matches like company_name:Acm*.',
            })
            .exactOptional(),
          sort_by: z
            .string()
            .meta({
              description:
                'A list of numerical fields and their corresponding sort orders that will be used for ordering your results. Up to 3 sort fields can be specified. The text similarity score is exposed as a special `_text_match` field that you can use in the list of sorting fields. If no `sort_by` parameter is specified, results are sorted by `_text_match:desc,default_sorting_field:desc`',
              examples: ['num_employees:desc'],
            })
            .exactOptional(),
          facet_by: z
            .string()
            .meta({
              description:
                'A list of fields that will be used for faceting your results on. Separate multiple fields with a comma.',
            })
            .exactOptional(),
          max_facet_values: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({ description: 'Maximum number of facet values to be returned.' })
            .exactOptional(),
          facet_query: z
            .string()
            .meta({
              description:
                'Facet values that are returned can now be filtered via this parameter. The matching facet text is also highlighted. For example, when faceting by `category`, you can set `facet_query=category:shoe` to return only facet values that contain the prefix "shoe".',
            })
            .exactOptional(),
          facet_query_num_typos: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description: 'Controls the fuzziness of the facet query filter. Default: 2.\n',
            })
            .exactOptional(),
          num_typos: z
            .string()
            .meta({
              description:
                'The number of typographical errors (1 or 2) that would be tolerated. Default: 2\n',
            })
            .exactOptional(),
          page: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({ description: 'Results from this specific page number would be fetched.' })
            .exactOptional(),
          per_page: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({ description: 'Number of results to fetch per page. Default: 10' })
            .exactOptional(),
          limit: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'Number of hits to fetch. Can be used as an alternative to the per_page parameter. Default: 10.\n',
            })
            .exactOptional(),
          offset: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'Identifies the starting point to return hits from a result set. Can be used as an alternative to the page parameter.',
            })
            .exactOptional(),
          group_by: z
            .string()
            .meta({
              description:
                'You can aggregate search results into groups or buckets by specify one or more `group_by` fields. Separate multiple fields with a comma. To group on a particular field, it must be a faceted field.',
            })
            .exactOptional(),
          group_limit: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'Maximum number of hits to be returned for every group. If the `group_limit` is set as `K` then only the top K hits in each group are returned in the response. Default: 3\n',
            })
            .exactOptional(),
          group_missing_values: z
            .stringbool()
            .meta({
              description:
                'Setting this parameter to true will place all documents that have a null value in the group_by field, into a single group. Setting this parameter to false, will cause each document with a null value in the group_by field to not be grouped with other documents. Default: true\n',
            })
            .exactOptional(),
          group_max_candidates: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'Overrides the behavior of group_by queries where found value is an approximation. When group_max_candidates is passed, found will be accurate up until its value.\n',
            })
            .exactOptional(),
          include_fields: z
            .string()
            .meta({
              description: 'List of fields from the document to include in the search result',
            })
            .exactOptional(),
          exclude_fields: z
            .string()
            .meta({
              description: 'List of fields from the document to exclude in the search result',
            })
            .exactOptional(),
          highlight_full_fields: z
            .string()
            .meta({
              description: 'List of fields which should be highlighted fully without snippeting',
            })
            .exactOptional(),
          highlight_affix_num_tokens: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'The number of tokens that should surround the highlighted text on each side. Default: 4\n',
            })
            .exactOptional(),
          highlight_start_tag: z
            .string()
            .meta({
              description: 'The start tag used for the highlighted snippets. Default: `<mark>`\n',
            })
            .exactOptional(),
          highlight_end_tag: z
            .string()
            .meta({
              description: 'The end tag used for the highlighted snippets. Default: `</mark>`\n',
            })
            .exactOptional(),
          enable_highlight_v1: z
            .stringbool()
            .default(true)
            .meta({
              description:
                'Flag for enabling/disabling the deprecated, old highlight structure in the response. Default: true\n',
            })
            .exactOptional(),
          enable_analytics: z
            .stringbool()
            .default(true)
            .meta({
              description:
                'Flag for enabling/disabling analytics aggregation for specific search queries (for e.g. those originating from a test script).\n',
            })
            .exactOptional(),
          analytics_tag: z
            .string()
            .meta({
              description:
                'A tag recorded with the analytics events this search query generates.\n',
            })
            .exactOptional(),
          snippet_threshold: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'Field values under this length will be fully highlighted, instead of showing a snippet of relevant portion. Default: 30\n',
            })
            .exactOptional(),
          synonym_sets: z
            .string()
            .meta({
              description: 'List of synonym set names to associate with this search query',
              examples: ['synonym_set_1,synonym_set_2'],
            })
            .exactOptional(),
          drop_tokens_threshold: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'If the number of results found for a specific query is less than this number, Typesense will attempt to drop the tokens in the query until enough results are found. Tokens that have the least individual hits are dropped first. Set to 0 to disable. Default: 10\n',
            })
            .exactOptional(),
          drop_tokens_mode: DropTokensModeSchema.exactOptional(),
          typo_tokens_threshold: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'If the number of results found for a specific query is less than this number, Typesense will attempt to look for tokens with more typos until enough results are found. Default: 100\n',
            })
            .exactOptional(),
          enable_typos_for_alpha_numerical_tokens: z
            .stringbool()
            .meta({
              description:
                'Set this parameter to false to disable typos on alphanumerical query tokens. Default: true.\n',
            })
            .exactOptional(),
          filter_curated_hits: z
            .stringbool()
            .meta({
              description:
                'Whether the filter_by condition of the search query should be applicable to curated results (curation definitions, pinned hits, hidden hits, etc.). Default: false\n',
            })
            .exactOptional(),
          enable_synonyms: z
            .stringbool()
            .meta({
              description:
                'If you have some synonyms defined but want to disable all of them for a particular search query, set enable_synonyms to false. Default: true\n',
            })
            .exactOptional(),
          synonym_prefix: z
            .stringbool()
            .meta({
              description:
                'Allow synonym resolution on word prefixes in the query. Default: false\n',
            })
            .exactOptional(),
          demote_synonym_match: z
            .stringbool()
            .meta({
              description:
                'When set to true, search results that matched via synonyms will be demoted in ranking, appearing below results that have a direct match. Default: false\n',
            })
            .exactOptional(),
          synonym_num_typos: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'Allow synonym resolution on typo-corrected words in the query. Default: 0\n',
            })
            .exactOptional(),
          pinned_hits: z
            .string()
            .meta({
              description:
                "A list of records to unconditionally include in the search results at specific positions. An example use case would be to feature or promote certain items on the top of search results. A list of `record_id:hit_position`. Eg: to include a record with ID 123 at Position 1 and another record with ID 456 at Position 5, you'd specify `123:1,456:5`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
            })
            .exactOptional(),
          hidden_hits: z
            .string()
            .meta({
              description:
                "A list of records to unconditionally hide from search results. A list of `record_id`s to hide. Eg: to hide records with IDs 123 and 456, you'd specify `123,456`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
            })
            .exactOptional(),
          curation_tags: z
            .string()
            .meta({
              description:
                'Comma separated list of tags to trigger the curations rules that match the tags.',
            })
            .exactOptional(),
          highlight_fields: z
            .string()
            .meta({
              description:
                "A list of custom fields that must be highlighted even if you don't query for them\n",
            })
            .exactOptional(),
          rerank_hybrid_matches: z
            .stringbool()
            .default(false)
            .meta({
              description:
                'When true, computes both text match and vector distance scores for all matches in hybrid search. Documents found only through keyword search will get a vector distance score, and documents found only through vector search will get a text match score.\n',
            })
            .exactOptional(),
          split_join_tokens: z
            .string()
            .meta({
              description:
                'Treat space as typo: search for q=basket ball if q=basketball is not found or vice-versa. Splitting/joining of tokens will only be attempted if the original query produces no results. To always trigger this behavior, set value to `always`. To disable, set value to `off`. Default is `fallback`.\n',
            })
            .exactOptional(),
          pre_segmented_query: z
            .stringbool()
            .meta({
              description:
                'You can index content from any logographic language into Typesense if you are able to segment / split the text into space-separated words yourself before indexing and querying.\nSet this parameter to true to do the same\n',
            })
            .exactOptional(),
          preset: z
            .string()
            .meta({
              description:
                'Search using a bunch of search parameters by setting this parameter to the name of the existing Preset.\n',
            })
            .exactOptional(),
          enable_curations: z
            .stringbool()
            .default(false)
            .meta({
              description:
                'If you have some curation sets defined but want to disable all of them during query time, you can do that by setting this parameter to false\n',
            })
            .exactOptional(),
          prioritize_exact_match: z
            .stringbool()
            .default(true)
            .meta({
              description:
                'Set this parameter to true to ensure that an exact match is ranked above the others\n',
            })
            .exactOptional(),
          max_candidates: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'Control the number of words that Typesense considers for typo and prefix searching.\n',
            })
            .exactOptional(),
          prioritize_token_position: z
            .stringbool()
            .default(false)
            .meta({
              description:
                'Make Typesense prioritize documents where the query words appear earlier in the text.\n',
            })
            .exactOptional(),
          prioritize_num_matching_fields: z
            .stringbool()
            .default(true)
            .meta({
              description:
                'Make Typesense prioritize documents where the query words appear in more number of fields.\n',
            })
            .exactOptional(),
          enable_typos_for_numerical_tokens: z
            .stringbool()
            .default(true)
            .meta({ description: 'Make Typesense disable typos for numerical tokens.\n' })
            .exactOptional(),
          exhaustive_search: z
            .stringbool()
            .meta({
              description:
                'Setting this to true will make Typesense consider all prefixes and typo corrections of the words in the query without stopping early when enough results are found (drop_tokens_threshold and typo_tokens_threshold configurations are ignored).\n',
            })
            .exactOptional(),
          search_cutoff_ms: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'Typesense will attempt to return results early if the cutoff time has elapsed. This is not a strict guarantee and facet computation is not bound by this parameter.\n',
            })
            .exactOptional(),
          limit_hits: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'Maximum number of hits that can be fetched from the collection. page * per_page should be less than this number for the search request to return results.\n',
            })
            .exactOptional(),
          use_cache: z
            .stringbool()
            .meta({
              description:
                'Enable server side caching of search query results. By default, caching is disabled.\n',
            })
            .exactOptional(),
          cache_ttl: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'The duration (in seconds) that determines how long the search query is cached. This value can be set on a per-query basis. Default: 60.\n',
            })
            .exactOptional(),
          min_len_1typo: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'Minimum word length for 1-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
            })
            .exactOptional(),
          min_len_2typo: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'Minimum word length for 2-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
            })
            .exactOptional(),
          vector_query: z
            .string()
            .meta({
              description:
                'Vector query expression for fetching documents "closest" to a given query/document vector.\n',
            })
            .exactOptional(),
          remote_embedding_timeout_ms: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({ description: 'Timeout (in milliseconds) for fetching remote embeddings.\n' })
            .exactOptional(),
          remote_embedding_num_tries: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({ description: 'Number of times to retry fetching remote embeddings.\n' })
            .exactOptional(),
          facet_strategy: z
            .string()
            .meta({
              description:
                'Choose the underlying faceting strategy used. Comma separated string of allows values: exhaustive, top_values or automatic (default).\n',
            })
            .exactOptional(),
          stopwords: z
            .string()
            .meta({
              description:
                'Name of the stopwords set to apply for this search, the keywords present in the set will be removed from the search query.\n',
            })
            .exactOptional(),
          facet_return_parent: z
            .string()
            .meta({
              description:
                'Comma separated string of nested facet fields whose parent object should be returned in facet response.\n',
            })
            .exactOptional(),
          facet_sample_percent: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'Percentage of hits that will be used to estimate facet counts. Default: 100.\n',
            })
            .exactOptional(),
          facet_sample_threshold: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'Minimum number of hits above which the facet counts are sampled. Default: 0.\n',
            })
            .exactOptional(),
          facet_sample_slope: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({
              description:
                'Controls how steeply facet_sample_percent falls as the collection grows. facet_sample_threshold should be non-zero for facet_sample_slope to be effective. Default: 0.\n',
            })
            .exactOptional(),
          voice_query: z
            .string()
            .meta({ description: 'The base64 encoded audio file in 16 khz 16-bit WAV format.\n' })
            .exactOptional(),
          conversation: z
            .stringbool()
            .meta({ description: 'Enable conversational search.\n' })
            .exactOptional(),
          conversation_model_id: z
            .string()
            .meta({ description: 'The Id of Conversation Model to be used.\n' })
            .exactOptional(),
          conversation_id: z
            .string()
            .meta({
              description:
                'The Id of a previous conversation to continue, this tells Typesense to include prior context when communicating with the LLM.\n',
            })
            .exactOptional(),
          diversity_lambda: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({
              description:
                'Balances relevance against diversity when a matching curation rule diversifies results: 1 ranks purely by relevance, 0 purely by diversity. Values outside 0 to 1 fall back to the default. Default: 0.5.\n',
            })
            .exactOptional(),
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
                z
                  .string()
                  .meta({
                    examples: [
                      '{"id": "124", "company_name": "Stark Industries", "num_employees": 5215, "country": "US"}\n{"id": "125", "company_name": "Future Technology", "num_employees": 1232,"country": "UK"}\n{"id": "126", "company_name": "Random Corp.", "num_employees": 531,"country": "AU"}\n',
                    ],
                  }),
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
    validator('param', z.object({ collectionName: z.string() })),
    validator(
      'query',
      z.object({
        exportDocumentsParameters: z
          .object({
            filter_by: z
              .string()
              .meta({
                description:
                  'Filter conditions for refining your search results. Separate multiple conditions with &&.',
              })
              .exactOptional(),
            include_fields: z
              .string()
              .meta({
                description: 'List of fields from the document to include in the search result',
              })
              .exactOptional(),
            exclude_fields: z
              .string()
              .meta({
                description: 'List of fields from the document to exclude in the search result',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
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
                z
                  .string()
                  .meta({
                    examples: [
                      '{"success": true}\n{"success": false, "error": "Bad JSON.", "document": "[bad doc"}\n',
                    ],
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
    validator('param', z.object({ collectionName: z.string() })),
    validator(
      'query',
      z.object({
        importDocumentsParameters: z
          .object({
            batch_size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
            return_id: z
              .stringbool()
              .meta({
                description:
                  "Returning the id of the imported documents. If you want the import response to return the ingested document's id in the response, you can use the return_id parameter.",
              })
              .exactOptional(),
            remote_embedding_batch_size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
            remote_embedding_timeout_ms: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  'Timeout (in milliseconds) for fetching remote embeddings. Default: 60000.',
              })
              .exactOptional(),
            remote_embedding_num_tries: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description: 'Number of times to retry fetching remote embeddings. Default: 2.',
              })
              .exactOptional(),
            return_doc: z.stringbool().exactOptional(),
            action: IndexActionSchema.exactOptional(),
            dirty_values: DirtyValuesSchema.exactOptional(),
          })
          .exactOptional(),
      }),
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
              schema: resolver(z.object({}).meta({ description: 'Can be any key-value pair' })),
            },
          },
        },
        '404': {
          description: 'The document or collection was not found',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ collectionName: z.string(), documentId: z.string() })),
    validator(
      'query',
      z.object({
        include_fields: z.string().exactOptional(),
        exclude_fields: z.string().exactOptional(),
      }),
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
              schema: resolver(z.object({}).meta({ description: 'Can be any key-value pair' })),
            },
          },
        },
        '404': {
          description: 'The document or collection was not found',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ collectionName: z.string(), documentId: z.string() })),
    validator('query', z.object({ ignore_not_found: z.stringbool().exactOptional() })),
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
              schema: resolver(z.object({}).meta({ description: 'Can be any key-value pair' })),
            },
          },
        },
        '404': {
          description: 'The document or collection was not found',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ collectionName: z.string(), documentId: z.string() })),
    validator('query', z.object({ dirty_values: DirtyValuesSchema.exactOptional() })),
    validator('json', z.object({}).meta({ description: 'Can be any key-value pair' })),
    (c) => { throw new Error('Not implemented') },
  )
