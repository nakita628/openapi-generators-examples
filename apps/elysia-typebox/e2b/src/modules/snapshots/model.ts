import { t, type UnwrapSchema } from 'elysia'
import { SnapshotInfoSchema } from '../../components/schemas'

export const SnapshotsModel = {
  getSnapshotsQuery: t.Object({
    sandboxID: t.Optional(t.String({ description: 'Filter snapshots by source sandbox ID' })),
    name: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 100 })),
    nextToken: t.Optional(t.String()),
  }),
  getSnapshotsResponse200: t.Array(SnapshotInfoSchema),
} as const

export type SnapshotsModel = {
  [k in keyof typeof SnapshotsModel]: UnwrapSchema<(typeof SnapshotsModel)[k]>
}
