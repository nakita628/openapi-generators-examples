import { t, type UnwrapSchema } from 'elysia'
import { BlockStorageSnapshotSchema, LabelsSchema } from '../../components/schemas'

export const BlockStorageSnapshotModel = {
  getBlockStorageSnapshotParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateBlockStorageSnapshotParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateBlockStorageSnapshotBody: t.Object({
    name: t.Optional(
      t.Union([t.String({ maxLength: 255, description: 'Snapshot name' }), t.Null()]),
    ),
    labels: t.Optional(LabelsSchema),
  }),
  deleteBlockStorageSnapshotParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  listBlockStorageSnapshotsResponse200: t.Object({
    'block-storage-snapshots': t.Optional(t.Array(BlockStorageSnapshotSchema)),
  }),
} as const

export type BlockStorageSnapshotModel = {
  [k in keyof typeof BlockStorageSnapshotModel]: UnwrapSchema<(typeof BlockStorageSnapshotModel)[k]>
}
