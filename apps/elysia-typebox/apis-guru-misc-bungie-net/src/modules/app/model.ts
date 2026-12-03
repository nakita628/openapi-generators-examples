import { t, type UnwrapSchema } from 'elysia'

export const AppModel = {
  AppGetApplicationApiUsageParams: t.Object({
    applicationId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  AppGetApplicationApiUsageQuery: t.Object({
    end: t.Optional(t.Date()),
    start: t.Optional(t.Date()),
  }),
} as const

export type AppModel = { [k in keyof typeof AppModel]: UnwrapSchema<(typeof AppModel)[k]> }
