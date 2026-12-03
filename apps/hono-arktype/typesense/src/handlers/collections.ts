import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CollectionSchemaSchema,
  CollectionUpdateSchemaSchema,
  DirtyValuesSchema,
  IndexActionSchema,
  DropTokensModeSchema,
} from '../components'

export const collectionsHandler = new Hono()
  .get(
    '/collections',
    sValidator(
      'query',
      type({
        'getCollectionsParameters?': type({
          'exclude_fields?': type('string').describe(
            'Comma-separated list of fields from the collection to exclude from the response',
          ),
          'limit?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe('Number of collections to fetch. Default: returns all collections.\n'),
          'offset?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe('Identifies the starting point to return collections when paginating.'),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections',
    sValidator(
      'query',
      type({
        'src_name?': 'string',
        'copy_documents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', CollectionSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionName',
    sValidator('param', type({ collectionName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collectionName',
    sValidator('param', type({ collectionName: 'string' })),
    sValidator(
      'query',
      type({
        'compact_store?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/collections/:collectionName',
    sValidator('param', type({ collectionName: 'string' })),
    sValidator('json', CollectionUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionName/documents',
    sValidator('param', type({ collectionName: 'string' })),
    sValidator(
      'query',
      type({
        'action?': IndexActionSchema,
        'dirty_values?': DirtyValuesSchema,
        'remote_embedding_timeout_ms?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'remote_embedding_num_tries?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', type({}).describe('Can be any key-value pair')),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collectionName/documents',
    sValidator('param', type({ collectionName: 'string' })),
    sValidator(
      'query',
      type({
        'deleteDocumentsParameters?': type({
          filter_by: 'string',
          'batch_size?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe(
              'Batch size parameter controls the number of documents that should be deleted at a time. A larger value will speed up deletions, but will impact performance of other operations running on the server.',
            ),
          'ignore_not_found?': type(
            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
          'truncate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'When true, removes all documents from the collection while preserving the collection and its schema.',
            ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/collections/:collectionName/documents',
    sValidator('param', type({ collectionName: 'string' })),
    sValidator('query', type({ 'updateDocumentsParameters?': type({ 'filter_by?': 'string' }) })),
    sValidator('json', type({}).describe('Can be any key-value pair')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionName/documents/search',
    sValidator('param', type({ collectionName: 'string' })),
    sValidator(
      'query',
      type({
        searchParameters: type({
          'q?': type('string').describe(
            'The query text to search for in the collection. Use * as the search string to return all documents. This is typically useful when used in conjunction with filter_by.',
          ),
          'query_by?': type('string').describe(
            'A list of `string` fields that should be queried against. Multiple fields are separated with a comma.',
          ),
          'validate_field_names?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Controls whether Typesense should validate if the fields exist in the schema. When set to false, Typesense will not throw an error if a field is missing. This is useful for programmatic grouping where not all fields may exist.\n',
            ),
          'nl_query?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Whether to use natural language processing to parse the query.'),
          'nl_model_id?': type('string').describe('The ID of the natural language model to use.'),
          'nl_query_prompt_cache_ttl?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe(
              'How long (in seconds) the collection schema prompt sent to the natural language model is cached. Default: 86400.\n',
            ),
          'query_by_weights?': type('string').describe(
            'The relative weight to give each `query_by` field when ranking results. This can be used to boost fields in priority, when looking for matches. Multiple fields are separated with a comma.',
          ),
          'text_match_type?': type('string').describe(
            'In a multi-field matching context, this parameter determines how the representative text match score of a record is calculated. Possible values are max_score (default) or max_weight.',
          ),
          'prefix?': type('string').describe(
            'Boolean field to indicate that the last word in the query should be treated as a prefix, and not as a whole word. This is used for building autocomplete and instant search interfaces. Defaults to true.',
          ),
          'infix?': type('string').describe(
            'If infix index is enabled for this field, infix searching can be done on a per-field basis by sending a comma separated string parameter called infix to the search query. This parameter can have 3 values; `off` infix search is disabled, which is default `always` infix search is performed along with regular search `fallback` infix search is performed if regular search does not produce results',
          ),
          'max_extra_prefix?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe(
              'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
            ),
          'max_extra_suffix?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe(
              'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
            ),
          'filter_by?': type('string').describe(
            'Filter conditions for refining your open api validator search results. Separate multiple conditions with &&.',
          ),
          'enable_lazy_filter?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Applies the filtering operation incrementally / lazily. Set this to true when you are potentially filtering on large values but the tokens in the query are expected to match very few documents. Default: false\n',
            ),
          'max_filter_by_candidates?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe(
              'Controls the number of similar words that Typesense considers during fuzzy search on filter_by values. Useful for controlling prefix matches like company_name:Acm*.',
            ),
          'sort_by?': type('string').describe(
            'A list of numerical fields and their corresponding sort orders that will be used for ordering your results. Up to 3 sort fields can be specified. The text similarity score is exposed as a special `_text_match` field that you can use in the list of sorting fields. If no `sort_by` parameter is specified, results are sorted by `_text_match:desc,default_sorting_field:desc`',
          ),
          'facet_by?': type('string').describe(
            'A list of fields that will be used for faceting your results on. Separate multiple fields with a comma.',
          ),
          'max_facet_values?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe('Maximum number of facet values to be returned.'),
          'facet_query?': type('string').describe(
            'Facet values that are returned can now be filtered via this parameter. The matching facet text is also highlighted. For example, when faceting by `category`, you can set `facet_query=category:shoe` to return only facet values that contain the prefix "shoe".',
          ),
          'facet_query_num_typos?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe('Controls the fuzziness of the facet query filter. Default: 2.\n'),
          'num_typos?': type('string').describe(
            'The number of typographical errors (1 or 2) that would be tolerated. Default: 2\n',
          ),
          'page?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe('Results from this specific page number would be fetched.'),
          'per_page?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe('Number of results to fetch per page. Default: 10'),
          'limit?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe(
              'Number of hits to fetch. Can be used as an alternative to the per_page parameter. Default: 10.\n',
            ),
          'offset?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe(
              'Identifies the starting point to return hits from a result set. Can be used as an alternative to the page parameter.',
            ),
          'group_by?': type('string').describe(
            'You can aggregate search results into groups or buckets by specify one or more `group_by` fields. Separate multiple fields with a comma. To group on a particular field, it must be a faceted field.',
          ),
          'group_limit?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe(
              'Maximum number of hits to be returned for every group. If the `group_limit` is set as `K` then only the top K hits in each group are returned in the response. Default: 3\n',
            ),
          'group_missing_values?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Setting this parameter to true will place all documents that have a null value in the group_by field, into a single group. Setting this parameter to false, will cause each document with a null value in the group_by field to not be grouped with other documents. Default: true\n',
            ),
          'group_max_candidates?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe(
              'Overrides the behavior of group_by queries where found value is an approximation. When group_max_candidates is passed, found will be accurate up until its value.\n',
            ),
          'include_fields?': type('string').describe(
            'List of fields from the document to include in the search result',
          ),
          'exclude_fields?': type('string').describe(
            'List of fields from the document to exclude in the search result',
          ),
          'highlight_full_fields?': type('string').describe(
            'List of fields which should be highlighted fully without snippeting',
          ),
          'highlight_affix_num_tokens?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe(
              'The number of tokens that should surround the highlighted text on each side. Default: 4\n',
            ),
          'highlight_start_tag?': type('string').describe(
            'The start tag used for the highlighted snippets. Default: `<mark>`\n',
          ),
          'highlight_end_tag?': type('string').describe(
            'The end tag used for the highlighted snippets. Default: `</mark>`\n',
          ),
          'enable_highlight_v1?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Flag for enabling/disabling the deprecated, old highlight structure in the response. Default: true\n',
            ),
          'enable_analytics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Flag for enabling/disabling analytics aggregation for specific search queries (for e.g. those originating from a test script).\n',
            ),
          'analytics_tag?': type('string').describe(
            'A tag recorded with the analytics events this search query generates.\n',
          ),
          'snippet_threshold?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe(
              'Field values under this length will be fully highlighted, instead of showing a snippet of relevant portion. Default: 30\n',
            ),
          'synonym_sets?': type('string').describe(
            'List of synonym set names to associate with this search query',
          ),
          'drop_tokens_threshold?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe(
              'If the number of results found for a specific query is less than this number, Typesense will attempt to drop the tokens in the query until enough results are found. Tokens that have the least individual hits are dropped first. Set to 0 to disable. Default: 10\n',
            ),
          'drop_tokens_mode?': DropTokensModeSchema,
          'typo_tokens_threshold?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe(
              'If the number of results found for a specific query is less than this number, Typesense will attempt to look for tokens with more typos until enough results are found. Default: 100\n',
            ),
          'enable_typos_for_alpha_numerical_tokens?': type(
            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
          )
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Set this parameter to false to disable typos on alphanumerical query tokens. Default: true.\n',
            ),
          'filter_curated_hits?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Whether the filter_by condition of the search query should be applicable to curated results (curation definitions, pinned hits, hidden hits, etc.). Default: false\n',
            ),
          'enable_synonyms?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'If you have some synonyms defined but want to disable all of them for a particular search query, set enable_synonyms to false. Default: true\n',
            ),
          'synonym_prefix?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Allow synonym resolution on word prefixes in the query. Default: false\n'),
          'demote_synonym_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'When set to true, search results that matched via synonyms will be demoted in ranking, appearing below results that have a direct match. Default: false\n',
            ),
          'synonym_num_typos?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe(
              'Allow synonym resolution on typo-corrected words in the query. Default: 0\n',
            ),
          'pinned_hits?': type('string').describe(
            "A list of records to unconditionally include in the search results at specific positions. An example use case would be to feature or promote certain items on the top of search results. A list of `record_id:hit_position`. Eg: to include a record with ID 123 at Position 1 and another record with ID 456 at Position 5, you'd specify `123:1,456:5`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
          ),
          'hidden_hits?': type('string').describe(
            "A list of records to unconditionally hide from search results. A list of `record_id`s to hide. Eg: to hide records with IDs 123 and 456, you'd specify `123,456`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
          ),
          'curation_tags?': type('string').describe(
            'Comma separated list of tags to trigger the curations rules that match the tags.',
          ),
          'highlight_fields?': type('string').describe(
            "A list of custom fields that must be highlighted even if you don't query for them\n",
          ),
          'rerank_hybrid_matches?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'When true, computes both text match and vector distance scores for all matches in hybrid search. Documents found only through keyword search will get a vector distance score, and documents found only through vector search will get a text match score.\n',
            ),
          'split_join_tokens?': type('string').describe(
            'Treat space as typo: search for q=basket ball if q=basketball is not found or vice-versa. Splitting/joining of tokens will only be attempted if the original query produces no results. To always trigger this behavior, set value to `always`. To disable, set value to `off`. Default is `fallback`.\n',
          ),
          'pre_segmented_query?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'You can index content from any logographic language into Typesense if you are able to segment / split the text into space-separated words yourself before indexing and querying.\nSet this parameter to true to do the same\n',
            ),
          'preset?': type('string').describe(
            'Search using a bunch of search parameters by setting this parameter to the name of the existing Preset.\n',
          ),
          'enable_curations?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'If you have some curation sets defined but want to disable all of them during query time, you can do that by setting this parameter to false\n',
            ),
          'prioritize_exact_match?': type(
            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
          )
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Set this parameter to true to ensure that an exact match is ranked above the others\n',
            ),
          'max_candidates?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe(
              'Control the number of words that Typesense considers for typo and prefix searching.\n',
            ),
          'prioritize_token_position?': type(
            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
          )
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Make Typesense prioritize documents where the query words appear earlier in the text.\n',
            ),
          'prioritize_num_matching_fields?': type(
            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
          )
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Make Typesense prioritize documents where the query words appear in more number of fields.\n',
            ),
          'enable_typos_for_numerical_tokens?': type(
            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
          )
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Make Typesense disable typos for numerical tokens.\n'),
          'exhaustive_search?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Setting this to true will make Typesense consider all prefixes and typo corrections of the words in the query without stopping early when enough results are found (drop_tokens_threshold and typo_tokens_threshold configurations are ignored).\n',
            ),
          'search_cutoff_ms?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe(
              'Typesense will attempt to return results early if the cutoff time has elapsed. This is not a strict guarantee and facet computation is not bound by this parameter.\n',
            ),
          'limit_hits?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe(
              'Maximum number of hits that can be fetched from the collection. page * per_page should be less than this number for the search request to return results.\n',
            ),
          'use_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Enable server side caching of search query results. By default, caching is disabled.\n',
            ),
          'cache_ttl?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe(
              'The duration (in seconds) that determines how long the search query is cached. This value can be set on a per-query basis. Default: 60.\n',
            ),
          'min_len_1typo?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe(
              'Minimum word length for 1-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
            ),
          'min_len_2typo?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe(
              'Minimum word length for 2-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
            ),
          'vector_query?': type('string').describe(
            'Vector query expression for fetching documents "closest" to a given query/document vector.\n',
          ),
          'remote_embedding_timeout_ms?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe('Timeout (in milliseconds) for fetching remote embeddings.\n'),
          'remote_embedding_num_tries?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe('Number of times to retry fetching remote embeddings.\n'),
          'facet_strategy?': type('string').describe(
            'Choose the underlying faceting strategy used. Comma separated string of allows values: exhaustive, top_values or automatic (default).\n',
          ),
          'stopwords?': type('string').describe(
            'Name of the stopwords set to apply for this search, the keywords present in the set will be removed from the search query.\n',
          ),
          'facet_return_parent?': type('string').describe(
            'Comma separated string of nested facet fields whose parent object should be returned in facet response.\n',
          ),
          'facet_sample_percent?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe(
              'Percentage of hits that will be used to estimate facet counts. Default: 100.\n',
            ),
          'facet_sample_threshold?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe(
              'Minimum number of hits above which the facet counts are sampled. Default: 0.\n',
            ),
          'facet_sample_slope?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            })
            .describe(
              'Controls how steeply facet_sample_percent falls as the collection grows. facet_sample_threshold should be non-zero for facet_sample_slope to be effective. Default: 0.\n',
            ),
          'voice_query?': type('string').describe(
            'The base64 encoded audio file in 16 khz 16-bit WAV format.\n',
          ),
          'conversation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Enable conversational search.\n'),
          'conversation_model_id?': type('string').describe(
            'The Id of Conversation Model to be used.\n',
          ),
          'conversation_id?': type('string').describe(
            'The Id of a previous conversation to continue, this tells Typesense to include prior context when communicating with the LLM.\n',
          ),
          'diversity_lambda?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            })
            .describe(
              'Balances relevance against diversity when a matching curation rule diversifies results: 1 ranks purely by relevance, 0 purely by diversity. Values outside 0 to 1 fall back to the default. Default: 0.5.\n',
            ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionName/documents/export',
    sValidator('param', type({ collectionName: 'string' })),
    sValidator(
      'query',
      type({
        'exportDocumentsParameters?': type({
          'filter_by?': type('string').describe(
            'Filter conditions for refining your search results. Separate multiple conditions with &&.',
          ),
          'include_fields?': type('string').describe(
            'List of fields from the document to include in the search result',
          ),
          'exclude_fields?': type('string').describe(
            'List of fields from the document to exclude in the search result',
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionName/documents/import',
    sValidator('param', type({ collectionName: 'string' })),
    sValidator(
      'query',
      type({
        'importDocumentsParameters?': type({
          'batch_size?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'return_id?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              "Returning the id of the imported documents. If you want the import response to return the ingested document's id in the response, you can use the return_id parameter.",
            ),
          'remote_embedding_batch_size?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'remote_embedding_timeout_ms?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe('Timeout (in milliseconds) for fetching remote embeddings. Default: 60000.'),
          'remote_embedding_num_tries?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe('Number of times to retry fetching remote embeddings. Default: 2.'),
          'return_doc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'action?': IndexActionSchema,
          'dirty_values?': DirtyValuesSchema,
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionName/documents/:documentId',
    sValidator('param', type({ collectionName: 'string', documentId: 'string' })),
    sValidator('query', type({ 'include_fields?': 'string', 'exclude_fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collectionName/documents/:documentId',
    sValidator('param', type({ collectionName: 'string', documentId: 'string' })),
    sValidator(
      'query',
      type({
        'ignore_not_found?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/collections/:collectionName/documents/:documentId',
    sValidator('param', type({ collectionName: 'string', documentId: 'string' })),
    sValidator('query', type({ 'dirty_values?': DirtyValuesSchema })),
    sValidator('json', type({}).describe('Can be any key-value pair')),
    (c) => { throw new Error('Not implemented') },
  )
