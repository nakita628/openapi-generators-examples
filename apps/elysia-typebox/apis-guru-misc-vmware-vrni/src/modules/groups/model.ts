import { t, type UnwrapSchema } from 'elysia'

export const GroupsModel = {
  listApplicationsQuery: t.Object({
    size: t.Optional(t.Number({ default: 10 })),
    cursor: t.Optional(t.String()),
    start_time: t.Optional(t.Number()),
    end_time: t.Optional(t.Number()),
  }),
  getApplicationParams: t.Object({ id: t.String() }),
  deleteApplicationParams: t.Object({ id: t.String() }),
  listApplicationTiersParams: t.Object({ id: t.String() }),
  addTierParams: t.Object({ id: t.String() }),
  getApplicationTierParams: t.Object({ id: t.String(), 'tier-id': t.String() }),
  deleteTierParams: t.Object({ id: t.String(), 'tier-id': t.String() }),
  getTierParams: t.Object({ 'tier-id': t.String() }),
  getTierHeaders: t.Object({ authorization: t.String() }),
} as const

export type GroupsModel = { [k in keyof typeof GroupsModel]: UnwrapSchema<(typeof GroupsModel)[k]> }
