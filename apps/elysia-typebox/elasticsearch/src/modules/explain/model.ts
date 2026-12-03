import { t, type UnwrapSchema } from 'elysia'
import {
  GlobalExplainExplanationDetailSchema,
  TypesIdSchema,
  TypesIndexNameSchema,
  TypesInlineGetSchema,
  TypesQueryDslQueryContainerSchema,
} from '../../components/schemas'

export const ExplainModel = {
  explainParams: t.Object({ alias: t.String(), id: t.String() }),
  explainQuery: t.Object({
    analyzer: t.Optional(t.String()),
    analyze_wildcard: t.Optional(t.Boolean({ default: false })),
    default_operator: t.Optional(t.UnionEnum(['and', 'AND', 'or', 'OR'], { default: undefined })),
    df: t.Optional(t.String()),
    lenient: t.Optional(t.Boolean({ default: false })),
    preference: t.Optional(t.String()),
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
    q: t.Optional(t.String()),
  }),
  explainBody: t.Object({ query: t.Optional(TypesQueryDslQueryContainerSchema) }),
  explainResponse200: t.Object({
    _index: TypesIndexNameSchema,
    _id: TypesIdSchema,
    matched: t.Boolean(),
    explanation: t.Optional(GlobalExplainExplanationDetailSchema),
    get: t.Optional(TypesInlineGetSchema),
  }),
  explain1Params: t.Object({ alias: t.String(), id: t.String() }),
  explain1Query: t.Object({
    analyzer: t.Optional(t.String()),
    analyze_wildcard: t.Optional(t.Boolean({ default: false })),
    default_operator: t.Optional(t.UnionEnum(['and', 'AND', 'or', 'OR'], { default: undefined })),
    df: t.Optional(t.String()),
    lenient: t.Optional(t.Boolean({ default: false })),
    preference: t.Optional(t.String()),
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
    q: t.Optional(t.String()),
  }),
  explain1Body: t.Object({ query: t.Optional(TypesQueryDslQueryContainerSchema) }),
  explain1Response200: t.Object({
    _index: TypesIndexNameSchema,
    _id: TypesIdSchema,
    matched: t.Boolean(),
    explanation: t.Optional(GlobalExplainExplanationDetailSchema),
    get: t.Optional(TypesInlineGetSchema),
  }),
} as const

export type ExplainModel = {
  [k in keyof typeof ExplainModel]: UnwrapSchema<(typeof ExplainModel)[k]>
}
