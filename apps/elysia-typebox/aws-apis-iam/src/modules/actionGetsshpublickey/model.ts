import { t, type UnwrapSchema } from 'elysia'

export const ActionGetsshpublickeyModel = {
  GET_GetSSHPublicKeyQuery: t.Object({
    UserName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 64 }),
    SSHPublicKeyId: t.String({ pattern: '[\\w]+', minLength: 20, maxLength: 128 }),
    Encoding: t.UnionEnum(['SSH', 'PEM'], { default: undefined }),
    Action: t.Literal('GetSSHPublicKey'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_GetSSHPublicKeyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetSSHPublicKeyQuery: t.Object({
    Action: t.Literal('GetSSHPublicKey'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_GetSSHPublicKeyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetsshpublickeyModel = {
  [k in keyof typeof ActionGetsshpublickeyModel]: UnwrapSchema<
    (typeof ActionGetsshpublickeyModel)[k]
  >
}
