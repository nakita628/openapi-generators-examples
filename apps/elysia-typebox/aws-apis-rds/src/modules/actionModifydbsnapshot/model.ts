import { t, type UnwrapSchema } from 'elysia'

export const ActionModifydbsnapshotModel = {
  GET_ModifyDBSnapshotQuery: t.Object({
    DBSnapshotIdentifier: t.String(),
    EngineVersion: t.Optional(t.String()),
    OptionGroupName: t.Optional(t.String()),
    Action: t.Literal('ModifyDBSnapshot'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_ModifyDBSnapshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyDBSnapshotQuery: t.Object({
    Action: t.Literal('ModifyDBSnapshot'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_ModifyDBSnapshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifydbsnapshotModel = {
  [k in keyof typeof ActionModifydbsnapshotModel]: UnwrapSchema<
    (typeof ActionModifydbsnapshotModel)[k]
  >
}
