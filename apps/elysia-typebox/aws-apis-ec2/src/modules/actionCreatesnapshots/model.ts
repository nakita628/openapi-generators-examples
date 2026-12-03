import { t, type UnwrapSchema } from 'elysia'
import {
  BooleanSchema,
  InstanceIdWithVolumeResolverSchema,
  TagSpecificationSchema,
  VolumeIdStringListSchema,
} from '../../components/schemas'

export const ActionCreatesnapshotsModel = {
  GET_CreateSnapshotsQuery: t.Object({
    Description: t.Optional(t.String()),
    InstanceSpecification: t.ObjectString(
      {
        InstanceId: t.Intersect([InstanceIdWithVolumeResolverSchema, t.Unknown()]),
        ExcludeBootVolume: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
        ExcludeDataVolumeIds: t.Optional(t.Intersect([VolumeIdStringListSchema, t.Unknown()])),
      },
      { description: 'The instance details to specify which volumes should be snapshotted.' },
    ),
    OutpostArn: t.Optional(t.String()),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    DryRun: t.Optional(t.Boolean()),
    CopyTagsFromSource: t.Optional(t.Literal('volume')),
    Action: t.Literal('CreateSnapshots'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateSnapshotsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateSnapshotsQuery: t.Object({
    Action: t.Literal('CreateSnapshots'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateSnapshotsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatesnapshotsModel = {
  [k in keyof typeof ActionCreatesnapshotsModel]: UnwrapSchema<
    (typeof ActionCreatesnapshotsModel)[k]
  >
}
