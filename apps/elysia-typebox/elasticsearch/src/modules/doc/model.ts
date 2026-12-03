import { t, type UnwrapSchema } from 'elysia'
import {
  GlobalGetGetResultSchema,
  TypesErrorResponseBaseSchema,
  TypesWriteResponseBaseSchema,
} from '../../components/schemas'

export const DocModel = {
  getParams: t.Object({ alias: t.String(), id: t.String() }),
  getQuery: t.Object({
    preference: t.Optional(t.String()),
    realtime: t.Optional(t.Boolean({ default: true })),
    refresh: t.Optional(t.Boolean({ default: false })),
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
    _source_exclude_vectors: t.Optional(t.Boolean({ default: false })),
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
    stored_fields: t.Optional(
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
    version: t.Optional(t.Number()),
    version_type: t.Optional(
      t.UnionEnum(['internal', 'external', 'external_gte'], { default: undefined }),
    ),
  }),
  getResponse404: t.Union([GlobalGetGetResultSchema, TypesErrorResponseBaseSchema]),
  indexParams: t.Object({ alias: t.String(), id: t.String() }),
  indexQuery: t.Object({
    if_primary_term: t.Optional(t.Number()),
    if_seq_no: t.Optional(t.Number()),
    include_source_on_error: t.Optional(t.Boolean({ default: true })),
    op_type: t.Optional(t.UnionEnum(['index', 'create'], { default: undefined })),
    pipeline: t.Optional(t.String()),
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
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
    require_alias: t.Optional(t.Boolean({ default: false })),
    require_data_stream: t.Optional(t.Boolean({ default: false })),
  }),
  indexBody: t.Object({}),
  index1Params: t.Object({ alias: t.String(), id: t.String() }),
  index1Query: t.Object({
    if_primary_term: t.Optional(t.Number()),
    if_seq_no: t.Optional(t.Number()),
    include_source_on_error: t.Optional(t.Boolean({ default: true })),
    op_type: t.Optional(t.UnionEnum(['index', 'create'], { default: undefined })),
    pipeline: t.Optional(t.String()),
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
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
    require_alias: t.Optional(t.Boolean({ default: false })),
    require_data_stream: t.Optional(t.Boolean({ default: false })),
  }),
  index1Body: t.Object({}),
  deleteModuleParams: t.Object({ alias: t.String(), id: t.String() }),
  deleteModuleQuery: t.Object({
    if_primary_term: t.Optional(t.Number()),
    if_seq_no: t.Optional(t.Number()),
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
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
  deleteModuleResponse404: t.Union([TypesWriteResponseBaseSchema, TypesErrorResponseBaseSchema]),
  existsParams: t.Object({ alias: t.String(), id: t.String() }),
  existsQuery: t.Object({
    preference: t.Optional(t.String()),
    realtime: t.Optional(t.Boolean({ default: true })),
    refresh: t.Optional(t.Boolean({ default: false })),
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
    stored_fields: t.Optional(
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
    version: t.Optional(t.Number()),
    version_type: t.Optional(
      t.UnionEnum(['internal', 'external', 'external_gte'], { default: undefined }),
    ),
  }),
  index2Params: t.Object({ alias: t.String() }),
  index2Query: t.Object({
    if_primary_term: t.Optional(t.Number()),
    if_seq_no: t.Optional(t.Number()),
    include_source_on_error: t.Optional(t.Boolean({ default: true })),
    op_type: t.Optional(t.UnionEnum(['index', 'create'], { default: undefined })),
    pipeline: t.Optional(t.String()),
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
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
    require_alias: t.Optional(t.Boolean({ default: false })),
    require_data_stream: t.Optional(t.Boolean({ default: false })),
  }),
  index2Body: t.Object({}),
} as const

export type DocModel = { [k in keyof typeof DocModel]: UnwrapSchema<(typeof DocModel)[k]> }
