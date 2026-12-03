import { t, type UnwrapSchema } from 'elysia'

export const SessionsModel = {
  PostSessionsBody: t.Form({
    otp: t.Optional(
      t.String({
        example: '123456',
        description: 'If this user has a 2FA device, provide its OTP or code here.',
      }),
    ),
    partial_session_id: t.Optional(
      t.String({ description: 'Identifier for a partially-completed login' }),
    ),
    password: t.Optional(t.String({ example: 'password', description: 'Password for sign in' })),
    username: t.Optional(t.String({ example: 'username', description: 'Username to sign in as' })),
  }),
} as const

export type SessionsModel = {
  [k in keyof typeof SessionsModel]: UnwrapSchema<(typeof SessionsModel)[k]>
}
