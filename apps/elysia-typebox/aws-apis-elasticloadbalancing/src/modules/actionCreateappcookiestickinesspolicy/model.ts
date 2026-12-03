import { t, type UnwrapSchema } from 'elysia'

export const ActionCreateappcookiestickinesspolicyModel = {
  GET_CreateAppCookieStickinessPolicyQuery: t.Object({
    LoadBalancerName: t.String(),
    PolicyName: t.String(),
    CookieName: t.String(),
    Action: t.Literal('CreateAppCookieStickinessPolicy'),
    Version: t.Literal('2012-06-01'),
  }),
  GET_CreateAppCookieStickinessPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateAppCookieStickinessPolicyQuery: t.Object({
    Action: t.Literal('CreateAppCookieStickinessPolicy'),
    Version: t.Literal('2012-06-01'),
  }),
  POST_CreateAppCookieStickinessPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateappcookiestickinesspolicyModel = {
  [k in keyof typeof ActionCreateappcookiestickinesspolicyModel]: UnwrapSchema<
    (typeof ActionCreateappcookiestickinesspolicyModel)[k]
  >
}
