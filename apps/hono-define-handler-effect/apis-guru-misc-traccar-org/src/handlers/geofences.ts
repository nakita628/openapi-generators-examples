import { Hono } from 'hono'
import {
  getGeofencesHandler,
  postGeofencesHandler,
  putGeofencesIdHandler,
  deleteGeofencesIdHandler,
} from '../routes'

export const geofencesHandler = new Hono()
  .get(
    '/geofences',
    getGeofencesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/geofences',
    postGeofencesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/geofences/:id',
    putGeofencesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/geofences/:id',
    deleteGeofencesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
