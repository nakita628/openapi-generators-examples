import { t, type UnwrapSchema } from 'elysia'
import { GlobalSearchTypesSourceConfigSchema, TypesScriptSchema } from '../../components/schemas'

export const UpdateModel = {
  updateParams: t.Object({ alias: t.String(), id: t.String() }),
  updateQuery: t.Object({
    if_primary_term: t.Optional(t.Number()),
    if_seq_no: t.Optional(t.Number()),
    include_source_on_error: t.Optional(t.Boolean({ default: true })),
    lang: t.Optional(t.String({ default: 'painless' })),
    refresh: t.Optional(t.UnionEnum(['true', 'false', 'wait_for'], { default: undefined })),
    require_alias: t.Optional(t.Boolean({ default: false })),
    retry_on_conflict: t.Optional(t.Number({ default: 0 })),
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
    wait_for_active_shards: t.Optional(
      t.Union([t.Number(), t.UnionEnum(['all', 'index-setting'], { default: undefined })]),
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
  }),
  updateBody: t.Object({
    detect_noop: t.Optional(
      t.Boolean({
        description:
          'If `true`, the `result` in the response is set to `noop` (no operation) when there are no changes to the document.',
        default: true,
      }),
    ),
    doc: t.Optional(
      t.Object(
        {},
        {
          description:
            'A partial update to an existing document.\nIf both `doc` and `script` are specified, `doc` is ignored.',
        },
      ),
    ),
    doc_as_upsert: t.Optional(
      t.Boolean({
        description:
          "If `true`, use the contents of 'doc' as the value of 'upsert'.\nNOTE: Using ingest pipelines with `doc_as_upsert` is not supported.",
        default: false,
      }),
    ),
    script: t.Optional(TypesScriptSchema),
    scripted_upsert: t.Optional(
      t.Boolean({
        description: 'If `true`, run the script whether or not the document exists.',
        default: false,
      }),
    ),
    _source: t.Optional(GlobalSearchTypesSourceConfigSchema),
    upsert: t.Optional(
      t.Object(
        {},
        {
          description:
            "If the document does not already exist, the contents of 'upsert' are inserted as a new document.\nIf the document exists, the 'script' is run.",
        },
      ),
    ),
  }),
} as const

export type UpdateModel = { [k in keyof typeof UpdateModel]: UnwrapSchema<(typeof UpdateModel)[k]> }
