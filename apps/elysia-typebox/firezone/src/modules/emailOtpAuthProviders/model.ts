import { t, type UnwrapSchema } from 'elysia'

export const EmailOtpAuthProvidersModel = {
  PortalAPIEmailOTPAuthProviderControllerIndexQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    page_cursor: t.Optional(t.String()),
    name: t.Optional(t.String()),
  }),
  PortalAPIEmailOTPAuthProviderControllerShowParams: t.Object({ id: t.String() }),
} as const

export type EmailOtpAuthProvidersModel = {
  [k in keyof typeof EmailOtpAuthProvidersModel]: UnwrapSchema<
    (typeof EmailOtpAuthProvidersModel)[k]
  >
}
