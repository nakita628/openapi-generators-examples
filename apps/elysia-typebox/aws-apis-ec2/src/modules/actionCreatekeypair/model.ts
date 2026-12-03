import { t, type UnwrapSchema } from 'elysia'
import { TagSpecificationSchema } from '../../components/schemas'

export const ActionCreatekeypairModel = {
  GET_CreateKeyPairQuery: t.Object({
    KeyName: t.String(),
    DryRun: t.Optional(t.Boolean()),
    KeyType: t.Optional(t.UnionEnum(['rsa', 'ed25519'], { default: undefined })),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    KeyFormat: t.Optional(t.UnionEnum(['pem', 'ppk'], { default: undefined })),
    Action: t.Literal('CreateKeyPair'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateKeyPairHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateKeyPairQuery: t.Object({
    Action: t.Literal('CreateKeyPair'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateKeyPairHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatekeypairModel = {
  [k in keyof typeof ActionCreatekeypairModel]: UnwrapSchema<(typeof ActionCreatekeypairModel)[k]>
}
