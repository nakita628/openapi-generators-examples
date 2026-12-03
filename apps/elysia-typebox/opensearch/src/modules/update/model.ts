import { t, type UnwrapSchema } from 'elysia'
import { CommonScriptSchema, CoreSearchSourceConfigSchema } from '../../components/schemas'

export const UpdateModel = {
  update0Params: t.Object({
    id: t.String({ description: 'The unique identifier for a resource.' }),
    alias: t.String(),
  }),
  update0Query: t.Object({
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
    if_primary_term: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    if_seq_no: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The sequence number of the document.',
      }),
    ),
    lang: t.Optional(t.String({ default: 'painless' })),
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
    require_alias: t.Optional(t.Boolean({ default: false })),
    retry_on_conflict: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    routing: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    wait_for_active_shards: t.Optional(
      t.Union(
        [
          t.Union(
            [t.Integer({ maximum: 9007199254740991 }), t.String({ pattern: '^[+-]?\\d+$' })],
            { title: 'count', description: 'The number of active shards to wait for.' },
          ),
          t.Union(
            [t.Literal('all', { description: 'Wait for all shards to be active.' }), t.Null()],
            { title: 'option', description: 'Determines how many shards to wait for.' },
          ),
        ],
        {
          description:
            'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
        },
      ),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  update0Body: t.Object(
    {
      detect_noop: t.Optional(
        t.Boolean({
          description:
            'Set to `false` to disable setting `result` in the response\nto `noop` if no change to the document occurred.',
        }),
      ),
      doc: t.Optional(t.Object({}, { description: 'A partial update to an existing document.' })),
      doc_as_upsert: t.Optional(
        t.Boolean({
          description: "Set to `true` to use the contents of 'doc' as the value of 'upsert'",
        }),
      ),
      script: t.Optional(CommonScriptSchema),
      scripted_upsert: t.Optional(
        t.Boolean({
          description: 'Set to `true` to execute the script whether or not the document exists.',
        }),
      ),
      _source: t.Optional(CoreSearchSourceConfigSchema),
      upsert: t.Optional(
        t.Object(
          {},
          {
            description:
              "If the document does not already exist, the contents of 'upsert' are inserted as a\nnew document. If the document exists, the 'script' is executed.",
          },
        ),
      ),
    },
    { description: 'The request definition requires either `script` or partial `doc`' },
  ),
} as const

export type UpdateModel = { [k in keyof typeof UpdateModel]: UnwrapSchema<(typeof UpdateModel)[k]> }
