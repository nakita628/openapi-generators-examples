import { t, type UnwrapSchema } from 'elysia'

export const AdvancedModel = {
  advancedListQuery: t.Object({
    'page[limit]': t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    'filter[category]': t.Optional(t.String()),
    'filter[param]': t.Optional(t.String()),
  }),
  advancedGetParams: t.Object({ guid: t.String() }),
  advancedUpdateParams: t.Object({ guid: t.String() }),
  advancedDeleteParams: t.Object({ guid: t.String() }),
} as const

export type AdvancedModel = {
  [k in keyof typeof AdvancedModel]: UnwrapSchema<(typeof AdvancedModel)[k]>
}
