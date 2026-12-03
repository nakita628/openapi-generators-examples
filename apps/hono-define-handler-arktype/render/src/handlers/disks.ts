import { Hono } from 'hono'
import {
  getDisksHandler,
  postDisksHandler,
  getDisksDiskIdHandler,
  deleteDisksDiskIdHandler,
  patchDisksDiskIdHandler,
  getDisksDiskIdSnapshotsHandler,
  postDisksDiskIdSnapshotsRestoreHandler,
} from '../routes'

export const disksHandler = new Hono()
  .get(
    '/disks',
    getDisksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/disks',
    postDisksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/disks/:diskId',
    getDisksDiskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/disks/:diskId',
    deleteDisksDiskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/disks/:diskId',
    patchDisksDiskIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/disks/:diskId/snapshots',
    getDisksDiskIdSnapshotsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/disks/:diskId/snapshots/restore',
    postDisksDiskIdSnapshotsRestoreHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
