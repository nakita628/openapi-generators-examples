import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClientErrorSchema,
  MetadataFieldFilterDateRangeSchema,
  MetadataFieldFilterMultiSelectSchema,
  MetadataFieldFilterStringSchema,
  SearchResultsSchema,
  SearchResultsWithSharedLinksSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
            schema: resolver(
              toStandardSchemaV1(
                Type.Union([SearchResultsSchema, SearchResultsWithSharedLinksSchema]),
              ),
            ),
          },
        },
        description:
          'Returns a collection of search results. If there are no matching\nsearch results, the `entries` array will be empty.',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
        description:
          'Returns an error when the request was not valid. This can have multiple\nreasons and the `context_info` object will provide you with more details.\n\n* `missing_parameter` - Please provide at least the `query` or `mdfilters`\n  query parameter in a search.\n* `invalid_parameter` - Any of the fields might not be in the right\n  format. This could for example mean that one of the RFC3339 dates is\n  incorrect, or a string is provided where an integer is expected.',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
        description:
          'Returns an error when the user does not have the permission to make\nthis API call.\n\n* The developer provided a `scope` of `enterprise_content` but did\n  not request this scope to be enabled for the user through our\n  support channels.',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
        description:
          'Returns an error when the user does not have access to an item\nmentioned in the request.\n\n* The developer provided a folder ID in `ancestor_folder_ids`\n  that either does not exist or the user does not have access to.',
      },
      default: {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
        description: 'An unexpected client error.',
      },
    },
    summary: 'Search for content',
    tags: ['Search'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        query: Type.Optional(Type.String()),
        scope: Type.Optional(
          Type.Union([Type.Literal('user_content'), Type.Literal('enterprise_content')], {
            default: 'user_content',
          }),
        ),
        file_extensions: Type.Optional(Type.Array(Type.String())),
        created_at_range: Type.Optional(Type.Array(Type.String())),
        updated_at_range: Type.Optional(Type.Array(Type.String())),
        size_range: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        owner_user_ids: Type.Optional(Type.Array(Type.String())),
        recent_updater_user_ids: Type.Optional(Type.Array(Type.String())),
        ancestor_folder_ids: Type.Optional(Type.Array(Type.String())),
        content_types: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('name'),
              Type.Literal('description'),
              Type.Literal('file_content'),
              Type.Literal('comments'),
              Type.Literal('tag'),
            ]),
          ),
        ),
        type: Type.Optional(
          Type.Union([Type.Literal('file'), Type.Literal('folder'), Type.Literal('web_link')]),
        ),
        trash_content: Type.Optional(
          Type.Union([Type.Literal('non_trashed_only'), Type.Literal('trashed_only')], {
            default: 'non_trashed_only',
          }),
        ),
        mdfilters: Type.Optional(
          Type.Array(
            Type.Object(
              {
                filters: Type.Optional(
                  Type.Intersect([
                    Type.Union([
                      MetadataFieldFilterStringSchema,
                      Type.Record(
                        Type.String(),
                        Codec(
                          Type.Refine(
                            Type.String({
                              pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                            }),
                            (value) => Number.isFinite(Number(value)),
                            () => 'must be a finite number',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        {
                          description:
                            'Specifies which `float` field on the template to filter the search\nresults by.',
                          examples: [{ contractValue: 10000 }],
                        },
                      ),
                      MetadataFieldFilterMultiSelectSchema,
                      Type.Record(
                        Type.String(),
                        Type.Object(
                          {
                            gt: Type.Optional(
                              Codec(
                                Type.Refine(
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                            lt: Type.Optional(
                              Codec(
                                Type.Refine(
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                          },
                          {
                            description:
                              'Specifies which `float` field on the template to filter the search\nresults by, specifying a range of values that can match.',
                            examples: [{ gt: 100000, lt: 200000 }],
                          },
                        ),
                        {
                          description:
                            'Specifies which `float` field on the template to filter the search\nresults by, specifying a range of values that can match.',
                          examples: [{ contractValue: { gt: 100000, lt: 200000 } }],
                        },
                      ),
                      MetadataFieldFilterDateRangeSchema,
                    ]),
                    Type.Any({
                      description:
                        'Specifies which fields on the template to filter the search\nresults by. When more than one field is specified, the query\nperforms a logical `AND` to ensure that the instance of the\ntemplate matches each of the fields specified.',
                    }),
                    Type.Any({ examples: [{ category: 'online', contractValue: 1000000 }] }),
                  ]),
                ),
                scope: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('global'),
                      Type.Literal('enterprise'),
                      Type.Literal('enterprise_{enterprise_id}'),
                    ],
                    {
                      description:
                        'Specifies the scope of the template to filter search results by.\n\nThis will be `enterprise_{enterprise_id}` for templates defined\nfor use in this enterprise, and `global` for general templates\nthat are available to all enterprises using Box.',
                      examples: ['enterprise'],
                    },
                  ),
                ),
                templateKey: Type.Optional(
                  Type.String({
                    description:
                      "The key of the template to filter search results by.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: e://get-metadata-templates-enterprise\n[file]: e://get-files-id-metadata\n[folder]: e://get-folders-id-metadata",
                    examples: ['contract'],
                  }),
                ),
              },
              { description: 'A metadata template to filter the search results by.' },
            ),
            {
              minItems: 1,
              maxItems: 1,
              description:
                'A list of metadata templates to filter the search results by.\n\nRequired unless `query` parameter is defined.',
            },
          ),
        ),
        sort: Type.Optional(
          Type.Union([Type.Literal('modified_at'), Type.Literal('relevance')], {
            default: 'relevance',
          }),
        ),
        direction: Type.Optional(
          Type.Union([Type.Literal('DESC'), Type.Literal('ASC')], { default: 'DESC' }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include_recent_shared_links: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        fields: Type.Optional(Type.Array(Type.String())),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
