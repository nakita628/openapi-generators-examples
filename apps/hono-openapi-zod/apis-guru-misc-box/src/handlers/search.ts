import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            schema: resolver(z.xor([SearchResultsSchema, SearchResultsWithSharedLinksSchema])),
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
    z.object({
      query: z.string().exactOptional(),
      scope: z.enum(['user_content', 'enterprise_content']).default('user_content').exactOptional(),
      file_extensions: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      created_at_range: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      updated_at_range: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      size_range: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        )
        .exactOptional(),
      owner_user_ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      recent_updater_user_ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      ancestor_folder_ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      content_types: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['name', 'description', 'file_content', 'comments', 'tag'])),
        )
        .exactOptional(),
      type: z.enum(['file', 'folder', 'web_link']).exactOptional(),
      trash_content: z
        .enum(['non_trashed_only', 'trashed_only'])
        .default('non_trashed_only')
        .exactOptional(),
      mdfilters: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(
              z
                .object({
                  filters: z
                    .intersection(
                      z.intersection(
                        z.union([
                          MetadataFieldFilterStringSchema,
                          z
                            .record(
                              z.string(),
                              z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' &&
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number(),
                                )
                                .meta({
                                  description:
                                    'A mapping between a metadata `float` field key and\nthe value to match search results on.',
                                  examples: [10000],
                                }),
                            )
                            .meta({
                              description:
                                'Specifies which `float` field on the template to filter the search\nresults by.',
                              examples: [{ contractValue: 10000 }],
                            }),
                          z
                            .record(
                              z.string(),
                              z
                                .preprocess(
                                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                  z.array(z.string()),
                                )
                                .meta({
                                  description:
                                    'A mapping between a metadata `multiSelect` field key and\nthe one or more values to match search results on.\n\nWhen performing a search, the query will essentially\nperform an `OR` operation to match any template where any of\nthe provided values match this field.',
                                  examples: [['online', 'enterprise']],
                                }),
                            )
                            .meta({
                              description:
                                'Specifies the values to match for a `multiSelect` metadata\nfield. When performing a search, the query will essentially\nperform an `OR` operation to match any template where any of\nthe provided values match this field.',
                              examples: [{ category: ['online', 'enterprise'] }],
                            }),
                          z
                            .record(
                              z.string(),
                              z
                                .object({
                                  gt: z
                                    .preprocess(
                                      (val) =>
                                        typeof val === 'string' &&
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                          ? Number(val)
                                          : val,
                                      z.number(),
                                    )
                                    .meta({
                                      description:
                                        'Specifies the (inclusive) lower bound for the metadata field\nvalue. The value of a field must be greater than (`gt`) or\nequal to this value for the search query to match this\ntemplate.',
                                      examples: [100000],
                                    })
                                    .exactOptional(),
                                  lt: z
                                    .preprocess(
                                      (val) =>
                                        typeof val === 'string' &&
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                          ? Number(val)
                                          : val,
                                      z.number(),
                                    )
                                    .meta({
                                      description:
                                        'Specifies the (inclusive) upper bound for the metadata field\nvalue. The value of a field must be lower than (`lt`) or\nequal to this value for the search query to match this\ntemplate.',
                                      examples: [200000],
                                    })
                                    .exactOptional(),
                                })
                                .meta({
                                  description:
                                    'Specifies which `float` field on the template to filter the search\nresults by, specifying a range of values that can match.',
                                  examples: [{ gt: 100000, lt: 200000 }],
                                }),
                            )
                            .meta({
                              description:
                                'Specifies which `float` field on the template to filter the search\nresults by, specifying a range of values that can match.',
                              examples: [{ contractValue: { gt: 100000, lt: 200000 } }],
                            }),
                          MetadataFieldFilterDateRangeSchema,
                        ]),
                        z
                          .any()
                          .meta({
                            description:
                              'Specifies which fields on the template to filter the search\nresults by. When more than one field is specified, the query\nperforms a logical `AND` to ensure that the instance of the\ntemplate matches each of the fields specified.',
                          }),
                      ),
                      z.any().meta({ examples: [{ category: 'online', contractValue: 1000000 }] }),
                    )
                    .exactOptional(),
                  scope: z
                    .enum(['global', 'enterprise', 'enterprise_{enterprise_id}'])
                    .meta({
                      description:
                        'Specifies the scope of the template to filter search results by.\n\nThis will be `enterprise_{enterprise_id}` for templates defined\nfor use in this enterprise, and `global` for general templates\nthat are available to all enterprises using Box.',
                      examples: ['enterprise'],
                    })
                    .exactOptional(),
                  templateKey: z
                    .string()
                    .meta({
                      description:
                        "The key of the template to filter search results by.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: e://get-metadata-templates-enterprise\n[file]: e://get-files-id-metadata\n[folder]: e://get-folders-id-metadata",
                      examples: ['contract'],
                    })
                    .exactOptional(),
                })
                .meta({ description: 'A metadata template to filter the search results by.' }),
            )
            .length(1),
        )
        .meta({
          description:
            'A list of metadata templates to filter the search results by.\n\nRequired unless `query` parameter is defined.',
        })
        .exactOptional(),
      sort: z.enum(['modified_at', 'relevance']).default('relevance').exactOptional(),
      direction: z.enum(['DESC', 'ASC']).default('DESC').exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(200n)).default(30n).exactOptional(),
      include_recent_shared_links: z.stringbool().default(false).exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
