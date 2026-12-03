import { t, type UnwrapSchema } from 'elysia'
import {
  CommonQueryDslQueryContainerSchema,
  CommonIdSchema,
  CommonIndexNameSchema,
  CommonInlineGetSchema,
  CommonTDocumentSchema,
  CommonTypeSchema,
  CoreExplainExplanationSchema,
} from '../../components/schemas'

export const ExplainModel = {
  explain0Params: t.Object({
    id: t.String({ description: 'The unique identifier for a resource.' }),
    alias: t.String(),
  }),
  explain0Query: t.Object({
    _source: t.Optional(
      t.Union(
        [
          t.Boolean({ title: 'fetch' }),
          t.Union(
            [
              t.String({
                description:
                  'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
              }),
              t.Array(
                t.String({
                  description:
                    'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
                }),
              ),
            ],
            {
              title: 'fields',
              description:
                'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            },
          ),
        ],
        {
          description:
            'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
        },
      ),
    ),
    _source_excludes: t.Optional(
      t.Union(
        [
          t.String({
            description:
              'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
          }),
          t.Array(
            t.String({
              description:
                'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
            }),
          ),
        ],
        {
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    _source_includes: t.Optional(
      t.Union(
        [
          t.String({
            description:
              'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
          }),
          t.Array(
            t.String({
              description:
                'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
            }),
          ),
        ],
        {
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    analyze_wildcard: t.Optional(t.Boolean({ default: false })),
    analyzer: t.Optional(t.String()),
    default_operator: t.Optional(t.UnionEnum(['and', 'AND', 'or', 'OR'], { default: undefined })),
    df: t.Optional(t.String({ default: '_all' })),
    lenient: t.Optional(t.Boolean()),
    preference: t.Optional(t.String({ default: 'random' })),
    q: t.Optional(t.String()),
    routing: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    stored_fields: t.Optional(
      t.Union(
        [
          t.String({
            description:
              'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
          }),
          t.Array(
            t.String({
              description:
                'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
            }),
          ),
        ],
        {
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  explain0Body: t.Object(
    { query: t.Optional(CommonQueryDslQueryContainerSchema) },
    { description: 'The query definition using the Query DSL' },
  ),
  explain0Response200: t.Object({
    _type: t.Optional(CommonTypeSchema),
    _index: CommonIndexNameSchema,
    _id: CommonIdSchema,
    matched: t.Boolean(),
    explanation: t.Optional(CoreExplainExplanationSchema),
    get: t.Optional(
      t.Intersect([
        CommonInlineGetSchema,
        t.Object({ _source: t.Optional(CommonTDocumentSchema) }),
      ]),
    ),
  }),
  explain1Params: t.Object({
    id: t.String({ description: 'The unique identifier for a resource.' }),
    alias: t.String(),
  }),
  explain1Query: t.Object({
    _source: t.Optional(
      t.Union(
        [
          t.Boolean({ title: 'fetch' }),
          t.Union(
            [
              t.String({
                description:
                  'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
              }),
              t.Array(
                t.String({
                  description:
                    'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
                }),
              ),
            ],
            {
              title: 'fields',
              description:
                'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
            },
          ),
        ],
        {
          description:
            'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
        },
      ),
    ),
    _source_excludes: t.Optional(
      t.Union(
        [
          t.String({
            description:
              'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
          }),
          t.Array(
            t.String({
              description:
                'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
            }),
          ),
        ],
        {
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    _source_includes: t.Optional(
      t.Union(
        [
          t.String({
            description:
              'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
          }),
          t.Array(
            t.String({
              description:
                'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
            }),
          ),
        ],
        {
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    analyze_wildcard: t.Optional(t.Boolean({ default: false })),
    analyzer: t.Optional(t.String()),
    default_operator: t.Optional(t.UnionEnum(['and', 'AND', 'or', 'OR'], { default: undefined })),
    df: t.Optional(t.String({ default: '_all' })),
    lenient: t.Optional(t.Boolean()),
    preference: t.Optional(t.String({ default: 'random' })),
    q: t.Optional(t.String()),
    routing: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    stored_fields: t.Optional(
      t.Union(
        [
          t.String({
            description:
              'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
          }),
          t.Array(
            t.String({
              description:
                'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
            }),
          ),
        ],
        {
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  explain1Body: t.Object(
    { query: t.Optional(CommonQueryDslQueryContainerSchema) },
    { description: 'The query definition using the Query DSL' },
  ),
  explain1Response200: t.Object({
    _type: t.Optional(CommonTypeSchema),
    _index: CommonIndexNameSchema,
    _id: CommonIdSchema,
    matched: t.Boolean(),
    explanation: t.Optional(CoreExplainExplanationSchema),
    get: t.Optional(
      t.Intersect([
        CommonInlineGetSchema,
        t.Object({ _source: t.Optional(CommonTDocumentSchema) }),
      ]),
    ),
  }),
} as const

export type ExplainModel = {
  [k in keyof typeof ExplainModel]: UnwrapSchema<(typeof ExplainModel)[k]>
}
