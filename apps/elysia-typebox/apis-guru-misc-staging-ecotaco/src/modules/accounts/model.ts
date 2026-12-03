import { t, type UnwrapSchema } from 'elysia'

export const AccountsModel = {
  GetCurrentUserHeaders: t.Object({
    accept: t.Optional(t.String()),
    'accept-language': t.Optional(t.String()),
  }),
  UpdateUserHeaders: t.Object({
    accept: t.Optional(t.String()),
    'accept-language': t.Optional(t.String()),
  }),
  CreateANewAccountWithAnApplicationKeyHeaders: t.Object({
    accept: t.Optional(t.String()),
    'accept-language': t.Optional(t.String()),
  }),
  ForgetPasswordWithEmailHeaders: t.Object({
    accept: t.Optional(t.String()),
    'accept-language': t.Optional(t.String()),
  }),
  PaymentMethodsHeaders: t.Object({
    accept: t.Optional(t.String()),
    'accept-language': t.Optional(t.String()),
  }),
  SettingsHeaders: t.Object({
    accept: t.Optional(t.String()),
    'accept-language': t.Optional(t.String()),
  }),
  LoginWithEmailPasswordAndApplicationKeyHeaders: t.Object({
    accept: t.Optional(t.String()),
    'accept-language': t.Optional(t.String()),
  }),
  UpdatePasswordHeaders: t.Object({
    accept: t.Optional(t.String()),
    'accept-language': t.Optional(t.String()),
  }),
} as const

export type AccountsModel = {
  [k in keyof typeof AccountsModel]: UnwrapSchema<(typeof AccountsModel)[k]>
}
