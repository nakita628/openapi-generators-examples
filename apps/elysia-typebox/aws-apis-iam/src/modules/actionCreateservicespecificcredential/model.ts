import { t, type UnwrapSchema } from 'elysia'

export const ActionCreateservicespecificcredentialModel = {
  GET_CreateServiceSpecificCredentialQuery: t.Object({
    UserName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 64 }),
    ServiceName: t.String(),
    Action: t.Literal('CreateServiceSpecificCredential'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_CreateServiceSpecificCredentialHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateServiceSpecificCredentialQuery: t.Object({
    Action: t.Literal('CreateServiceSpecificCredential'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_CreateServiceSpecificCredentialHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateservicespecificcredentialModel = {
  [k in keyof typeof ActionCreateservicespecificcredentialModel]: UnwrapSchema<
    (typeof ActionCreateservicespecificcredentialModel)[k]
  >
}
