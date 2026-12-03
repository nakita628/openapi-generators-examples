import { t, type UnwrapSchema } from 'elysia'

export const ActionVerifydomaindkimModel = {
  GET_VerifyDomainDkimQuery: t.Object({
    Domain: t.String(),
    Action: t.Literal('VerifyDomainDkim'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_VerifyDomainDkimHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_VerifyDomainDkimQuery: t.Object({
    Action: t.Literal('VerifyDomainDkim'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_VerifyDomainDkimHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionVerifydomaindkimModel = {
  [k in keyof typeof ActionVerifydomaindkimModel]: UnwrapSchema<
    (typeof ActionVerifydomaindkimModel)[k]
  >
}
