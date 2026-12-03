import { t, type UnwrapSchema } from 'elysia'
import { PermissionTypeSchema } from '../../components/schemas'

export const PermissionTypesModel = {
  story_permission_types_getResponse200: t.Array(PermissionTypeSchema, {
    title: 'List of Permission Types',
  }),
} as const

export type PermissionTypesModel = {
  [k in keyof typeof PermissionTypesModel]: UnwrapSchema<(typeof PermissionTypesModel)[k]>
}
