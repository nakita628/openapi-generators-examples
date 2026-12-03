import { t, type UnwrapSchema } from 'elysia'

export const ScenariosModel = {
  get_scenarios_item_timingsQuery: t.Object({
    item: t.Optional(t.String()),
    hero_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  get_scenarios_lane_rolesQuery: t.Object({
    lane_role: t.Optional(t.String()),
    hero_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  get_scenarios_miscQuery: t.Object({ scenario: t.Optional(t.String()) }),
} as const

export type ScenariosModel = {
  [k in keyof typeof ScenariosModel]: UnwrapSchema<(typeof ScenariosModel)[k]>
}
