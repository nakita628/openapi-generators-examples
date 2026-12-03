import { t, type UnwrapSchema } from 'elysia'
import {
  GlobalBulkOperationContainerSchema,
  GlobalBulkResponseItemSchema,
  GlobalBulkUpdateActionSchema,
} from '../../components/schemas'

export const BulkModel = {
  bulk1Query: t.Object({
    include_source_on_error: t.Optional(t.Boolean({ default: true })),
    list_executed_pipelines: t.Optional(t.Boolean({ default: false })),
    pipeline: t.Optional(t.String()),
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
    routing: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Only to be used in query and path parameters, as the array form is actually a csv',
      }),
    ),
    _source: t.Optional(
      t.Union(
        [
          t.Boolean(),
          t.Union([
            t.String({
              description:
                "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
            }),
            t.Array(
              t.String({
                description:
                  "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
              }),
            ),
          ]),
        ],
        {
          description:
            'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
        },
      ),
    ),
    _source_excludes: t.Optional(
      t.Union([
        t.String({
          description:
            "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
        }),
        t.Array(
          t.String({
            description:
              "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
          }),
        ),
      ]),
    ),
    _source_includes: t.Optional(
      t.Union([
        t.String({
          description:
            "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
        }),
        t.Array(
          t.String({
            description:
              "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
          }),
        ),
      ]),
    ),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    wait_for_active_shards: t.Optional(
      t.Union([t.Number(), t.UnionEnum(['all', 'index-setting'], { default: undefined })]),
    ),
    require_alias: t.Optional(t.Boolean({ default: false })),
    require_data_stream: t.Optional(t.Boolean({ default: false })),
  }),
  bulk1Body: t.Array(
    t.Union([GlobalBulkOperationContainerSchema, GlobalBulkUpdateActionSchema, t.Object({})]),
  ),
  bulk1Response200: t.Object({
    errors: t.Boolean({
      description:
        'If `true`, one or more of the operations in the bulk request did not complete successfully.',
    }),
    items: t.Array(
      t.Record(t.String(), GlobalBulkResponseItemSchema, { minProperties: 1, maxProperties: 1 }),
      {
        description:
          'The result of each operation in the bulk request, in the order they were submitted.',
      },
    ),
    took: t.Number({
      description: 'The length of time, in milliseconds, it took to process the bulk request.',
    }),
    ingest_took: t.Optional(t.Number()),
  }),
  bulkQuery: t.Object({
    include_source_on_error: t.Optional(t.Boolean({ default: true })),
    list_executed_pipelines: t.Optional(t.Boolean({ default: false })),
    pipeline: t.Optional(t.String()),
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
    routing: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Only to be used in query and path parameters, as the array form is actually a csv',
      }),
    ),
    _source: t.Optional(
      t.Union(
        [
          t.Boolean(),
          t.Union([
            t.String({
              description:
                "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
            }),
            t.Array(
              t.String({
                description:
                  "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
              }),
            ),
          ]),
        ],
        {
          description:
            'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
        },
      ),
    ),
    _source_excludes: t.Optional(
      t.Union([
        t.String({
          description:
            "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
        }),
        t.Array(
          t.String({
            description:
              "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
          }),
        ),
      ]),
    ),
    _source_includes: t.Optional(
      t.Union([
        t.String({
          description:
            "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
        }),
        t.Array(
          t.String({
            description:
              "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
          }),
        ),
      ]),
    ),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    wait_for_active_shards: t.Optional(
      t.Union([t.Number(), t.UnionEnum(['all', 'index-setting'], { default: undefined })]),
    ),
    require_alias: t.Optional(t.Boolean({ default: false })),
    require_data_stream: t.Optional(t.Boolean({ default: false })),
  }),
  bulkBody: t.Array(
    t.Union([GlobalBulkOperationContainerSchema, GlobalBulkUpdateActionSchema, t.Object({})]),
  ),
  bulkResponse200: t.Object({
    errors: t.Boolean({
      description:
        'If `true`, one or more of the operations in the bulk request did not complete successfully.',
    }),
    items: t.Array(
      t.Record(t.String(), GlobalBulkResponseItemSchema, { minProperties: 1, maxProperties: 1 }),
      {
        description:
          'The result of each operation in the bulk request, in the order they were submitted.',
      },
    ),
    took: t.Number({
      description: 'The length of time, in milliseconds, it took to process the bulk request.',
    }),
    ingest_took: t.Optional(t.Number()),
  }),
  bulk3Params: t.Object({ alias: t.String() }),
  bulk3Query: t.Object({
    include_source_on_error: t.Optional(t.Boolean({ default: true })),
    list_executed_pipelines: t.Optional(t.Boolean({ default: false })),
    pipeline: t.Optional(t.String()),
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
    routing: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Only to be used in query and path parameters, as the array form is actually a csv',
      }),
    ),
    _source: t.Optional(
      t.Union(
        [
          t.Boolean(),
          t.Union([
            t.String({
              description:
                "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
            }),
            t.Array(
              t.String({
                description:
                  "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
              }),
            ),
          ]),
        ],
        {
          description:
            'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
        },
      ),
    ),
    _source_excludes: t.Optional(
      t.Union([
        t.String({
          description:
            "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
        }),
        t.Array(
          t.String({
            description:
              "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
          }),
        ),
      ]),
    ),
    _source_includes: t.Optional(
      t.Union([
        t.String({
          description:
            "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
        }),
        t.Array(
          t.String({
            description:
              "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
          }),
        ),
      ]),
    ),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    wait_for_active_shards: t.Optional(
      t.Union([t.Number(), t.UnionEnum(['all', 'index-setting'], { default: undefined })]),
    ),
    require_alias: t.Optional(t.Boolean({ default: false })),
    require_data_stream: t.Optional(t.Boolean({ default: false })),
  }),
  bulk3Body: t.Array(
    t.Union([GlobalBulkOperationContainerSchema, GlobalBulkUpdateActionSchema, t.Object({})]),
  ),
  bulk3Response200: t.Object({
    errors: t.Boolean({
      description:
        'If `true`, one or more of the operations in the bulk request did not complete successfully.',
    }),
    items: t.Array(
      t.Record(t.String(), GlobalBulkResponseItemSchema, { minProperties: 1, maxProperties: 1 }),
      {
        description:
          'The result of each operation in the bulk request, in the order they were submitted.',
      },
    ),
    took: t.Number({
      description: 'The length of time, in milliseconds, it took to process the bulk request.',
    }),
    ingest_took: t.Optional(t.Number()),
  }),
  bulk2Params: t.Object({ alias: t.String() }),
  bulk2Query: t.Object({
    include_source_on_error: t.Optional(t.Boolean({ default: true })),
    list_executed_pipelines: t.Optional(t.Boolean({ default: false })),
    pipeline: t.Optional(t.String()),
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
    routing: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Only to be used in query and path parameters, as the array form is actually a csv',
      }),
    ),
    _source: t.Optional(
      t.Union(
        [
          t.Boolean(),
          t.Union([
            t.String({
              description:
                "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
            }),
            t.Array(
              t.String({
                description:
                  "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
              }),
            ),
          ]),
        ],
        {
          description:
            'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUsed as a query parameter along with the `_source_includes` and `_source_excludes` parameters.',
        },
      ),
    ),
    _source_excludes: t.Optional(
      t.Union([
        t.String({
          description:
            "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
        }),
        t.Array(
          t.String({
            description:
              "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
          }),
        ),
      ]),
    ),
    _source_includes: t.Optional(
      t.Union([
        t.String({
          description:
            "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
        }),
        t.Array(
          t.String({
            description:
              "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
          }),
        ),
      ]),
    ),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    wait_for_active_shards: t.Optional(
      t.Union([t.Number(), t.UnionEnum(['all', 'index-setting'], { default: undefined })]),
    ),
    require_alias: t.Optional(t.Boolean({ default: false })),
    require_data_stream: t.Optional(t.Boolean({ default: false })),
  }),
  bulk2Body: t.Array(
    t.Union([GlobalBulkOperationContainerSchema, GlobalBulkUpdateActionSchema, t.Object({})]),
  ),
  bulk2Response200: t.Object({
    errors: t.Boolean({
      description:
        'If `true`, one or more of the operations in the bulk request did not complete successfully.',
    }),
    items: t.Array(
      t.Record(t.String(), GlobalBulkResponseItemSchema, { minProperties: 1, maxProperties: 1 }),
      {
        description:
          'The result of each operation in the bulk request, in the order they were submitted.',
      },
    ),
    took: t.Number({
      description: 'The length of time, in milliseconds, it took to process the bulk request.',
    }),
    ingest_took: t.Optional(t.Number()),
  }),
} as const

export type BulkModel = { [k in keyof typeof BulkModel]: UnwrapSchema<(typeof BulkModel)[k]> }
