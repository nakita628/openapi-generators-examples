import { Hono } from 'hono'
import {
  getProjectsHandler,
  postProjectsHandler,
  getProjectsProjectIdHandler,
  deleteProjectsProjectIdHandler,
  patchProjectsProjectIdHandler,
} from '../routes'

export const projectsHandler = new Hono()
  .get(
    '/projects',
    getProjectsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects',
    postProjectsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:project_id',
    getProjectsProjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:project_id',
    deleteProjectsProjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/projects/:project_id',
    patchProjectsProjectIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
