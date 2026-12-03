import { t, type UnwrapSchema } from 'elysia'

export const ActionUploadsshpublickeyModel = {
  GET_UploadSSHPublicKeyQuery: t.Object({
    UserName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 64 }),
    SSHPublicKeyBody: t.String({
      pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
      minLength: 1,
      maxLength: 16384,
    }),
    Action: t.Literal('UploadSSHPublicKey'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_UploadSSHPublicKeyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UploadSSHPublicKeyQuery: t.Object({
    Action: t.Literal('UploadSSHPublicKey'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_UploadSSHPublicKeyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUploadsshpublickeyModel = {
  [k in keyof typeof ActionUploadsshpublickeyModel]: UnwrapSchema<
    (typeof ActionUploadsshpublickeyModel)[k]
  >
}
