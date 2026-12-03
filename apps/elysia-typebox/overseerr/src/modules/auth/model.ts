import { t, type UnwrapSchema } from 'elysia'

export const AuthModel = {
  postAuthPlexBody: t.Object({ authToken: t.String() }),
  postAuthLocalBody: t.Object({ email: t.String(), password: t.String() }),
  postAuthLogoutResponse200: t.Object({ status: t.Optional(t.String({ example: 'ok' })) }),
  postAuthResetPasswordBody: t.Object({ email: t.String() }),
  postAuthResetPasswordResponse200: t.Object({ status: t.Optional(t.String({ example: 'ok' })) }),
  postAuthResetPasswordByGuidParams: t.Object({
    guid: t.String({ example: '9afef5a7-ec89-4d5f-9397-261e96970b50' }),
  }),
  postAuthResetPasswordByGuidBody: t.Object({ password: t.String() }),
  postAuthResetPasswordByGuidResponse200: t.Object({
    status: t.Optional(t.String({ example: 'ok' })),
  }),
} as const

export type AuthModel = { [k in keyof typeof AuthModel]: UnwrapSchema<(typeof AuthModel)[k]> }
