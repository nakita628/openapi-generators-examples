import { t, type UnwrapSchema } from 'elysia'
import { TagSpecificationSchema } from '../../components/schemas'

export const ActionImportkeypairModel = {
  GET_ImportKeyPairQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    KeyName: t.String(),
    PublicKeyMaterial: t.String(),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    Action: t.Literal('ImportKeyPair'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ImportKeyPairHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ImportKeyPairQuery: t.Object({
    Action: t.Literal('ImportKeyPair'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ImportKeyPairHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionImportkeypairModel = {
  [k in keyof typeof ActionImportkeypairModel]: UnwrapSchema<(typeof ActionImportkeypairModel)[k]>
}
