import { t, type UnwrapSchema } from 'elysia'
import { CreateVolumePermissionListSchema } from '../../components/schemas'

export const ActionModifysnapshotattributeModel = {
  GET_ModifySnapshotAttributeQuery: t.Object({
    Attribute: t.Optional(
      t.UnionEnum(['productCodes', 'createVolumePermission'], { default: undefined }),
    ),
    CreateVolumePermission: t.Optional(
      t.ObjectString(
        {
          Add: t.Optional(t.Intersect([CreateVolumePermissionListSchema, t.Unknown()])),
          Remove: t.Optional(t.Intersect([CreateVolumePermissionListSchema, t.Unknown()])),
        },
        {
          description:
            'Describes modifications to the list of create volume permissions for a volume.',
        },
      ),
    ),
    UserGroup: t.Optional(t.Array(t.String())),
    OperationType: t.Optional(t.UnionEnum(['add', 'remove'], { default: undefined })),
    SnapshotId: t.String(),
    UserId: t.Optional(t.Array(t.String())),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('ModifySnapshotAttribute'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifySnapshotAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifySnapshotAttributeQuery: t.Object({
    Action: t.Literal('ModifySnapshotAttribute'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifySnapshotAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifysnapshotattributeModel = {
  [k in keyof typeof ActionModifysnapshotattributeModel]: UnwrapSchema<
    (typeof ActionModifysnapshotattributeModel)[k]
  >
}
