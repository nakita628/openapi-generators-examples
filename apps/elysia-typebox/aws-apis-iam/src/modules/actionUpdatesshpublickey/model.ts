import { t, type UnwrapSchema } from 'elysia'

export const ActionUpdatesshpublickeyModel = {
  GET_UpdateSSHPublicKeyQuery: t.Object({
    UserName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 64 }),
    SSHPublicKeyId: t.String({ pattern: '[\\w]+', minLength: 20, maxLength: 128 }),
    Status: t.UnionEnum(['Active', 'Inactive'], { default: undefined }),
    Action: t.Literal('UpdateSSHPublicKey'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_UpdateSSHPublicKeyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UpdateSSHPublicKeyQuery: t.Object({
    Action: t.Literal('UpdateSSHPublicKey'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_UpdateSSHPublicKeyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUpdatesshpublickeyModel = {
  [k in keyof typeof ActionUpdatesshpublickeyModel]: UnwrapSchema<
    (typeof ActionUpdatesshpublickeyModel)[k]
  >
}
