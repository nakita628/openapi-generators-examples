import { t, type UnwrapSchema } from 'elysia'
import { IndicesCloseCloseIndexResultSchema } from '../../components/schemas'

export const CloseModel = {
  indicesCloseParams: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  indicesCloseQuery: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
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
    wait_for_active_shards: t.Optional(
      t.Union([t.Number(), t.UnionEnum(['all', 'index-setting'], { default: undefined })]),
    ),
  }),
  indicesCloseResponse200: t.Object({
    acknowledged: t.Boolean(),
    indices: t.Record(t.String(), IndicesCloseCloseIndexResultSchema),
    shards_acknowledged: t.Boolean(),
  }),
} as const

export type CloseModel = { [k in keyof typeof CloseModel]: UnwrapSchema<(typeof CloseModel)[k]> }
