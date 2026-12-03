import { t, type UnwrapSchema } from 'elysia'

export const SettingsModel = {
  getSettingsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getTrackingCategoriesHeaders: t.Object({ 'xero-tenant-id': t.String() }),
} as const

export type SettingsModel = {
  [k in keyof typeof SettingsModel]: UnwrapSchema<(typeof SettingsModel)[k]>
}
