import { t, type UnwrapSchema } from 'elysia'

export const ActionRestoremanagedprefixlistversionModel = {
  GET_RestoreManagedPrefixListVersionQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    PrefixListId: t.String(),
    PreviousVersion: t.Integer({ maximum: 9007199254740991 }),
    CurrentVersion: t.Integer({ maximum: 9007199254740991 }),
    Action: t.Literal('RestoreManagedPrefixListVersion'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_RestoreManagedPrefixListVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RestoreManagedPrefixListVersionQuery: t.Object({
    Action: t.Literal('RestoreManagedPrefixListVersion'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_RestoreManagedPrefixListVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRestoremanagedprefixlistversionModel = {
  [k in keyof typeof ActionRestoremanagedprefixlistversionModel]: UnwrapSchema<
    (typeof ActionRestoremanagedprefixlistversionModel)[k]
  >
}
