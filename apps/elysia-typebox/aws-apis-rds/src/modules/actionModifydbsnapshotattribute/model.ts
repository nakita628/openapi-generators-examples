import { t, type UnwrapSchema } from 'elysia'

export const ActionModifydbsnapshotattributeModel = {
  GET_ModifyDBSnapshotAttributeQuery: t.Object({
    DBSnapshotIdentifier: t.String(),
    AttributeName: t.String(),
    ValuesToAdd: t.Optional(t.Array(t.String())),
    ValuesToRemove: t.Optional(t.Array(t.String())),
    Action: t.Literal('ModifyDBSnapshotAttribute'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_ModifyDBSnapshotAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyDBSnapshotAttributeQuery: t.Object({
    Action: t.Literal('ModifyDBSnapshotAttribute'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_ModifyDBSnapshotAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifydbsnapshotattributeModel = {
  [k in keyof typeof ActionModifydbsnapshotattributeModel]: UnwrapSchema<
    (typeof ActionModifydbsnapshotattributeModel)[k]
  >
}
