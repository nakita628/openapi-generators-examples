import { Hono } from 'hono'
import {
  getServiceProfilesHandler,
  postServiceProfilesHandler,
  getServiceProfilesIdHandler,
  deleteServiceProfilesIdHandler,
} from '../routes'

export const serviceProfilesHandler = new Hono()
  .get(
    '/service-profiles',
    getServiceProfilesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/service-profiles',
    postServiceProfilesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/service-profiles/:Id',
    getServiceProfilesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/service-profiles/:Id',
    deleteServiceProfilesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
