import { t, type UnwrapSchema } from 'elysia'

export const ActionMetadataUrlPathPlaceholderModel = {
  getActionMetadataQuery: t.Object({
    action: t.Optional(t.String()),
    action_type: t.String(),
    project: t.String(),
    workspace: t.String(),
    user: t.String(),
    expires_at: t.String(),
  }),
} as const

export type ActionMetadataUrlPathPlaceholderModel = {
  [k in keyof typeof ActionMetadataUrlPathPlaceholderModel]: UnwrapSchema<
    (typeof ActionMetadataUrlPathPlaceholderModel)[k]
  >
}
