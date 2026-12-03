import { Hono } from 'hono'
import {
  getDeviceProfilesHandler,
  postDeviceProfilesHandler,
  getDeviceProfilesIdHandler,
  deleteDeviceProfilesIdHandler,
} from '../routes'

export const deviceProfilesHandler = new Hono()
  .get(
    '/device-profiles',
    getDeviceProfilesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/device-profiles',
    postDeviceProfilesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/device-profiles/:Id',
    getDeviceProfilesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/device-profiles/:Id',
    deleteDeviceProfilesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
