import { Hono } from 'hono'
import {
  getBlockStorageSnapshotIdHandler,
  putBlockStorageSnapshotIdHandler,
  deleteBlockStorageSnapshotIdHandler,
  getBlockStorageSnapshotHandler,
} from '../routes'

export const blockStorageSnapshotHandler = new Hono()
  .get(
    '/block-storage-snapshot/:id',
    getBlockStorageSnapshotIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/block-storage-snapshot/:id',
    putBlockStorageSnapshotIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/block-storage-snapshot/:id',
    deleteBlockStorageSnapshotIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/block-storage-snapshot',
    getBlockStorageSnapshotHandler(async (c) => { throw new Error('Not implemented') }),
  )
