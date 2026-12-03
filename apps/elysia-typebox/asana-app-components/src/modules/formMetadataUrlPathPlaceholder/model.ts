import { t, type UnwrapSchema } from 'elysia'

export const FormMetadataUrlPathPlaceholderModel = {
  getFormMetadataQuery: t.Object({
    workspace: t.String(),
    task: t.String(),
    user: t.String(),
    expires_at: t.String(),
  }),
} as const

export type FormMetadataUrlPathPlaceholderModel = {
  [k in keyof typeof FormMetadataUrlPathPlaceholderModel]: UnwrapSchema<
    (typeof FormMetadataUrlPathPlaceholderModel)[k]
  >
}
