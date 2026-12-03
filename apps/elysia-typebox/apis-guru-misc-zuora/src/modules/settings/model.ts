import { t, type UnwrapSchema } from 'elysia'

export const SettingsModel = {
  POST_ProcessSettingsBatchRequestHeaders: t.Object({
    authorization: t.String(),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  GET_ListAllSettingsHeaders: t.Object({
    authorization: t.String(),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    accept: t.Optional(t.String({ maxLength: 64 })),
  }),
} as const

export type SettingsModel = {
  [k in keyof typeof SettingsModel]: UnwrapSchema<(typeof SettingsModel)[k]>
}
