import { t, type UnwrapSchema } from 'elysia'
import { SettingsChangeEntitySchema } from '../../components/schemas'

export const SettingsChangesModel = {
  GetSettingsChangesQuery: t.Object({
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort_by: t.Optional(t.ObjectString({})),
    filter: t.Optional(t.ObjectString({})),
    filter_gt: t.Optional(t.ObjectString({})),
    filter_gteq: t.Optional(t.ObjectString({})),
    filter_like: t.Optional(t.ObjectString({})),
    filter_lt: t.Optional(t.ObjectString({})),
    filter_lteq: t.Optional(t.ObjectString({})),
  }),
  GetSettingsChangesResponse200: t.Array(SettingsChangeEntitySchema),
} as const

export type SettingsChangesModel = {
  [k in keyof typeof SettingsChangesModel]: UnwrapSchema<(typeof SettingsChangesModel)[k]>
}
