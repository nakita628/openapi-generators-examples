import { t, type UnwrapSchema } from 'elysia'

export const CheckcodeModel = {
  postCheckCodeBody: t.Object({
    code: t.Optional(t.String({ default: 123456 })),
    email: t.Optional(t.String({ default: 'test@test.com' })),
  }),
  postCheckCodeResponse200: t.Object({
    message: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  postCheckCodeResponse401: t.Object({
    message: t.Optional(t.String({ default: 'Authorization header value invalid' })),
    success: t.Optional(t.Boolean({ default: false })),
  }),
  postCheckCodeResponse403: t.Object({
    message: t.Optional(
      t.String({ default: 'Number of tries exceeded, please request a new code' }),
    ),
    success: t.Optional(t.Boolean({ default: false })),
  }),
} as const

export type CheckcodeModel = {
  [k in keyof typeof CheckcodeModel]: UnwrapSchema<(typeof CheckcodeModel)[k]>
}
