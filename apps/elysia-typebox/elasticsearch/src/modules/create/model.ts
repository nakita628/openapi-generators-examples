import { t, type UnwrapSchema } from 'elysia'

export const CreateModel = {
  createParams: t.Object({ alias: t.String(), id: t.String() }),
  createQuery: t.Object({
    include_source_on_error: t.Optional(t.Boolean({ default: true })),
    pipeline: t.Optional(t.String()),
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
    require_alias: t.Optional(t.Boolean({ default: false })),
    require_data_stream: t.Optional(t.Boolean({ default: false })),
    routing: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Only to be used in query and path parameters, as the array form is actually a csv',
      }),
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
    version: t.Optional(t.Number()),
    version_type: t.Optional(
      t.UnionEnum(['internal', 'external', 'external_gte'], { default: undefined }),
    ),
    wait_for_active_shards: t.Optional(
      t.Union([t.Number(), t.UnionEnum(['all', 'index-setting'], { default: undefined })]),
    ),
  }),
  createBody: t.Object({}),
  create1Params: t.Object({ alias: t.String(), id: t.String() }),
  create1Query: t.Object({
    include_source_on_error: t.Optional(t.Boolean({ default: true })),
    pipeline: t.Optional(t.String()),
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
    require_alias: t.Optional(t.Boolean({ default: false })),
    require_data_stream: t.Optional(t.Boolean({ default: false })),
    routing: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Only to be used in query and path parameters, as the array form is actually a csv',
      }),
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
    version: t.Optional(t.Number()),
    version_type: t.Optional(
      t.UnionEnum(['internal', 'external', 'external_gte'], { default: undefined }),
    ),
    wait_for_active_shards: t.Optional(
      t.Union([t.Number(), t.UnionEnum(['all', 'index-setting'], { default: undefined })]),
    ),
  }),
  create1Body: t.Object({}),
} as const

export type CreateModel = { [k in keyof typeof CreateModel]: UnwrapSchema<(typeof CreateModel)[k]> }
