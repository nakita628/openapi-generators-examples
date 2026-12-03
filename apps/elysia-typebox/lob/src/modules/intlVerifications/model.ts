import { t, type UnwrapSchema } from 'elysia'

export const IntlVerificationsModel = {
  intl_verificationHeaders: t.Object({
    'x-lang-output': t.Optional(t.UnionEnum(['native', 'match'], { default: undefined })),
  }),
} as const

export type IntlVerificationsModel = {
  [k in keyof typeof IntlVerificationsModel]: UnwrapSchema<(typeof IntlVerificationsModel)[k]>
}
