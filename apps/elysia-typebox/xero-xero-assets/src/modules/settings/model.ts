import { t, type UnwrapSchema } from 'elysia'

export const SettingsModel = {
  getAssetSettingsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
} as const

export type SettingsModel = {
  [k in keyof typeof SettingsModel]: UnwrapSchema<(typeof SettingsModel)[k]>
}
