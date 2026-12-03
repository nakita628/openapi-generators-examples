import { t, type UnwrapSchema } from 'elysia'

export const VerifypasswordchangeModel = {
  postVerifyPasswordChangeBody: t.Object(
    {
      guid: t.Optional(
        t.String({
          example: 'd5e53b3a-ffc1-4436-b085-04aaed5ec861',
          description: 'The password reset code',
        }),
      ),
      password: t.Optional(t.String({ example: 'hunter3', description: 'The new password' })),
    },
    { title: 'Sample' },
  ),
} as const

export type VerifypasswordchangeModel = {
  [k in keyof typeof VerifypasswordchangeModel]: UnwrapSchema<(typeof VerifypasswordchangeModel)[k]>
}
