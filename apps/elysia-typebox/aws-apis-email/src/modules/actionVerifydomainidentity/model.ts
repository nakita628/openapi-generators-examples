import { t, type UnwrapSchema } from 'elysia'

export const ActionVerifydomainidentityModel = {
  GET_VerifyDomainIdentityQuery: t.Object({
    Domain: t.String(),
    Action: t.Literal('VerifyDomainIdentity'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_VerifyDomainIdentityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_VerifyDomainIdentityQuery: t.Object({
    Action: t.Literal('VerifyDomainIdentity'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_VerifyDomainIdentityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionVerifydomainidentityModel = {
  [k in keyof typeof ActionVerifydomainidentityModel]: UnwrapSchema<
    (typeof ActionVerifydomainidentityModel)[k]
  >
}
