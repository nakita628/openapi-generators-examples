import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletesshpublickeyModel = {
  GET_DeleteSSHPublicKeyQuery: t.Object({
    UserName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 64 }),
    SSHPublicKeyId: t.String({ pattern: '[\\w]+', minLength: 20, maxLength: 128 }),
    Action: t.Literal('DeleteSSHPublicKey'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_DeleteSSHPublicKeyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteSSHPublicKeyQuery: t.Object({
    Action: t.Literal('DeleteSSHPublicKey'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_DeleteSSHPublicKeyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletesshpublickeyModel = {
  [k in keyof typeof ActionDeletesshpublickeyModel]: UnwrapSchema<
    (typeof ActionDeletesshpublickeyModel)[k]
  >
}
