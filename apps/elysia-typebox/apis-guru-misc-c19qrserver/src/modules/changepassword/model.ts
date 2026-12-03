import { t, type UnwrapSchema } from 'elysia'

export const ChangepasswordModel = {
  postChangePasswordBody: t.Object(
    {
      old_password: t.Optional(
        t.String({ example: 'hunter3', description: 'The old (current) password' }),
      ),
      password: t.Optional(t.String({ example: 'hunter4', description: 'The new password' })),
    },
    { title: 'Sample' },
  ),
} as const

export type ChangepasswordModel = {
  [k in keyof typeof ChangepasswordModel]: UnwrapSchema<(typeof ChangepasswordModel)[k]>
}
