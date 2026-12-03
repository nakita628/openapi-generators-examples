import { t, type UnwrapSchema } from 'elysia'

export const ActionUpdateservicespecificcredentialModel = {
  GET_UpdateServiceSpecificCredentialQuery: t.Object({
    UserName: t.Optional(t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 64 })),
    ServiceSpecificCredentialId: t.String({ pattern: '[\\w]+', minLength: 20, maxLength: 128 }),
    Status: t.UnionEnum(['Active', 'Inactive'], { default: undefined }),
    Action: t.Literal('UpdateServiceSpecificCredential'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_UpdateServiceSpecificCredentialHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UpdateServiceSpecificCredentialQuery: t.Object({
    Action: t.Literal('UpdateServiceSpecificCredential'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_UpdateServiceSpecificCredentialHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUpdateservicespecificcredentialModel = {
  [k in keyof typeof ActionUpdateservicespecificcredentialModel]: UnwrapSchema<
    (typeof ActionUpdateservicespecificcredentialModel)[k]
  >
}
