import { t, type UnwrapSchema } from 'elysia'
import { UsageSnapshotEntitySchema } from '../../components/schemas'

export const UsageSnapshotsModel = {
  GetUsageSnapshotsQuery: t.Object({
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  GetUsageSnapshotsResponse200: t.Array(UsageSnapshotEntitySchema),
} as const

export type UsageSnapshotsModel = {
  [k in keyof typeof UsageSnapshotsModel]: UnwrapSchema<(typeof UsageSnapshotsModel)[k]>
}
