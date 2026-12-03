import { t, type UnwrapSchema } from 'elysia'
import { LoadPermissionListRequestSchema } from '../../components/schemas'

export const ActionModifyfpgaimageattributeModel = {
  GET_ModifyFpgaImageAttributeQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    FpgaImageId: t.String(),
    Attribute: t.Optional(
      t.UnionEnum(['description', 'name', 'loadPermission', 'productCodes'], {
        default: undefined,
      }),
    ),
    OperationType: t.Optional(t.UnionEnum(['add', 'remove'], { default: undefined })),
    UserId: t.Optional(t.Array(t.String())),
    UserGroup: t.Optional(t.Array(t.String())),
    ProductCode: t.Optional(t.Array(t.String())),
    LoadPermission: t.Optional(
      t.ObjectString(
        {
          Add: t.Optional(t.Intersect([LoadPermissionListRequestSchema, t.Unknown()])),
          Remove: t.Optional(t.Intersect([LoadPermissionListRequestSchema, t.Unknown()])),
        },
        {
          description:
            'Describes modifications to the load permissions of an Amazon FPGA image (AFI).',
        },
      ),
    ),
    Description: t.Optional(t.String()),
    Name: t.Optional(t.String()),
    Action: t.Literal('ModifyFpgaImageAttribute'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyFpgaImageAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyFpgaImageAttributeQuery: t.Object({
    Action: t.Literal('ModifyFpgaImageAttribute'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyFpgaImageAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyfpgaimageattributeModel = {
  [k in keyof typeof ActionModifyfpgaimageattributeModel]: UnwrapSchema<
    (typeof ActionModifyfpgaimageattributeModel)[k]
  >
}
