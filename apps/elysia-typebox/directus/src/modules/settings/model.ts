import { t, type UnwrapSchema } from 'elysia'
import { ErrorSchema, SettingsSchema } from '../../components/schemas'

export const SettingsModel = {
  getSettingsQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  getSettingsResponse200: t.Object({ data: t.Optional(SettingsSchema) }),
  getSettingsResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getSettingsResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateSettingBody: t.Object({}),
  updateSettingResponse200: t.Object({ data: t.Optional(SettingsSchema) }),
  updateSettingResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateSettingResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
} as const

export type SettingsModel = {
  [k in keyof typeof SettingsModel]: UnwrapSchema<(typeof SettingsModel)[k]>
}
