import { t, type UnwrapSchema } from 'elysia'

export const ObservabilityModel = {
  ScorecardController_getParams: t.Object({ id: t.String() }),
  ScorecardController_removeParams: t.Object({ id: t.String() }),
  ScorecardController_updateParams: t.Object({ id: t.String() }),
  ScorecardController_getPaginatedQuery: t.Object({
    id: t.Optional(t.String()),
    page: t.Optional(t.Number({ minimum: 1 })),
    sortOrder: t.Optional(t.UnionEnum(['ASC', 'DESC'], { default: undefined })),
    sortBy: t.Optional(t.UnionEnum(['createdAt', 'duration', 'cost'], { default: undefined })),
    limit: t.Optional(t.Number({ minimum: 0, maximum: 1000 })),
    createdAtGt: t.Optional(t.Date()),
    createdAtLt: t.Optional(t.Date()),
    createdAtGe: t.Optional(t.Date()),
    createdAtLe: t.Optional(t.Date()),
    updatedAtGt: t.Optional(t.Date()),
    updatedAtLt: t.Optional(t.Date()),
    updatedAtGe: t.Optional(t.Date()),
    updatedAtLe: t.Optional(t.Date()),
  }),
} as const

export type ObservabilityModel = {
  [k in keyof typeof ObservabilityModel]: UnwrapSchema<(typeof ObservabilityModel)[k]>
}
