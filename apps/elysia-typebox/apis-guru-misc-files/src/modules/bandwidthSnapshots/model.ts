import { t, type UnwrapSchema } from 'elysia'
import { BandwidthSnapshotEntitySchema } from '../../components/schemas'

export const BandwidthSnapshotsModel = {
  GetBandwidthSnapshotsQuery: t.Object({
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
  GetBandwidthSnapshotsResponse200: t.Array(BandwidthSnapshotEntitySchema),
} as const

export type BandwidthSnapshotsModel = {
  [k in keyof typeof BandwidthSnapshotsModel]: UnwrapSchema<(typeof BandwidthSnapshotsModel)[k]>
}
