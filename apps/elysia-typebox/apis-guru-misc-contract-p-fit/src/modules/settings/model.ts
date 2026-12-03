import { t, type UnwrapSchema } from 'elysia'

export const SettingsModel = {
  get_dashboard_settings_atomic_resourceQuery: t.Object({
    scope: t.Optional(t.String()),
    full: t.Optional(t.Boolean({ default: false })),
  }),
  get_dashboard_settings_atomic_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  patch_dashboard_settings_atomic_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  get_review_settings_atomic_resourceQuery: t.Object({
    scope: t.Optional(t.String()),
    full: t.Optional(t.Boolean({ default: false })),
  }),
  get_review_settings_atomic_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  patch_review_settings_atomic_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
} as const

export type SettingsModel = {
  [k in keyof typeof SettingsModel]: UnwrapSchema<(typeof SettingsModel)[k]>
}
