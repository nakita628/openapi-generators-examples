import { Hono } from 'hono'
import {
  putSnapshotsUploadsSessionIdHandler,
  postSnapshotsUploadsSessionIdHandler,
  deleteSnapshotsUploadsSessionIdHandler,
  getSnapshotsProjectIdLanguageHandler,
  postSnapshotsProjectIdLanguageHandler,
} from '../routes'

export const snapshotsHandler = new Hono()
  .put(
    '/snapshots/uploads/:session-id',
    putSnapshotsUploadsSessionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/snapshots/uploads/:session-id',
    postSnapshotsUploadsSessionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/snapshots/uploads/:session-id',
    deleteSnapshotsUploadsSessionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/snapshots/:project-id/:language',
    getSnapshotsProjectIdLanguageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/snapshots/:project-id/:language',
    postSnapshotsProjectIdLanguageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
