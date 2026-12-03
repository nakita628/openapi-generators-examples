import { t, type UnwrapSchema } from 'elysia'

export const AppsModel = {
  getAppsQuery: t.Object({
    offset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
  }),
  getAppsByIDParams: t.Object({
    ID: t.Array(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }), { maxItems: 100 }),
  }),
} as const

export type AppsModel = { [k in keyof typeof AppsModel]: UnwrapSchema<(typeof AppsModel)[k]> }
