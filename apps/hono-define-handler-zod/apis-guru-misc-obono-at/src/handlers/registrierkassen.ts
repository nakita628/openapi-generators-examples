import { Hono } from 'hono'
import {
  getRegistrierkassenRegistrierkasseUuidHandler,
  postRegistrierkassenRegistrierkasseUuidAbschlussHandler,
  getRegistrierkassenRegistrierkasseUuidBelegeHandler,
  getRegistrierkassenRegistrierkasseUuidBelegeBelegUuidHandler,
  putRegistrierkassenRegistrierkasseUuidBelegeBelegUuidHandler,
  getRegistrierkassenRegistrierkasseUuidDepHandler,
  getRegistrierkassenRegistrierkasseUuidMonatsbelegeHandler,
} from '../routes'

export const registrierkassenHandler = new Hono()
  .get(
    '/registrierkassen/:registrierkasseUuid',
    getRegistrierkassenRegistrierkasseUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/registrierkassen/:registrierkasseUuid/abschluss',
    postRegistrierkassenRegistrierkasseUuidAbschlussHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/registrierkassen/:registrierkasseUuid/belege',
    getRegistrierkassenRegistrierkasseUuidBelegeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/registrierkassen/:registrierkasseUuid/belege/:belegUuid',
    getRegistrierkassenRegistrierkasseUuidBelegeBelegUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/registrierkassen/:registrierkasseUuid/belege/:belegUuid',
    putRegistrierkassenRegistrierkasseUuidBelegeBelegUuidHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/registrierkassen/:registrierkasseUuid/dep',
    getRegistrierkassenRegistrierkasseUuidDepHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/registrierkassen/:registrierkasseUuid/monatsbelege',
    getRegistrierkassenRegistrierkasseUuidMonatsbelegeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
