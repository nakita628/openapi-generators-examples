import { Hono } from 'hono'
import {
  getTeamdrivesHandler,
  postTeamdrivesHandler,
  getTeamdrivesTeamDriveIdHandler,
  deleteTeamdrivesTeamDriveIdHandler,
  patchTeamdrivesTeamDriveIdHandler,
} from '../routes'

export const teamdrivesHandler = new Hono()
  .get(
    '/teamdrives',
    getTeamdrivesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/teamdrives',
    postTeamdrivesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teamdrives/:teamDriveId',
    getTeamdrivesTeamDriveIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/teamdrives/:teamDriveId',
    deleteTeamdrivesTeamDriveIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/teamdrives/:teamDriveId',
    patchTeamdrivesTeamDriveIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
