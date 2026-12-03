import { t, type UnwrapSchema } from 'elysia'

export const SourceModel = {
  getSourceParams: t.Object({ alias: t.String(), id: t.String() }),
  getSourceQuery: t.Object({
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
    version: t.Optional(t.Number()),
    version_type: t.Optional(
      t.UnionEnum(['internal', 'external', 'external_gte'], { default: undefined }),
    ),
  }),
  getSourceResponse200: t.Object({}),
  existsSourceParams: t.Object({ alias: t.String(), id: t.String() }),
  existsSourceQuery: t.Object({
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
    version: t.Optional(t.Number()),
    version_type: t.Optional(
      t.UnionEnum(['internal', 'external', 'external_gte'], { default: undefined }),
    ),
  }),
} as const

export type SourceModel = { [k in keyof typeof SourceModel]: UnwrapSchema<(typeof SourceModel)[k]> }
