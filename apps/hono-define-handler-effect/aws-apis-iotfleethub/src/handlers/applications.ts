import { Hono } from 'hono'
import {
  getApplicationsHandler,
  postApplicationsHandler,
  getApplicationsApplicationIdHandler,
  deleteApplicationsApplicationIdHandler,
  patchApplicationsApplicationIdHandler,
} from '../routes'

export const applicationsHandler = new Hono()
  .get(
    '/applications',
    getApplicationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/applications',
    postApplicationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/applications/:applicationId',
    getApplicationsApplicationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/applications/:applicationId',
    deleteApplicationsApplicationIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/applications/:applicationId',
    patchApplicationsApplicationIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
