import { t, type UnwrapSchema } from 'elysia'
import {
  BlockStorageSnapshotRefSchema,
  BlockStorageVolumeSchema,
  LabelsSchema,
} from '../../components/schemas'

export const BlockStorageModel = {
  getBlockStorageVolumeParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateBlockStorageVolumeParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateBlockStorageVolumeBody: t.Object({
    name: t.Optional(t.Union([t.String({ maxLength: 255, description: 'Volume name' }), t.Null()])),
    labels: t.Optional(LabelsSchema),
  }),
  deleteBlockStorageVolumeParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  listBlockStorageVolumesQuery: t.Object({
    'instance-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  listBlockStorageVolumesResponse200: t.Object({
    'block-storage-volumes': t.Optional(t.Array(BlockStorageVolumeSchema)),
  }),
  createBlockStorageVolumeBody: t.Object({
    name: t.Optional(t.String({ maxLength: 255, description: 'Volume name' })),
    size: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Volume size in GiB.\n                            When a snapshot ID is supplied, this defaults to the size of the source volume, but can be set to a larger value.',
      }),
    ),
    labels: t.Optional(LabelsSchema),
    'block-storage-snapshot': t.Optional(BlockStorageSnapshotRefSchema),
  }),
} as const

export type BlockStorageModel = {
  [k in keyof typeof BlockStorageModel]: UnwrapSchema<(typeof BlockStorageModel)[k]>
}
