import { t, type UnwrapSchema } from 'elysia'

export const ActionModifyvolumeModel = {
  GET_ModifyVolumeQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    VolumeId: t.String(),
    Size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    VolumeType: t.Optional(
      t.UnionEnum(['standard', 'io1', 'io2', 'gp2', 'sc1', 'st1', 'gp3'], { default: undefined }),
    ),
    Iops: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Throughput: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    MultiAttachEnabled: t.Optional(t.Boolean()),
    Action: t.Literal('ModifyVolume'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyVolumeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyVolumeQuery: t.Object({
    Action: t.Literal('ModifyVolume'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyVolumeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyvolumeModel = {
  [k in keyof typeof ActionModifyvolumeModel]: UnwrapSchema<(typeof ActionModifyvolumeModel)[k]>
}
