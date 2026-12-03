import { Hono } from 'hono'
import {
  getProjectStatusesProjectStatusGidHandler,
  deleteProjectStatusesProjectStatusGidHandler,
} from '../routes'

export const projectStatusesHandler = new Hono()
  .get(
    '/project_statuses/:project_status_gid',
    getProjectStatusesProjectStatusGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/project_statuses/:project_status_gid',
    deleteProjectStatusesProjectStatusGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
