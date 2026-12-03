import { t, type UnwrapSchema } from 'elysia'
import {
  GlobalMtermvectorsOperationSchema,
  GlobalMtermvectorsTermVectorsResultSchema,
  TypesIdSchema,
} from '../../components/schemas'

export const MtermvectorsModel = {
  mtermvectorsQuery: t.Object({
    ids: t.Optional(t.Array(t.String())),
    fields: t.Optional(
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
    field_statistics: t.Optional(t.Boolean({ default: true })),
    offsets: t.Optional(t.Boolean({ default: true })),
    payloads: t.Optional(t.Boolean({ default: true })),
    positions: t.Optional(t.Boolean({ default: true })),
    preference: t.Optional(t.String()),
    realtime: t.Optional(t.Boolean({ default: true })),
    routing: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Only to be used in query and path parameters, as the array form is actually a csv',
      }),
    ),
    term_statistics: t.Optional(t.Boolean({ default: false })),
    version: t.Optional(t.Number()),
    version_type: t.Optional(
      t.UnionEnum(['internal', 'external', 'external_gte'], { default: undefined }),
    ),
  }),
  mtermvectorsBody: t.Object({
    docs: t.Optional(
      t.Array(GlobalMtermvectorsOperationSchema, {
        description: 'An array of existing or artificial documents.',
      }),
    ),
    ids: t.Optional(
      t.Array(TypesIdSchema, {
        description:
          "A simplified syntax to specify documents by their ID if they're in the same index.",
      }),
    ),
  }),
  mtermvectorsResponse200: t.Object({ docs: t.Array(GlobalMtermvectorsTermVectorsResultSchema) }),
  mtermvectors1Query: t.Object({
    ids: t.Optional(t.Array(t.String())),
    fields: t.Optional(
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
    field_statistics: t.Optional(t.Boolean({ default: true })),
    offsets: t.Optional(t.Boolean({ default: true })),
    payloads: t.Optional(t.Boolean({ default: true })),
    positions: t.Optional(t.Boolean({ default: true })),
    preference: t.Optional(t.String()),
    realtime: t.Optional(t.Boolean({ default: true })),
    routing: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Only to be used in query and path parameters, as the array form is actually a csv',
      }),
    ),
    term_statistics: t.Optional(t.Boolean({ default: false })),
    version: t.Optional(t.Number()),
    version_type: t.Optional(
      t.UnionEnum(['internal', 'external', 'external_gte'], { default: undefined }),
    ),
  }),
  mtermvectors1Body: t.Object({
    docs: t.Optional(
      t.Array(GlobalMtermvectorsOperationSchema, {
        description: 'An array of existing or artificial documents.',
      }),
    ),
    ids: t.Optional(
      t.Array(TypesIdSchema, {
        description:
          "A simplified syntax to specify documents by their ID if they're in the same index.",
      }),
    ),
  }),
  mtermvectors1Response200: t.Object({ docs: t.Array(GlobalMtermvectorsTermVectorsResultSchema) }),
  mtermvectors2Params: t.Object({ alias: t.String() }),
  mtermvectors2Query: t.Object({
    ids: t.Optional(t.Array(t.String())),
    fields: t.Optional(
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
    field_statistics: t.Optional(t.Boolean({ default: true })),
    offsets: t.Optional(t.Boolean({ default: true })),
    payloads: t.Optional(t.Boolean({ default: true })),
    positions: t.Optional(t.Boolean({ default: true })),
    preference: t.Optional(t.String()),
    realtime: t.Optional(t.Boolean({ default: true })),
    routing: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Only to be used in query and path parameters, as the array form is actually a csv',
      }),
    ),
    term_statistics: t.Optional(t.Boolean({ default: false })),
    version: t.Optional(t.Number()),
    version_type: t.Optional(
      t.UnionEnum(['internal', 'external', 'external_gte'], { default: undefined }),
    ),
  }),
  mtermvectors2Body: t.Object({
    docs: t.Optional(
      t.Array(GlobalMtermvectorsOperationSchema, {
        description: 'An array of existing or artificial documents.',
      }),
    ),
    ids: t.Optional(
      t.Array(TypesIdSchema, {
        description:
          "A simplified syntax to specify documents by their ID if they're in the same index.",
      }),
    ),
  }),
  mtermvectors2Response200: t.Object({ docs: t.Array(GlobalMtermvectorsTermVectorsResultSchema) }),
  mtermvectors3Params: t.Object({ alias: t.String() }),
  mtermvectors3Query: t.Object({
    ids: t.Optional(t.Array(t.String())),
    fields: t.Optional(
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
    field_statistics: t.Optional(t.Boolean({ default: true })),
    offsets: t.Optional(t.Boolean({ default: true })),
    payloads: t.Optional(t.Boolean({ default: true })),
    positions: t.Optional(t.Boolean({ default: true })),
    preference: t.Optional(t.String()),
    realtime: t.Optional(t.Boolean({ default: true })),
    routing: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Only to be used in query and path parameters, as the array form is actually a csv',
      }),
    ),
    term_statistics: t.Optional(t.Boolean({ default: false })),
    version: t.Optional(t.Number()),
    version_type: t.Optional(
      t.UnionEnum(['internal', 'external', 'external_gte'], { default: undefined }),
    ),
  }),
  mtermvectors3Body: t.Object({
    docs: t.Optional(
      t.Array(GlobalMtermvectorsOperationSchema, {
        description: 'An array of existing or artificial documents.',
      }),
    ),
    ids: t.Optional(
      t.Array(TypesIdSchema, {
        description:
          "A simplified syntax to specify documents by their ID if they're in the same index.",
      }),
    ),
  }),
  mtermvectors3Response200: t.Object({ docs: t.Array(GlobalMtermvectorsTermVectorsResultSchema) }),
} as const

export type MtermvectorsModel = {
  [k in keyof typeof MtermvectorsModel]: UnwrapSchema<(typeof MtermvectorsModel)[k]>
}
