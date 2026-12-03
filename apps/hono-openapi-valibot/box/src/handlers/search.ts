import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ClientErrorSchema,
  MetadataFieldFilterDateRangeSchema,
  SearchResultsResponseSchema,
} from '../components'

export const searchHandler = new Hono().get(
  '/search',
  describeRoute({
    operationId: 'get_search',
    summary: 'Search for content',
    description:
      'Searches for files, folders, web links, and shared files across the\nusers content or across the entire enterprise.',
    responses: {
      '200': {
        description:
          'Returns a collection of search results. If there are no matching\nsearch results, the `entries` array will be empty.',
        content: { 'application/json': { schema: resolver(SearchResultsResponseSchema) } },
      },
      '400': {
        description:
          'Returns an error when the request was not valid. This can have multiple\nreasons and the `context_info` object will provide you with more details.\n\n* `missing_parameter` - Please provide at least the `query` or `mdfilters`\n  query parameter in a search.\n* `invalid_parameter` - Any of the fields might not be in the right\n  format. This could for example mean that one of the RFC3339 dates is\n  incorrect, or a string is provided where an integer is expected.',
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
      },
      '403': {
        description:
          'Returns an error when the user does not have the permission to make\nthis API call.\n\n* The developer provided a `scope` of `enterprise_content` but did\n  not request this scope to be enabled for the user through our\n  support channels.',
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
      },
      '404': {
        description:
          'Returns an error when the user does not have access to an item\nmentioned in the request.\n\n* The developer provided a folder ID in `ancestor_folder_ids`\n  that either does not exist or the user does not have access to.',
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
      },
      default: {
        description: 'An unexpected client error.',
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
      },
    },
    tags: ['Search'],
  }),
  validator(
    'query',
    v.object({
      query: v.optional(v.string()),
      scope: v.optional(v.picklist(['user_content', 'enterprise_content']), 'user_content'),
      file_extensions: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      created_at_range: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      updated_at_range: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      size_range: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      owner_user_ids: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      recent_updater_user_ids: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      ancestor_folder_ids: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      content_types: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['name', 'description', 'file_content', 'comments', 'tags'])),
        ),
      ),
      type: v.optional(v.picklist(['file', 'folder', 'web_link'])),
      trash_content: v.optional(
        v.picklist(['non_trashed_only', 'trashed_only', 'all_items']),
        'non_trashed_only',
      ),
      mdfilters: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  scope: v.pipe(
                    v.picklist(['global', 'enterprise', 'enterprise_{enterprise_id}']),
                    v.description(
                      'Specifies the scope of the template to filter search results by.\n\nThis will be `enterprise_{enterprise_id}` for templates defined\nfor use in this enterprise, and `global` for general templates\nthat are available to all enterprises using Box.',
                    ),
                    v.metadata({ examples: ['enterprise'] }),
                  ),
                  templateKey: v.pipe(
                    v.string(),
                    v.description(
                      "The key of the template used to filter search results.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: https://developer.box.com/reference/get-metadata-templates-enterprise\n[file]: https://developer.box.com/reference/get-files-id-metadata\n[folder]: https://developer.box.com/reference/get-folders-id-metadata",
                    ),
                    v.metadata({ examples: ['contract'] }),
                  ),
                  filters: v.pipe(
                    v.record(
                      v.string(),
                      v.intersect([
                        v.pipe(
                          v.union([
                            v.string(),
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                            ),
                            v.pipe(
                              v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(v.string()),
                              ),
                              v.description(
                                'Specifies the values to match for a `multiSelect` metadata\nfield. When performing a search, the query will essentially\nperform an `OR` operation to match any template where any of\nthe provided values match this field.',
                              ),
                              v.metadata({ examples: [['online', 'enterprise']] }),
                            ),
                            v.pipe(
                              v.partial(
                                v.object({
                                  lt: v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                      v.metadata({ type: 'number' }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.finite(),
                                    ),
                                    v.description(
                                      'Specifies the (inclusive) upper bound for the metadata field\nvalue. The value of a field must be lower than (`lt`) or\nequal to this value for the search query to match this\ntemplate.',
                                    ),
                                    v.metadata({ examples: [200000] }),
                                  ),
                                  gt: v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                      v.metadata({ type: 'number' }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.finite(),
                                    ),
                                    v.description(
                                      'Specifies the (inclusive) lower bound for the metadata field\nvalue. The value of a field must be greater than (`gt`) or\nequal to this value for the search query to match this\ntemplate.',
                                    ),
                                    v.metadata({ examples: [100000] }),
                                  ),
                                }),
                              ),
                              v.description(
                                'Specifies which `float` field on the template to filter the search\nresults by, specifying a range of values that can match.',
                              ),
                            ),
                            MetadataFieldFilterDateRangeSchema,
                          ]),
                          v.description('A value of metadata filter.'),
                        ),
                        v.pipe(v.any(), v.metadata({ examples: ['online'] })),
                        v.any(),
                      ]),
                    ),
                    v.description(
                      'Specifies which fields on the template to filter the search\nresults by. When more than one field is specified, the query\nperforms a logical `AND` to ensure that the instance of the\ntemplate matches each of the fields specified.',
                    ),
                    v.metadata({ examples: [{ category: 'online' }] }),
                  ),
                }),
              ),
              v.description('A metadata template used to filter the search results.'),
            ),
          ),
          v.length(1),
        ),
      ),
      sort: v.optional(v.picklist(['modified_at', 'relevance']), 'relevance'),
      direction: v.optional(v.picklist(['DESC', 'ASC']), 'DESC'),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(200n),
        ),
        '30',
      ),
      include_recent_shared_links: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        '0',
      ),
      deleter_user_ids: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      deleted_at_range: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
