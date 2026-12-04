import { t, type UnwrapSchema } from 'elysia'
import { UserSchema } from '../../components/schemas'

export const UsersModel = {
  get_usersQuery: t.Object({
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    order: t.Optional(t.UnionEnum(['ASC', 'DESC'], { example: 'ASC', default: undefined })),
  }),
  get_usersResponse200: t.Array(UserSchema),
  add_userQuery: t.Object({
    confidential_data: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  get_user_by_usernameParams: t.Object({ username: t.String() }),
  get_user_by_usernameQuery: t.Object({
    confidential_data: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  update_userParams: t.Object({ username: t.String() }),
  update_userQuery: t.Object({
    disconnect: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1')]),
            t.UnionEnum([0, 1], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
  delete_userParams: t.Object({ username: t.String() }),
  disable_user_2faParams: t.Object({ username: t.String() }),
  user_forgot_passwordParams: t.Object({ username: t.String() }),
  user_reset_passwordParams: t.Object({ username: t.String() }),
  user_reset_passwordBody: t.Object({
    code: t.Optional(t.String()),
    password: t.Optional(t.String()),
  }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
