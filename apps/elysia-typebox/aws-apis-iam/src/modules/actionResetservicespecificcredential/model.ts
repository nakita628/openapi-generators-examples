import { t, type UnwrapSchema } from 'elysia'

export const ActionResetservicespecificcredentialModel = {
  GET_ResetServiceSpecificCredentialQuery: t.Object({
    UserName: t.Optional(t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 64 })),
    ServiceSpecificCredentialId: t.String({ pattern: '[\\w]+', minLength: 20, maxLength: 128 }),
    Action: t.Literal('ResetServiceSpecificCredential'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_ResetServiceSpecificCredentialHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ResetServiceSpecificCredentialQuery: t.Object({
    Action: t.Literal('ResetServiceSpecificCredential'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_ResetServiceSpecificCredentialHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionResetservicespecificcredentialModel = {
  [k in keyof typeof ActionResetservicespecificcredentialModel]: UnwrapSchema<
    (typeof ActionResetservicespecificcredentialModel)[k]
  >
}
