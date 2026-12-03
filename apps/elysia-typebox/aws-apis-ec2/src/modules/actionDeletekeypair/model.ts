import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletekeypairModel = {
  GET_DeleteKeyPairQuery: t.Object({
    KeyName: t.Optional(t.String()),
    KeyPairId: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DeleteKeyPair'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteKeyPairHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteKeyPairQuery: t.Object({
    Action: t.Literal('DeleteKeyPair'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteKeyPairHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletekeypairModel = {
  [k in keyof typeof ActionDeletekeypairModel]: UnwrapSchema<(typeof ActionDeletekeypairModel)[k]>
}
