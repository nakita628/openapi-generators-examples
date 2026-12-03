import { Hono } from 'hono'
import { getProjectsHandler, postProjectsHandler, deleteProjectsProjectIdHandler } from '../routes'

export const projectsHandler = new Hono()
  .get(
    '/projects',
    getProjectsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects',
    postProjectsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:projectId',
    deleteProjectsProjectIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
