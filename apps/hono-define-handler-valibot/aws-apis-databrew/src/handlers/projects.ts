import { Hono } from 'hono'
import {
  getProjectsHandler,
  postProjectsHandler,
  getProjectsNameHandler,
  putProjectsNameHandler,
  deleteProjectsNameHandler,
  putProjectsNameSendProjectSessionActionHandler,
  putProjectsNameStartProjectSessionHandler,
} from '../routes'

export const projectsHandler = new Hono()
  .get(
    '/projects',
    getProjectsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects',
    postProjectsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:name',
    getProjectsNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/projects/:name',
    putProjectsNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:name',
    deleteProjectsNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/projects/:name/sendProjectSessionAction',
    putProjectsNameSendProjectSessionActionHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/projects/:name/startProjectSession',
    putProjectsNameStartProjectSessionHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
