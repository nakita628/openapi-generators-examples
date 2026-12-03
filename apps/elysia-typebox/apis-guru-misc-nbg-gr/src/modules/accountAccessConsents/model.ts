import { t, type UnwrapSchema } from 'elysia'

export const AccountAccessConsentsModel = {
  postAccountAccessConsentsHeaders: t.Object({
    'x-fapi-auth-date': t.Optional(t.String()),
    'x-fapi-customer-ip-address': t.Optional(t.String()),
    'x-fapi-interaction-id': t.Optional(t.String()),
    'x-customer-user-agent': t.Optional(t.String()),
    'sandbox-id': t.String(),
  }),
  getAccountAccessConsentsByConsentIdParams: t.Object({
    consentId: t.Union([t.String({ description: 'ConsentId' }), t.Null()]),
  }),
  getAccountAccessConsentsByConsentIdHeaders: t.Object({
    'x-fapi-auth-date': t.Optional(t.String()),
    'x-fapi-customer-ip-address': t.Optional(t.String()),
    'x-fapi-interaction-id': t.Optional(t.String()),
    'x-customer-user-agent': t.Optional(t.String()),
    'sandbox-id': t.String(),
  }),
  deleteAccountAccessConsentsByConsentIdParams: t.Object({
    consentId: t.Union([t.String({ description: 'ConsentId' }), t.Null()]),
  }),
  deleteAccountAccessConsentsByConsentIdHeaders: t.Object({
    'x-fapi-auth-date': t.Optional(t.String()),
    'x-fapi-customer-ip-address': t.Optional(t.String()),
    'x-fapi-interaction-id': t.Optional(t.String()),
    'x-customer-user-agent': t.Optional(t.String()),
    'sandbox-id': t.String(),
  }),
} as const

export type AccountAccessConsentsModel = {
  [k in keyof typeof AccountAccessConsentsModel]: UnwrapSchema<
    (typeof AccountAccessConsentsModel)[k]
  >
}
