import { Hono } from 'hono'
import {
  putBlockStorageIdAttachHandler,
  getBlockStorageIdHandler,
  putBlockStorageIdHandler,
  deleteBlockStorageIdHandler,
  postBlockStorageIdCreateSnapshotHandler,
  putBlockStorageIdResizeVolumeHandler,
  putBlockStorageIdDetachHandler,
  getBlockStorageHandler,
  postBlockStorageHandler,
} from '../routes'

export const blockStorageHandler = new Hono()
  .put(
    '/block-storage/:id:attach',
    putBlockStorageIdAttachHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/block-storage/:id',
    getBlockStorageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/block-storage/:id',
    putBlockStorageIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/block-storage/:id',
    deleteBlockStorageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/block-storage/:id:create-snapshot',
    postBlockStorageIdCreateSnapshotHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/block-storage/:id:resize-volume',
    putBlockStorageIdResizeVolumeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/block-storage/:id:detach',
    putBlockStorageIdDetachHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/block-storage',
    getBlockStorageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/block-storage',
    postBlockStorageHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
