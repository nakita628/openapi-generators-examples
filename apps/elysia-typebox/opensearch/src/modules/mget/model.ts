import { t, type UnwrapSchema } from 'elysia'
import {
  CommonIdsSchema,
  CoreMgetOperationSchema,
  CoreMgetResponseItemSchema,
} from '../../components/schemas'

export const MgetModel = {
  mget0Query: t.Object({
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
  mget0Body: t.Object(
    {
      docs: t.Optional(
        t.Array(CoreMgetOperationSchema, {
          description:
            'The documents you want to retrieve. Required if no index is specified in the request URI.',
        }),
      ),
      ids: t.Optional(CommonIdsSchema),
    },
    {
      description:
        'Document identifiers; can be either `docs` (containing full document information) or `ids` (when index is provided in the URL.',
    },
  ),
  mget0Response200: t.Object({ docs: t.Array(CoreMgetResponseItemSchema) }),
  mget1Query: t.Object({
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
  mget1Body: t.Object(
    {
      docs: t.Optional(
        t.Array(CoreMgetOperationSchema, {
          description:
            'The documents you want to retrieve. Required if no index is specified in the request URI.',
        }),
      ),
      ids: t.Optional(CommonIdsSchema),
    },
    {
      description:
        'Document identifiers; can be either `docs` (containing full document information) or `ids` (when index is provided in the URL.',
    },
  ),
  mget1Response200: t.Object({ docs: t.Array(CoreMgetResponseItemSchema) }),
  mget2Params: t.Object({ alias: t.String() }),
  mget2Query: t.Object({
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
  mget2Body: t.Object(
    {
      docs: t.Optional(
        t.Array(CoreMgetOperationSchema, {
          description:
            'The documents you want to retrieve. Required if no index is specified in the request URI.',
        }),
      ),
      ids: t.Optional(CommonIdsSchema),
    },
    {
      description:
        'Document identifiers; can be either `docs` (containing full document information) or `ids` (when index is provided in the URL.',
    },
  ),
  mget2Response200: t.Object({ docs: t.Array(CoreMgetResponseItemSchema) }),
  mget3Params: t.Object({ alias: t.String() }),
  mget3Query: t.Object({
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
  mget3Body: t.Object(
    {
      docs: t.Optional(
        t.Array(CoreMgetOperationSchema, {
          description:
            'The documents you want to retrieve. Required if no index is specified in the request URI.',
        }),
      ),
      ids: t.Optional(CommonIdsSchema),
    },
    {
      description:
        'Document identifiers; can be either `docs` (containing full document information) or `ids` (when index is provided in the URL.',
    },
  ),
  mget3Response200: t.Object({ docs: t.Array(CoreMgetResponseItemSchema) }),
} as const

export type MgetModel = { [k in keyof typeof MgetModel]: UnwrapSchema<(typeof MgetModel)[k]> }
