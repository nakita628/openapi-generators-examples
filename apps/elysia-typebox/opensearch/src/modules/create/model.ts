import { t, type UnwrapSchema } from 'elysia'

export const CreateModel = {
  create1Params: t.Object({
    id: t.String({ description: 'The unique identifier for a resource.' }),
    alias: t.String(),
  }),
  create1Query: t.Object({
    pipeline: t.Optional(t.String()),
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
    timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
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
  create1Body: t.Object({}, { description: 'The document' }),
  create0Params: t.Object({
    id: t.String({ description: 'The unique identifier for a resource.' }),
    alias: t.String(),
  }),
  create0Query: t.Object({
    pipeline: t.Optional(t.String()),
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
    timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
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
  create0Body: t.Object({}, { description: 'The document' }),
} as const

export type CreateModel = { [k in keyof typeof CreateModel]: UnwrapSchema<(typeof CreateModel)[k]> }
