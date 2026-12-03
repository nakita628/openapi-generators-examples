import { Hono } from 'hono'
import {
  getFaxApplicationsHandler,
  postFaxApplicationsHandler,
  getFaxApplicationsIdHandler,
  deleteFaxApplicationsIdHandler,
  patchFaxApplicationsIdHandler,
} from '../routes'

export const faxApplicationsHandler = new Hono()
  .get(
    '/fax_applications',
    getFaxApplicationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/fax_applications',
    postFaxApplicationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fax_applications/:id',
    getFaxApplicationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/fax_applications/:id',
    deleteFaxApplicationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/fax_applications/:id',
    patchFaxApplicationsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
