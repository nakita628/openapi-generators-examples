import { t, type UnwrapSchema } from 'elysia'

export const ActionSetidentitymailfromdomainModel = {
  GET_SetIdentityMailFromDomainQuery: t.Object({
    Identity: t.String(),
    MailFromDomain: t.Optional(t.String()),
    BehaviorOnMXFailure: t.Optional(
      t.UnionEnum(['UseDefaultValue', 'RejectMessage'], { default: undefined }),
    ),
    Action: t.Literal('SetIdentityMailFromDomain'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_SetIdentityMailFromDomainHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SetIdentityMailFromDomainQuery: t.Object({
    Action: t.Literal('SetIdentityMailFromDomain'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_SetIdentityMailFromDomainHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSetidentitymailfromdomainModel = {
  [k in keyof typeof ActionSetidentitymailfromdomainModel]: UnwrapSchema<
    (typeof ActionSetidentitymailfromdomainModel)[k]
  >
}
