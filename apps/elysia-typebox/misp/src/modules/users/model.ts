import { t, type UnwrapSchema } from 'elysia'

export const UsersModel = {
  resetUserPasswordParams: t.Object({
    userId: t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
    firstTimeReset: t.UnionEnum(['0', '1'], { default: undefined }),
  }),
  resetUserPasswordResponse200: t.Object({
    saved: t.Optional(t.Boolean()),
    success: t.Optional(t.String({ example: 'New credentials sent.' })),
  }),
  deleteUserTotpParams: t.Object({
    userId: t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
  }),
  deleteUserTotpResponse200: t.Object({
    saved: t.Optional(t.Boolean()),
    success: t.Optional(t.Boolean()),
    name: t.Optional(t.String({ example: 'User TOTP deleted.' })),
    message: t.Optional(t.String({ example: 'User TOTP deleted.' })),
    url: t.Optional(t.String({ example: '/users/totp_delete/1' })),
    id: t.Optional(t.String({ example: '1' })),
  }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
