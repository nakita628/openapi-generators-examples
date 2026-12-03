import { Hono } from 'hono'
import {
  getVolumesHandler,
  postVolumesHandler,
  getVolumesExternalHandler,
  getVolumesSnapshotHandler,
  postVolumesSnapshotHandler,
  deleteVolumesSnapshotHandler,
} from '../routes'

export const volumesHandler = new Hono()
  .get(
    '/volumes',
    getVolumesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/volumes',
    postVolumesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/volumes/external',
    getVolumesExternalHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/volumes/snapshot',
    getVolumesSnapshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/volumes/snapshot',
    postVolumesSnapshotHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/volumes/snapshot',
    deleteVolumesSnapshotHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
