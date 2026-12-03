import { t, type UnwrapSchema } from 'elysia'
import { EntitySchema, JsonObjectSchema } from '../../components/schemas'

export const EntitiesModel = {
  GetEntitiesQuery: t.Object({
    fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    filter: t.Optional(t.Array(t.String())),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    after: t.Optional(t.String({ minLength: 1 })),
    order: t.Optional(t.Array(t.String())),
  }),
  GetEntitiesResponse200: t.Array(EntitySchema),
  GetEntityByUidParams: t.Object({ uid: t.String() }),
  DeleteEntityByUidParams: t.Object({ uid: t.String() }),
  GetEntityByNameParams: t.Object({ kind: t.String(), namespace: t.String(), name: t.String() }),
  GetEntityAncestryByNameParams: t.Object({
    kind: t.String(),
    namespace: t.String(),
    name: t.String(),
  }),
  GetEntitiesByRefsQuery: t.Object({ filter: t.Optional(t.Array(t.String())) }),
  GetEntitiesByRefsBody: t.Object({
    entityRefs: t.Array(t.String()),
    fields: t.Optional(t.Array(t.String())),
    query: t.Optional(JsonObjectSchema),
  }),
  GetEntitiesByQueryQuery: t.Object({
    fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    orderField: t.Optional(
      t.Array(t.String({ description: 'A two-item tuple of [field, order].' })),
    ),
    cursor: t.Optional(t.String({ minLength: 1 })),
    filter: t.Optional(t.Array(t.String())),
    totalItems: t.Optional(t.UnionEnum(['include', 'exclude'], { default: undefined })),
    fullTextFilterTerm: t.Optional(t.String()),
    fullTextFilterFields: t.Optional(t.Array(t.String())),
  }),
  QueryEntitiesByPredicateBody: t.Object({
    cursor: t.Optional(t.String()),
    limit: t.Optional(t.Number()),
    offset: t.Optional(t.Number()),
    orderBy: t.Optional(
      t.Array(
        t.Object({
          field: t.String(),
          order: t.UnionEnum(['asc', 'desc'], { default: undefined }),
        }),
      ),
    ),
    fullTextFilter: t.Optional(
      t.Object({ term: t.Optional(t.String()), fields: t.Optional(t.Array(t.String())) }),
    ),
    fields: t.Optional(t.Array(t.String())),
    totalItems: t.Optional(
      t.UnionEnum(['include', 'exclude'], {
        description:
          "Controls whether the response's `totalItems` field is\ncomputed. Pass `exclude` to skip the count when the caller\ndoesn't need it. Defaults to `include`.\n",
        default: undefined,
      }),
    ),
    query: t.Optional(JsonObjectSchema),
  }),
} as const

export type EntitiesModel = {
  [k in keyof typeof EntitiesModel]: UnwrapSchema<(typeof EntitiesModel)[k]>
}
