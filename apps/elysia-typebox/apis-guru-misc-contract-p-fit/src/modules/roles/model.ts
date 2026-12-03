import { t, type UnwrapSchema } from 'elysia'
import { RoleModelGetSchema } from '../../components/schemas'

export const RolesModel = {
  get_roles_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  get_roles_resourceResponse200: t.Array(RoleModelGetSchema),
  post_roles_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  get_role_resourceParams: t.Object({ role_id: t.String() }),
  get_role_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  delete_role_resourceParams: t.Object({ role_id: t.String() }),
  patch_role_resourceParams: t.Object({ role_id: t.String() }),
  patch_role_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
} as const

export type RolesModel = { [k in keyof typeof RolesModel]: UnwrapSchema<(typeof RolesModel)[k]> }
