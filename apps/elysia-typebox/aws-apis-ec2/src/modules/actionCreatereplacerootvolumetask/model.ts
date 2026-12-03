import { t, type UnwrapSchema } from 'elysia'
import { TagSpecificationSchema } from '../../components/schemas'

export const ActionCreatereplacerootvolumetaskModel = {
  GET_CreateReplaceRootVolumeTaskQuery: t.Object({
    InstanceId: t.String(),
    SnapshotId: t.Optional(t.String()),
    ClientToken: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    ImageId: t.Optional(t.String()),
    DeleteReplacedRootVolume: t.Optional(t.Boolean()),
    Action: t.Literal('CreateReplaceRootVolumeTask'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateReplaceRootVolumeTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateReplaceRootVolumeTaskQuery: t.Object({
    Action: t.Literal('CreateReplaceRootVolumeTask'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateReplaceRootVolumeTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatereplacerootvolumetaskModel = {
  [k in keyof typeof ActionCreatereplacerootvolumetaskModel]: UnwrapSchema<
    (typeof ActionCreatereplacerootvolumetaskModel)[k]
  >
}
