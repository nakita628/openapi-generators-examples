import { t, type UnwrapSchema } from 'elysia'

export const ActionModifydbclustersnapshotattributeModel = {
  GET_ModifyDBClusterSnapshotAttributeQuery: t.Object({
    DBClusterSnapshotIdentifier: t.String(),
    AttributeName: t.String(),
    ValuesToAdd: t.Optional(t.Array(t.String())),
    ValuesToRemove: t.Optional(t.Array(t.String())),
    Action: t.Literal('ModifyDBClusterSnapshotAttribute'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_ModifyDBClusterSnapshotAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyDBClusterSnapshotAttributeQuery: t.Object({
    Action: t.Literal('ModifyDBClusterSnapshotAttribute'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_ModifyDBClusterSnapshotAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifydbclustersnapshotattributeModel = {
  [k in keyof typeof ActionModifydbclustersnapshotattributeModel]: UnwrapSchema<
    (typeof ActionModifydbclustersnapshotattributeModel)[k]
  >
}
