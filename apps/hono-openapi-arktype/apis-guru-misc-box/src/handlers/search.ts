import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ClientErrorSchema,
  MetadataFieldFilterDateRangeSchema,
  MetadataFieldFilterStringSchema,
  SearchResultsSchema,
  SearchResultsWithSharedLinksSchema,
} from '../components'

export const searchHandler = new Hono().get(
  '/search',
  describeRoute({
    description:
      'Searches for files, folders, web links, and shared files across the\nusers content or across the entire enterprise.',
    operationId: 'get_search',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(type(SearchResultsSchema).or(SearchResultsWithSharedLinksSchema)),
          },
        },
        description:
          'Returns a collection of search results. If there are no matching\nsearch results, the `entries` array will be empty.',
      },
      '400': {
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        description:
          'Returns an error when the request was not valid. This can have multiple\nreasons and the `context_info` object will provide you with more details.\n\n* `missing_parameter` - Please provide at least the `query` or `mdfilters`\n  query parameter in a search.\n* `invalid_parameter` - Any of the fields might not be in the right\n  format. This could for example mean that one of the RFC3339 dates is\n  incorrect, or a string is provided where an integer is expected.',
      },
      '403': {
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        description:
          'Returns an error when the user does not have the permission to make\nthis API call.\n\n* The developer provided a `scope` of `enterprise_content` but did\n  not request this scope to be enabled for the user through our\n  support channels.',
      },
      '404': {
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        description:
          'Returns an error when the user does not have access to an item\nmentioned in the request.\n\n* The developer provided a folder ID in `ancestor_folder_ids`\n  that either does not exist or the user does not have access to.',
      },
      default: {
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        description: 'An unexpected client error.',
      },
    },
    summary: 'Search for content',
    tags: ['Search'],
  }),
  validator(
    'query',
    type({
      'query?': 'string',
      'scope?': "'user_content' | 'enterprise_content'",
      'file_extensions?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'created_at_range?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'updated_at_range?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'size_range?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'owner_user_ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'recent_updater_user_ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ancestor_folder_ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'content_types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'name' | 'description' | 'file_content' | 'comments' | 'tag'").array(),
      ),
      'type?': "'file' | 'folder' | 'web_link'",
      'trash_content?': "'non_trashed_only' | 'trashed_only'",
      'mdfilters?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type({
                'filters?': type(
                  type(
                    type('unknown').pipe((data, ctx) => {
                      for (const branch of [
                        MetadataFieldFilterStringSchema,
                        type({
                          '[string]': type('string')
                            .pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                data,
                              )
                                ? Number(data)
                                : Number.NaN
                              return Number.isFinite(value) ? value : ctx.error('a number')
                            })
                            .describe(
                              'A mapping between a metadata `float` field key and\nthe value to match search results on.',
                            ),
                        }).describe(
                          'Specifies which `float` field on the template to filter the search\nresults by.',
                        ),
                        type({
                          '[string]': type('unknown')
                            .pipe((data) =>
                              data === undefined || Array.isArray(data) ? data : [data],
                            )
                            .to('string[]')
                            .describe(
                              'A mapping between a metadata `multiSelect` field key and\nthe one or more values to match search results on.\n\nWhen performing a search, the query will essentially\nperform an `OR` operation to match any template where any of\nthe provided values match this field.',
                            ),
                        }).describe(
                          'Specifies the values to match for a `multiSelect` metadata\nfield. When performing a search, the query will essentially\nperform an `OR` operation to match any template where any of\nthe provided values match this field.',
                        ),
                        type({
                          '[string]': type({
                            'gt?': type('string')
                              .pipe((data, ctx) => {
                                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                  data,
                                )
                                  ? Number(data)
                                  : Number.NaN
                                return Number.isFinite(value) ? value : ctx.error('a number')
                              })
                              .describe(
                                'Specifies the (inclusive) lower bound for the metadata field\nvalue. The value of a field must be greater than (`gt`) or\nequal to this value for the search query to match this\ntemplate.',
                              ),
                            'lt?': type('string')
                              .pipe((data, ctx) => {
                                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                  data,
                                )
                                  ? Number(data)
                                  : Number.NaN
                                return Number.isFinite(value) ? value : ctx.error('a number')
                              })
                              .describe(
                                'Specifies the (inclusive) upper bound for the metadata field\nvalue. The value of a field must be lower than (`lt`) or\nequal to this value for the search query to match this\ntemplate.',
                              ),
                          }).describe(
                            'Specifies which `float` field on the template to filter the search\nresults by, specifying a range of values that can match.',
                          ),
                        }).describe(
                          'Specifies which `float` field on the template to filter the search\nresults by, specifying a range of values that can match.',
                        ),
                        MetadataFieldFilterDateRangeSchema,
                      ]) {
                        const out = branch(data)
                        if (!(out instanceof type.errors)) return out
                      }
                      return ctx.error('one of the members')
                    }),
                  ).and(
                    type('unknown').describe(
                      'Specifies which fields on the template to filter the search\nresults by. When more than one field is specified, the query\nperforms a logical `AND` to ensure that the instance of the\ntemplate matches each of the fields specified.',
                    ),
                  ),
                ).and('unknown'),
                'scope?': type("'global' | 'enterprise' | 'enterprise_{enterprise_id}'").describe(
                  'Specifies the scope of the template to filter search results by.\n\nThis will be `enterprise_{enterprise_id}` for templates defined\nfor use in this enterprise, and `global` for general templates\nthat are available to all enterprises using Box.',
                ),
                'templateKey?': type('string').describe(
                  "The key of the template to filter search results by.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: e://get-metadata-templates-enterprise\n[file]: e://get-files-id-metadata\n[folder]: e://get-folders-id-metadata",
                ),
              }).describe('A metadata template to filter the search results by.'),
            ).array(),
          ).and(type('unknown[] == 1')),
        )
        .describe(
          'A list of metadata templates to filter the search results by.\n\nRequired unless `query` parameter is defined.',
        ),
      'sort?': "'modified_at' | 'relevance'",
      'direction?': "'DESC' | 'ASC'",
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 200n || ctx.mustBe('at most 200')),
      'include_recent_shared_links?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
