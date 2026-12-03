import { Hono } from 'hono'
import {
  getDrivesHandler,
  postDrivesHandler,
  getDrivesDriveIdHandler,
  deleteDrivesDriveIdHandler,
  patchDrivesDriveIdHandler,
  postDrivesDriveIdHideHandler,
  postDrivesDriveIdUnhideHandler,
} from '../routes'

export const drivesHandler = new Hono()
  .get(
    '/drives',
    getDrivesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/drives',
    postDrivesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/drives/:driveId',
    getDrivesDriveIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/drives/:driveId',
    deleteDrivesDriveIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/drives/:driveId',
    patchDrivesDriveIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/drives/:driveId/hide',
    postDrivesDriveIdHideHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/drives/:driveId/unhide',
    postDrivesDriveIdUnhideHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
