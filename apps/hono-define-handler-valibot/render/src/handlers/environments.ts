import { Hono } from 'hono'
import {
  getEnvironmentsHandler,
  postEnvironmentsHandler,
  getEnvironmentsEnvironmentIdHandler,
  deleteEnvironmentsEnvironmentIdHandler,
  patchEnvironmentsEnvironmentIdHandler,
  postEnvironmentsEnvironmentIdResourcesHandler,
  deleteEnvironmentsEnvironmentIdResourcesHandler,
} from '../routes'

export const environmentsHandler = new Hono()
  .get(
    '/environments',
    getEnvironmentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/environments',
    postEnvironmentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/environments/:environmentId',
    getEnvironmentsEnvironmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/environments/:environmentId',
    deleteEnvironmentsEnvironmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/environments/:environmentId',
    patchEnvironmentsEnvironmentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/environments/:environmentId/resources',
    postEnvironmentsEnvironmentIdResourcesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/environments/:environmentId/resources',
    deleteEnvironmentsEnvironmentIdResourcesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
