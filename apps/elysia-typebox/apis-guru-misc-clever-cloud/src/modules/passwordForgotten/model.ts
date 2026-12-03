import { t, type UnwrapSchema } from 'elysia'

export const PasswordForgottenModel = {
  postPasswordForgottenQuery: t.Object({
    login: t.Optional(t.String()),
    drop_tokens: t.Optional(t.String()),
  }),
  postPasswordForgottenHeaders: t.Object({ testerpass: t.Optional(t.String()) }),
  getPasswordForgottenKeyParams: t.Object({ key: t.String() }),
  postPasswordForgottenKeyParams: t.Object({ key: t.String() }),
  postPasswordForgottenKeyQuery: t.Object({
    pass: t.Optional(t.String()),
    pass2: t.Optional(t.String()),
  }),
} as const

export type PasswordForgottenModel = {
  [k in keyof typeof PasswordForgottenModel]: UnwrapSchema<(typeof PasswordForgottenModel)[k]>
}
