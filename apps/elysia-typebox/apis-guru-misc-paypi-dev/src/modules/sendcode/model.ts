import { t, type UnwrapSchema } from 'elysia'

export const SendcodeModel = {
  postSendCodeBody: t.Object({ email: t.Optional(t.String()) }),
  postSendCodeResponse200: t.Object({
    message: t.Optional(t.Boolean({ default: 'Verification email sent' })),
    success: t.Optional(t.Boolean({ default: true })),
  }),
  postSendCodeResponse400: t.Object({
    message: t.Optional(
      t.Boolean({ default: 'Unable to send email - please check the email address and try again' }),
    ),
    success: t.Optional(t.Boolean({ default: false })),
  }),
  postSendCodeResponse401: t.Object({
    message: t.Optional(t.String({ default: 'Authorization header value invalid' })),
    success: t.Optional(t.Boolean({ default: false })),
  }),
} as const

export type SendcodeModel = {
  [k in keyof typeof SendcodeModel]: UnwrapSchema<(typeof SendcodeModel)[k]>
}
