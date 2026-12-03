import { t, type UnwrapSchema } from 'elysia'
import { SnapshotSchema } from '../../components/schemas'

export const SnapshotModel = {
  getSnapshotParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  deleteSnapshotParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  listSnapshotsResponse200: t.Object({ snapshots: t.Optional(t.Array(SnapshotSchema)) }),
} as const

export type SnapshotModel = {
  [k in keyof typeof SnapshotModel]: UnwrapSchema<(typeof SnapshotModel)[k]>
}
