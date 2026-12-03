import { Hono } from 'hono'
import {
  postEphemerisHandler,
  getEphemerisEphemerisIdHandler,
  putEphemerisEphemerisIdHandler,
  deleteEphemerisEphemerisIdHandler,
} from '../routes'

export const ephemerisHandler = new Hono()
  .post(
    '/ephemeris',
    postEphemerisHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ephemeris/:ephemerisId',
    getEphemerisEphemerisIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ephemeris/:ephemerisId',
    putEphemerisEphemerisIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ephemeris/:ephemerisId',
    deleteEphemerisEphemerisIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
