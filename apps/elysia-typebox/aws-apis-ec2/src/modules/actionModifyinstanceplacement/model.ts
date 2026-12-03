import { t, type UnwrapSchema } from 'elysia'

export const ActionModifyinstanceplacementModel = {
  GET_ModifyInstancePlacementQuery: t.Object({
    Affinity: t.Optional(t.UnionEnum(['default', 'host'], { default: undefined })),
    GroupName: t.Optional(t.String()),
    HostId: t.Optional(t.String()),
    InstanceId: t.String(),
    Tenancy: t.Optional(t.UnionEnum(['dedicated', 'host'], { default: undefined })),
    PartitionNumber: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    HostResourceGroupArn: t.Optional(t.String()),
    GroupId: t.Optional(t.String()),
    Action: t.Literal('ModifyInstancePlacement'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyInstancePlacementHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyInstancePlacementQuery: t.Object({
    Action: t.Literal('ModifyInstancePlacement'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyInstancePlacementHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyinstanceplacementModel = {
  [k in keyof typeof ActionModifyinstanceplacementModel]: UnwrapSchema<
    (typeof ActionModifyinstanceplacementModel)[k]
  >
}
