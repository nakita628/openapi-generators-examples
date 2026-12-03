import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClientErrorSchema,
  MetadataFieldFilterDateRangeSchema,
  SearchResultsResponseSchema,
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
    operationId: 'get_search',
    summary: 'Search for content',
    description:
      'Searches for files, folders, web links, and shared files across the\nusers content or across the entire enterprise.',
    responses: {
      '200': {
        description:
          'Returns a collection of search results. If there are no matching\nsearch results, the `entries` array will be empty.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(SearchResultsResponseSchema)) },
        },
      },
      '400': {
        description:
          'Returns an error when the request was not valid. This can have multiple\nreasons and the `context_info` object will provide you with more details.\n\n* `missing_parameter` - Please provide at least the `query` or `mdfilters`\n  query parameter in a search.\n* `invalid_parameter` - Any of the fields might not be in the right\n  format. This could for example mean that one of the RFC3339 dates is\n  incorrect, or a string is provided where an integer is expected.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      '403': {
        description:
          'Returns an error when the user does not have the permission to make\nthis API call.\n\n* The developer provided a `scope` of `enterprise_content` but did\n  not request this scope to be enabled for the user through our\n  support channels.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      '404': {
        description:
          'Returns an error when the user does not have access to an item\nmentioned in the request.\n\n* The developer provided a folder ID in `ancestor_folder_ids`\n  that either does not exist or the user does not have access to.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      default: {
        description: 'An unexpected client error.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
    },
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
              Type.Literal('tags'),
            ]),
          ),
        ),
        type: Type.Optional(
          Type.Union([Type.Literal('file'), Type.Literal('folder'), Type.Literal('web_link')]),
        ),
        trash_content: Type.Optional(
          Type.Union(
            [
              Type.Literal('non_trashed_only'),
              Type.Literal('trashed_only'),
              Type.Literal('all_items'),
            ],
            { default: 'non_trashed_only' },
          ),
        ),
        mdfilters: Type.Optional(
          Type.Array(
            Type.Object(
              {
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
                      "The key of the template used to filter search results.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: https://developer.box.com/reference/get-metadata-templates-enterprise\n[file]: https://developer.box.com/reference/get-files-id-metadata\n[folder]: https://developer.box.com/reference/get-folders-id-metadata",
                    examples: ['contract'],
                  }),
                ),
                filters: Type.Optional(
                  Type.Record(
                    Type.String(),
                    Type.Intersect([
                      Type.Union(
                        [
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
                          Type.Array(Type.String(), {
                            description:
                              'Specifies the values to match for a `multiSelect` metadata\nfield. When performing a search, the query will essentially\nperform an `OR` operation to match any template where any of\nthe provided values match this field.',
                            examples: [['online', 'enterprise']],
                          }),
                          Type.Object(
                            {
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
                            },
                            {
                              description:
                                'Specifies which `float` field on the template to filter the search\nresults by, specifying a range of values that can match.',
                            },
                          ),
                          MetadataFieldFilterDateRangeSchema,
                        ],
                        { description: 'A value of metadata filter.' },
                      ),
                      Type.Any({ examples: ['online'] }),
                      Type.Any(),
                    ]),
                    {
                      description:
                        'Specifies which fields on the template to filter the search\nresults by. When more than one field is specified, the query\nperforms a logical `AND` to ensure that the instance of the\ntemplate matches each of the fields specified.',
                      examples: [{ category: 'online' }],
                    },
                  ),
                ),
              },
              { description: 'A metadata template used to filter the search results.' },
            ),
            { minItems: 1, maxItems: 1 },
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
        deleter_user_ids: Type.Optional(Type.Array(Type.String())),
        deleted_at_range: Type.Optional(Type.Array(Type.String())),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
