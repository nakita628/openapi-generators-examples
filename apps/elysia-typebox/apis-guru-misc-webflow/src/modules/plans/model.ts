import { t, type UnwrapSchema } from 'elysia'

export const PlansModel = {
  getPlansQuery: t.Object({
    owner: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.String()),
  }),
  getPlansByPlanIdParams: t.Object({ planId: t.String() }),
  optionsPlansByPlanIdParams: t.Object({ planId: t.String() }),
} as const

export type PlansModel = { [k in keyof typeof PlansModel]: UnwrapSchema<(typeof PlansModel)[k]> }
