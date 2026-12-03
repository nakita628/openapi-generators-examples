import { t, type UnwrapSchema } from 'elysia'

export const EntityModel = {
  GetEntitiesQuery: t.Object({
    entity_id: t.Optional(t.String()),
    entity_name: t.Optional(t.String()),
    entity_type: t.Optional(t.String()),
    app_token: t.Optional(t.String()),
  }),
  GetEntitiesHeaders: t.Object({ 'x-app-token': t.Optional(t.String()) }),
  FindTheRelativesOfAnEntityParams: t.Object({
    relation: t.UnionEnum(['parent', 'child', 'sibling', 'peer'], { default: undefined }),
  }),
  FindTheRelativesOfAnEntityQuery: t.Object({
    entity_id: t.String(),
    variable_id: t.Optional(t.String()),
    limit: t.Optional(t.Number({ default: 10 })),
    app_token: t.Optional(t.String()),
  }),
  FindTheRelativesOfAnEntityHeaders: t.Object({ 'x-app-token': t.Optional(t.String()) }),
} as const

export type EntityModel = { [k in keyof typeof EntityModel]: UnwrapSchema<(typeof EntityModel)[k]> }
