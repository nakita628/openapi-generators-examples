import { t, type UnwrapSchema } from 'elysia'
import { LaunchPermissionListSchema, StringSchema } from '../../components/schemas'

export const ActionModifyimageattributeModel = {
  GET_ModifyImageAttributeQuery: t.Object({
    Attribute: t.Optional(t.String()),
    Description: t.Optional(
      t.ObjectString(
        { Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
        { description: 'Describes a value for a resource attribute that is a String.' },
      ),
    ),
    ImageId: t.String(),
    LaunchPermission: t.Optional(
      t.ObjectString(
        {
          Add: t.Optional(t.Intersect([LaunchPermissionListSchema, t.Unknown()])),
          Remove: t.Optional(t.Intersect([LaunchPermissionListSchema, t.Unknown()])),
        },
        { description: 'Describes a launch permission modification.' },
      ),
    ),
    OperationType: t.Optional(t.UnionEnum(['add', 'remove'], { default: undefined })),
    ProductCode: t.Optional(t.Array(t.String())),
    UserGroup: t.Optional(t.Array(t.String())),
    UserId: t.Optional(t.Array(t.String())),
    Value: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    OrganizationArn: t.Optional(t.Array(t.String())),
    OrganizationalUnitArn: t.Optional(t.Array(t.String())),
    ImdsSupport: t.Optional(
      t.ObjectString(
        { Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
        { description: 'Describes a value for a resource attribute that is a String.' },
      ),
    ),
    Action: t.Literal('ModifyImageAttribute'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyImageAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyImageAttributeQuery: t.Object({
    Action: t.Literal('ModifyImageAttribute'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyImageAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyimageattributeModel = {
  [k in keyof typeof ActionModifyimageattributeModel]: UnwrapSchema<
    (typeof ActionModifyimageattributeModel)[k]
  >
}
