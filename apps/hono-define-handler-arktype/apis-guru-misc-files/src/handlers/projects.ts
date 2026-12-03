import { Hono } from 'hono'
import {
  getProjectsHandler,
  postProjectsHandler,
  getProjectsIdHandler,
  deleteProjectsIdHandler,
  patchProjectsIdHandler,
} from '../routes'

export const projectsHandler = new Hono()
  .get(
    '/projects',
    getProjectsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects',
    postProjectsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:id',
    getProjectsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:id',
    deleteProjectsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/projects/:id',
    patchProjectsIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
