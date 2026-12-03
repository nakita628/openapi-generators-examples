import { Hono } from 'hono'
import {
  getProjectsProjectIdHmacKeysHandler,
  postProjectsProjectIdHmacKeysHandler,
  getProjectsProjectIdHmacKeysAccessIdHandler,
  putProjectsProjectIdHmacKeysAccessIdHandler,
  deleteProjectsProjectIdHmacKeysAccessIdHandler,
  getProjectsProjectIdServiceAccountHandler,
} from '../routes'

export const projectsHandler = new Hono()
  .get(
    '/projects/:projectId/hmacKeys',
    getProjectsProjectIdHmacKeysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:projectId/hmacKeys',
    postProjectsProjectIdHmacKeysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/hmacKeys/:accessId',
    getProjectsProjectIdHmacKeysAccessIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/projects/:projectId/hmacKeys/:accessId',
    putProjectsProjectIdHmacKeysAccessIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:projectId/hmacKeys/:accessId',
    deleteProjectsProjectIdHmacKeysAccessIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/serviceAccount',
    getProjectsProjectIdServiceAccountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
