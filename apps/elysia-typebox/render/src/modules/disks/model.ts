import { t, type UnwrapSchema } from 'elysia'
import { DiskSnapshotSchema, DiskWithCursorSchema } from '../../components/schemas'

export const DisksModel = {
  listDisksQuery: t.Object({
    ownerId: t.Optional(t.Array(t.String())),
    diskId: t.Optional(t.Array(t.Unknown())),
    name: t.Optional(t.Array(t.String())),
    createdBefore: t.Optional(t.Date()),
    createdAfter: t.Optional(t.Date()),
    updatedBefore: t.Optional(t.Date()),
    updatedAfter: t.Optional(t.Date()),
    serviceId: t.Optional(t.Array(t.String())),
    cursor: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, description: 'Defaults to 20', default: 20 }),
    ),
  }),
  listDisksResponse200: t.Array(DiskWithCursorSchema),
  addDiskBody: t.Object({
    name: t.String(),
    sizeGB: t.Integer({ maximum: 9007199254740991 }),
    mountPath: t.String(),
    serviceId: t.String(),
  }),
  addDiskResponse201: t.Object({
    id: t.Unknown(),
    name: t.String(),
    sizeGB: t.Integer({ maximum: 9007199254740991 }),
    mountPath: t.String(),
    serviceId: t.Optional(t.String()),
    createdAt: t.Date(),
    updatedAt: t.Date(),
  }),
  retrieveDiskParams: t.Object({
    diskId: t.String({ pattern: '^dsk-[0-9a-z]{20}$', example: 'dsk-cph1rs3idesc73a2b2mg' }),
  }),
  retrieveDiskResponse200: t.Unknown(),
  deleteDiskParams: t.Object({
    diskId: t.String({ pattern: '^dsk-[0-9a-z]{20}$', example: 'dsk-cph1rs3idesc73a2b2mg' }),
  }),
  updateDiskParams: t.Object({
    diskId: t.String({ pattern: '^dsk-[0-9a-z]{20}$', example: 'dsk-cph1rs3idesc73a2b2mg' }),
  }),
  updateDiskBody: t.Object({
    name: t.Optional(t.String()),
    sizeGB: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    mountPath: t.Optional(t.String()),
  }),
  updateDiskResponse200: t.Unknown(),
  listSnapshotsParams: t.Object({ diskId: t.String() }),
  listSnapshotsResponse201: t.Array(DiskSnapshotSchema),
  restoreSnapshotParams: t.Object({ diskId: t.String() }),
  restoreSnapshotResponse200: t.Unknown(),
} as const

export type DisksModel = { [k in keyof typeof DisksModel]: UnwrapSchema<(typeof DisksModel)[k]> }
