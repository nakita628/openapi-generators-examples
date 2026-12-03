import { t, type UnwrapSchema } from 'elysia'
import { TagSpecificationSchema } from '../../components/schemas'

export const ActionCreatesnapshotModel = {
  GET_CreateSnapshotQuery: t.Object({
    Description: t.Optional(t.String()),
    OutpostArn: t.Optional(t.String()),
    VolumeId: t.String(),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('CreateSnapshot'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateSnapshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateSnapshotQuery: t.Object({
    Action: t.Literal('CreateSnapshot'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateSnapshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatesnapshotModel = {
  [k in keyof typeof ActionCreatesnapshotModel]: UnwrapSchema<(typeof ActionCreatesnapshotModel)[k]>
}
