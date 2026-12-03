import { Hono } from 'hono'
import {
  postSnapshotIdExportHandler,
  getSnapshotIdHandler,
  deleteSnapshotIdHandler,
  getSnapshotHandler,
  postSnapshotIdPromoteHandler,
} from '../routes'

export const snapshotHandler = new Hono()
  .post(
    '/snapshot/:id:export',
    postSnapshotIdExportHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/snapshot/:id',
    getSnapshotIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/snapshot/:id',
    deleteSnapshotIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/snapshot',
    getSnapshotHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/snapshot/:id:promote',
    postSnapshotIdPromoteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
