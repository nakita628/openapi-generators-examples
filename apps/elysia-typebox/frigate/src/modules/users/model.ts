import { t, type UnwrapSchema } from 'elysia'

export const UsersModel = {
  get_users_users_getResponse200: t.Unknown(),
  create_user_users_postResponse200: t.Unknown(),
  delete_user_users__username__deleteParams: t.Object({
    username: t.String({ title: 'Username' }),
  }),
  delete_user_users__username__deleteResponse200: t.Unknown(),
  update_password_users__username__password_putParams: t.Object({
    username: t.String({ title: 'Username' }),
  }),
  update_password_users__username__password_putResponse200: t.Unknown(),
  update_role_users__username__role_putParams: t.Object({
    username: t.String({ title: 'Username' }),
  }),
  update_role_users__username__role_putResponse200: t.Unknown(),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
