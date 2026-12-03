import { t, type UnwrapSchema } from 'elysia'
import { TagSpecificationSchema } from '../../components/schemas'

export const ActionCreatevolumeModel = {
  GET_CreateVolumeQuery: t.Object({
    AvailabilityZone: t.String(),
    Encrypted: t.Optional(t.Boolean()),
    Iops: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    KmsKeyId: t.Optional(t.String()),
    OutpostArn: t.Optional(t.String()),
    Size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    SnapshotId: t.Optional(t.String()),
    VolumeType: t.Optional(
      t.UnionEnum(['standard', 'io1', 'io2', 'gp2', 'sc1', 'st1', 'gp3'], { default: undefined }),
    ),
    DryRun: t.Optional(t.Boolean()),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    MultiAttachEnabled: t.Optional(t.Boolean()),
    Throughput: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ClientToken: t.Optional(t.String()),
    Action: t.Literal('CreateVolume'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateVolumeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateVolumeQuery: t.Object({
    Action: t.Literal('CreateVolume'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateVolumeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatevolumeModel = {
  [k in keyof typeof ActionCreatevolumeModel]: UnwrapSchema<(typeof ActionCreatevolumeModel)[k]>
}
