import { Hono } from 'hono'
import {
  postProjectsProjectIdAssetsAssociateHandler,
  postProjectsProjectIdAssetsDisassociateHandler,
  postProjectsHandler,
  getProjectsProjectIdHandler,
  putProjectsProjectIdHandler,
  deleteProjectsProjectIdHandler,
  getProjectsProjectIdAssetsHandler,
} from '../routes'

export const projectsHandler = new Hono()
  .post(
    '/projects/:projectId/assets/associate',
    postProjectsProjectIdAssetsAssociateHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:projectId/assets/disassociate',
    postProjectsProjectIdAssetsDisassociateHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects',
    postProjectsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId',
    getProjectsProjectIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/projects/:projectId',
    putProjectsProjectIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:projectId',
    deleteProjectsProjectIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectId/assets',
    getProjectsProjectIdAssetsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
