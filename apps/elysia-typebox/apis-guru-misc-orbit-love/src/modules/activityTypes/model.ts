import { t, type UnwrapSchema } from 'elysia'

export const ActivityTypesModel = {
  getByWorkspace_slugActivity_typesParams: t.Object({ workspace_slug: t.String() }),
} as const

export type ActivityTypesModel = {
  [k in keyof typeof ActivityTypesModel]: UnwrapSchema<(typeof ActivityTypesModel)[k]>
}
