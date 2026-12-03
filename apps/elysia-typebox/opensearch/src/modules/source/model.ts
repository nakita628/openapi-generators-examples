import { t, type UnwrapSchema } from 'elysia'

export const SourceModel = {
  getSource0Params: t.Object({
    id: t.String({ description: 'The unique identifier for a resource.' }),
    alias: t.String(),
  }),
  getSource0Query: t.Object({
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
    preference: t.Optional(t.String({ default: 'random' })),
    realtime: t.Optional(t.Boolean()),
    refresh: t.Optional(
      t.Union([
        t.Boolean({ description: 'Whether to refresh the affected shards immediately.' }),
        t.Literal('false', { description: 'Do not refresh the affected shards.' }),
        t.Literal('true', { description: 'Refresh the affected shards immediately.' }),
        t.Literal('wait_for', {
          description: 'Wait for the changes to become visible before replying.',
        }),
      ]),
    ),
    routing: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    version: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    version_type: t.Optional(
      t.Union([
        t.Literal('external', {
          description: 'The version number must be greater than the current version.',
        }),
        t.Literal('external_gte', {
          description: 'The version number must be greater than or equal to the current version.',
        }),
        t.Literal('internal', {
          description: 'The version number is managed internally by OpenSearch.',
        }),
      ]),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  existsSource0Params: t.Object({
    id: t.String({ description: 'The unique identifier for a resource.' }),
    alias: t.String(),
  }),
  existsSource0Query: t.Object({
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
    preference: t.Optional(t.String({ default: 'random' })),
    realtime: t.Optional(t.Boolean()),
    refresh: t.Optional(
      t.Union([
        t.Boolean({ description: 'Whether to refresh the affected shards immediately.' }),
        t.Literal('false', { description: 'Do not refresh the affected shards.' }),
        t.Literal('true', { description: 'Refresh the affected shards immediately.' }),
        t.Literal('wait_for', {
          description: 'Wait for the changes to become visible before replying.',
        }),
      ]),
    ),
    routing: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    version: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    version_type: t.Optional(
      t.Union([
        t.Literal('external', {
          description: 'The version number must be greater than the current version.',
        }),
        t.Literal('external_gte', {
          description: 'The version number must be greater than or equal to the current version.',
        }),
        t.Literal('internal', {
          description: 'The version number is managed internally by OpenSearch.',
        }),
      ]),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
} as const

export type SourceModel = { [k in keyof typeof SourceModel]: UnwrapSchema<(typeof SourceModel)[k]> }
