import { t, type UnwrapSchema } from 'elysia'
import { UserModelGetSchema } from '../../components/schemas'

export const UsersModel = {
  get_users_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  get_users_resourceResponse200: t.Array(UserModelGetSchema),
  post_users_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  get_meHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  get_user_resourceParams: t.Object({ user_id: t.String() }),
  get_user_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  delete_user_resourceParams: t.Object({ user_id: t.String() }),
  patch_user_resourceParams: t.Object({ user_id: t.String() }),
  patch_user_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
