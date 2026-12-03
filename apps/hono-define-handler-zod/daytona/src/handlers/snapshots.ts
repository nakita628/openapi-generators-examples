import { Hono } from 'hono'
import {
  getSnapshotsHandler,
  postSnapshotsHandler,
  getSnapshotsIdHandler,
  deleteSnapshotsIdHandler,
  getSnapshotsIdBuildLogsHandler,
  getSnapshotsIdBuildLogsUrlHandler,
  postSnapshotsIdActivateHandler,
  postSnapshotsIdDeactivateHandler,
} from '../routes'

export const snapshotsHandler = new Hono()
  .get(
    '/snapshots',
    getSnapshotsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/snapshots',
    postSnapshotsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/snapshots/:id',
    getSnapshotsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/snapshots/:id',
    deleteSnapshotsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/snapshots/:id/build-logs',
    getSnapshotsIdBuildLogsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/snapshots/:id/build-logs-url',
    getSnapshotsIdBuildLogsUrlHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/snapshots/:id/activate',
    postSnapshotsIdActivateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/snapshots/:id/deactivate',
    postSnapshotsIdDeactivateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
