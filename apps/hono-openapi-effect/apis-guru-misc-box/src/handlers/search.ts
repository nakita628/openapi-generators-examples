import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Union([SearchResultsSchema, SearchResultsWithSharedLinksSchema]),
              ),
            ),
          },
        },
        description:
          'Returns a collection of search results. If there are no matching\nsearch results, the `entries` array will be empty.',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
        },
        description:
          'Returns an error when the request was not valid. This can have multiple\nreasons and the `context_info` object will provide you with more details.\n\n* `missing_parameter` - Please provide at least the `query` or `mdfilters`\n  query parameter in a search.\n* `invalid_parameter` - Any of the fields might not be in the right\n  format. This could for example mean that one of the RFC3339 dates is\n  incorrect, or a string is provided where an integer is expected.',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
        },
        description:
          'Returns an error when the user does not have the permission to make\nthis API call.\n\n* The developer provided a `scope` of `enterprise_content` but did\n  not request this scope to be enabled for the user through our\n  support channels.',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
        },
        description:
          'Returns an error when the user does not have access to an item\nmentioned in the request.\n\n* The developer provided a folder ID in `ancestor_folder_ids`\n  that either does not exist or the user does not have access to.',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
        },
        description: 'An unexpected client error.',
      },
    },
    summary: 'Search for content',
    tags: ['Search'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        query: Schema.optionalKey(Schema.String),
        scope: Schema.Literals(['user_content', 'enterprise_content']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('user_content')),
        ),
        file_extensions: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        created_at_range: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        updated_at_range: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        size_range: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt()),
              ),
            ),
          ),
        ),
        owner_user_ids: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        recent_updater_user_ids: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        ancestor_folder_ids: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        content_types: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals(['name', 'description', 'file_content', 'comments', 'tag']),
              ),
            ),
          ),
        ),
        type: Schema.optionalKey(Schema.Literals(['file', 'folder', 'web_link'])),
        trash_content: Schema.Literals(['non_trashed_only', 'trashed_only']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('non_trashed_only')),
        ),
        mdfilters: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Struct({
                  filters: Schema.optionalKey(
                    Schema.Union([
                      MetadataFieldFilterStringSchema,
                      Schema.Record(
                        Schema.String,
                        Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({
                            description:
                              'A mapping between a metadata `float` field key and\nthe value to match search results on.',
                            jsonSchemaExamples: [10000],
                          }),
                      ).annotate({
                        description:
                          'Specifies which `float` field on the template to filter the search\nresults by.',
                        jsonSchemaExamples: [{ contractValue: 10000 }],
                      }),
                      Schema.Record(
                        Schema.String,
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(Schema.Array(Schema.String)),
                        ).annotate({
                          description:
                            'A mapping between a metadata `multiSelect` field key and\nthe one or more values to match search results on.\n\nWhen performing a search, the query will essentially\nperform an `OR` operation to match any template where any of\nthe provided values match this field.',
                          jsonSchemaExamples: [['online', 'enterprise']],
                        }),
                      ).annotate({
                        description:
                          'Specifies the values to match for a `multiSelect` metadata\nfield. When performing a search, the query will essentially\nperform an `OR` operation to match any template where any of\nthe provided values match this field.',
                        jsonSchemaExamples: [{ category: ['online', 'enterprise'] }],
                      }),
                      Schema.Record(
                        Schema.String,
                        Schema.Struct({
                          gt: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            )
                              .pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              )
                              .annotate({
                                description:
                                  'Specifies the (inclusive) lower bound for the metadata field\nvalue. The value of a field must be greater than (`gt`) or\nequal to this value for the search query to match this\ntemplate.',
                                jsonSchemaExamples: [100000],
                              }),
                          ),
                          lt: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            )
                              .pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              )
                              .annotate({
                                description:
                                  'Specifies the (inclusive) upper bound for the metadata field\nvalue. The value of a field must be lower than (`lt`) or\nequal to this value for the search query to match this\ntemplate.',
                                jsonSchemaExamples: [200000],
                              }),
                          ),
                        }).annotate({
                          description:
                            'Specifies which `float` field on the template to filter the search\nresults by, specifying a range of values that can match.',
                          jsonSchemaExamples: [{ gt: 100000, lt: 200000 }],
                        }),
                      ).annotate({
                        description:
                          'Specifies which `float` field on the template to filter the search\nresults by, specifying a range of values that can match.',
                        jsonSchemaExamples: [{ contractValue: { gt: 100000, lt: 200000 } }],
                      }),
                      MetadataFieldFilterDateRangeSchema,
                    ]).check(
                      Schema.makeFilter((input) =>
                        Schema.is(
                          Schema.Unknown.annotate({
                            description:
                              'Specifies which fields on the template to filter the search\nresults by. When more than one field is specified, the query\nperforms a logical `AND` to ensure that the instance of the\ntemplate matches each of the fields specified.',
                          }),
                        )(input),
                      ),
                      Schema.makeFilter((input) =>
                        Schema.is(
                          Schema.Unknown.annotate({
                            jsonSchemaExamples: [{ category: 'online', contractValue: 1000000 }],
                          }),
                        )(input),
                      ),
                    ),
                  ),
                  scope: Schema.optionalKey(
                    Schema.Literals([
                      'global',
                      'enterprise',
                      'enterprise_{enterprise_id}',
                    ]).annotate({
                      description:
                        'Specifies the scope of the template to filter search results by.\n\nThis will be `enterprise_{enterprise_id}` for templates defined\nfor use in this enterprise, and `global` for general templates\nthat are available to all enterprises using Box.',
                      jsonSchemaExamples: ['enterprise'],
                    }),
                  ),
                  templateKey: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The key of the template to filter search results by.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: e://get-metadata-templates-enterprise\n[file]: e://get-files-id-metadata\n[folder]: e://get-folders-id-metadata",
                      jsonSchemaExamples: ['contract'],
                    }),
                  ),
                }).annotate({
                  description: 'A metadata template to filter the search results by.',
                }),
              ).check(Schema.isBetweenLength(1, 1)),
            ),
          ).annotate({
            description:
              'A list of metadata templates to filter the search results by.\n\nRequired unless `query` parameter is defined.',
          }),
        ),
        sort: Schema.Literals(['modified_at', 'relevance']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('relevance')),
        ),
        direction: Schema.Literals(['DESC', 'ASC']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('DESC')),
        ),
        limit: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isLessThanOrEqualToBigInt(200n),
        ).pipe(Schema.withDecodingDefaultType(Effect.succeed(30n))),
        include_recent_shared_links: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        fields: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        offset: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
