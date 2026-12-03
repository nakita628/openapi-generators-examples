import { t, type UnwrapSchema } from 'elysia'

export const JobsModel = {
  getDbClockResponse200: t.Integer({ maximum: 9007199254740991 }),
  countJobsByTagQuery: t.Object({
    horizon_secs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    workspace_id: t.Optional(t.String()),
  }),
  countJobsByTagResponse200: t.Array(
    t.Object({ tag: t.String(), count: t.Integer({ maximum: 9007199254740991 }) }),
  ),
} as const

export type JobsModel = { [k in keyof typeof JobsModel]: UnwrapSchema<(typeof JobsModel)[k]> }
