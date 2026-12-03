import { Elysia, t } from 'elysia'
import {
  CursorSchema,
  DiskSnapshotSchema,
  DiskWithCursorSchema,
  ErrorSchema,
  InstanceIdSchema,
  SnapshotRestorePOSTSchema,
} from '../../components/schemas'
import { DisksModel } from './model'

export const disks = new Elysia()
  .model({
    Cursor: CursorSchema,
    DiskSnapshot: DiskSnapshotSchema,
    DiskWithCursor: DiskWithCursorSchema,
    Error: ErrorSchema,
    InstanceId: InstanceIdSchema,
    SnapshotRestorePOST: SnapshotRestorePOSTSchema,
  })
  .get('/disks', ({ query }) => { throw new Error('Not implemented') }, {
    query: DisksModel.listDisksQuery,
    response: {
      200: DisksModel.listDisksResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Disks'],
      summary: 'List disks',
      description:
        'List persistent disks matching the provided filters. If no filters are provided, returns all disks you have permissions to view.\n',
      operationId: 'list-disks',
    },
  })
  .post('/disks', ({ body }) => { throw new Error('Not implemented') }, {
    body: DisksModel.addDiskBody,
    response: {
      201: DisksModel.addDiskResponse201,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Disks'],
      summary: 'Add disk',
      description:
        'Attach a persistent disk to a web service, private service, or background worker.\n\nThe service must be redeployed for the disk to be attached.\n',
      operationId: 'add-disk',
    },
  })
  .get('/disks/:diskId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DisksModel.retrieveDiskParams,
    response: {
      200: DisksModel.retrieveDiskResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Disks'],
      summary: 'Retrieve disk',
      description: 'Retrieve the persistent disk with the provided ID.\n',
      operationId: 'retrieve-disk',
    },
  })
  .delete('/disks/:diskId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DisksModel.deleteDiskParams,
    response: {
      204: t.Void(),
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Disks'],
      summary: 'Delete disk',
      description:
        "Delete a persistent disk attached to a service.\n\n**All data on the disk will be lost.** The disk's associated service will immediately lose access to it.\n",
      operationId: 'delete-disk',
    },
  })
  .patch('/disks/:diskId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DisksModel.updateDiskParams,
    body: DisksModel.updateDiskBody,
    response: {
      200: DisksModel.updateDiskResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Disks'],
      summary: 'Update disk',
      description:
        "Update the persistent disk with the provided ID.\n\nThe disk's associated service must be deployed and active for updates to take effect.\n\nWhen resizing a disk, the new size must be greater than the current size.\n",
      operationId: 'update-disk',
    },
  })
  .get('/disks/:diskId/snapshots', ({ params }) => { throw new Error('Not implemented') }, {
    params: DisksModel.listSnapshotsParams,
    response: {
      201: DisksModel.listSnapshotsResponse201,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Disks'],
      summary: 'List snapshots',
      description:
        "List snapshots for the persistent disk with the provided ID. Each snapshot is a point-in-time copy of the disk's data.\n",
      operationId: 'list-snapshots',
    },
  })
  .post('/disks/:diskId/snapshots/restore', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DisksModel.restoreSnapshotParams,
    body: 'SnapshotRestorePOST',
    response: {
      200: DisksModel.restoreSnapshotResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Disks'],
      summary: 'Restore snapshot',
      description:
        'Restore a persistent disk to an available snapshot.\n\n**This operation is irreversible.** It will overwrite the current disk data. It might also trigger a service deploy.\n\nSnapshot keys returned from the [List snapshots](https://api-docs.render.com/reference/list-snapshots) endpoint expire after 24 hours. If a snapshot key has expired, query the endpoint again for a new key.\n',
      operationId: 'restore-snapshot',
    },
  })
