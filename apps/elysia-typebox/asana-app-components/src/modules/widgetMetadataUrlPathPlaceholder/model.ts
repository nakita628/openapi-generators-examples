import { t, type UnwrapSchema } from 'elysia'

export const WidgetMetadataUrlPathPlaceholderModel = {
  getWidgetMetadataQuery: t.Object({
    resource_url: t.String(),
    workspace: t.String(),
    task: t.String(),
    user: t.String(),
    attachment: t.String(),
    expires_at: t.String(),
  }),
} as const

export type WidgetMetadataUrlPathPlaceholderModel = {
  [k in keyof typeof WidgetMetadataUrlPathPlaceholderModel]: UnwrapSchema<
    (typeof WidgetMetadataUrlPathPlaceholderModel)[k]
  >
}
