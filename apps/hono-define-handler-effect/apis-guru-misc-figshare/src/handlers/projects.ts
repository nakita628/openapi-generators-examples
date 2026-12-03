import { Hono } from 'hono'
import {
  getProjectsHandler,
  postProjectsSearchHandler,
  getProjectsProjectIdHandler,
  getProjectsProjectIdArticlesHandler,
} from '../routes'

export const projectsHandler = new Hono()
  .get(
    '/projects',
    getProjectsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/search',
    postProjectsSearchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:project_id',
    getProjectsProjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:project_id/articles',
    getProjectsProjectIdArticlesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
