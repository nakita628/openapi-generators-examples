import { Hono } from 'hono'
import {
  getProjectsIndexHandler,
  postProjectsIndexHandler,
  getProjectsProjectNumberIndexHandler,
} from '../routes'

export const projectsHandler = new Hono()
  .get(
    '/projects/',
    getProjectsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/',
    postProjectsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:project_number/',
    getProjectsProjectNumberIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
