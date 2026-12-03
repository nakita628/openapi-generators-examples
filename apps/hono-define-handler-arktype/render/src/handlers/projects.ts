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
    getProjectsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects',
    postProjectsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId',
    getProjectsProjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:projectId',
    deleteProjectsProjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/projects/:projectId',
    patchProjectsProjectIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
