import { t, type UnwrapSchema } from 'elysia'
import { SettingsSchema } from '../../components/schemas'

export const SettingsModel = {
  getSettingsResponse200: t.Object({ data: t.Optional(SettingsSchema) }),
  updateSettingsResponse200: t.Object({ data: t.Optional(t.Boolean()) }),
  testSMTPSettingsResponse200: t.Object({ data: t.Optional(t.Boolean()) }),
} as const

export type SettingsModel = {
  [k in keyof typeof SettingsModel]: UnwrapSchema<(typeof SettingsModel)[k]>
}
