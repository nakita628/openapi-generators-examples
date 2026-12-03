import { t, type UnwrapSchema } from 'elysia'

export const ActionListdomainnamesModel = {
  GET_ListDomainNamesQuery: t.Object({
    Action: t.Literal('ListDomainNames'),
    Version: t.Literal('2013-01-01'),
  }),
  GET_ListDomainNamesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListDomainNamesQuery: t.Object({
    Action: t.Literal('ListDomainNames'),
    Version: t.Literal('2013-01-01'),
  }),
  POST_ListDomainNamesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListdomainnamesModel = {
  [k in keyof typeof ActionListdomainnamesModel]: UnwrapSchema<
    (typeof ActionListdomainnamesModel)[k]
  >
}
