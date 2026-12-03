import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  MetadataFieldFilterDateRangeSchema,
  MetadataFieldFilterMultiSelectSchema,
  MetadataFieldFilterStringSchema,
} from '../components'

export const searchHandler = new Hono().get(
  '/search',
  tbValidator(
    'query',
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
  (c) => { throw new Error('Not implemented') },
)
