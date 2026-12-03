import { t, type UnwrapSchema } from 'elysia'
import { RemoteBandwidthSnapshotEntitySchema } from '../../components/schemas'

export const RemoteBandwidthSnapshotsModel = {
  GetRemoteBandwidthSnapshotsQuery: t.Object({
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort_by: t.Optional(t.ObjectString({})),
    filter: t.Optional(t.ObjectString({})),
    filter_gt: t.Optional(t.ObjectString({})),
    filter_gteq: t.Optional(t.ObjectString({})),
    filter_like: t.Optional(t.ObjectString({})),
    filter_lt: t.Optional(t.ObjectString({})),
    filter_lteq: t.Optional(t.ObjectString({})),
  }),
  GetRemoteBandwidthSnapshotsResponse200: t.Array(RemoteBandwidthSnapshotEntitySchema),
} as const

export type RemoteBandwidthSnapshotsModel = {
  [k in keyof typeof RemoteBandwidthSnapshotsModel]: UnwrapSchema<
    (typeof RemoteBandwidthSnapshotsModel)[k]
  >
}
