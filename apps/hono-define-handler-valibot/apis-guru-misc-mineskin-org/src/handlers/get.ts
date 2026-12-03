import { Hono } from 'hono'
import {
  getGetDelayHandler,
  getGetIdIdHandler,
  getGetListPageHandler,
  getGetUuidUuidHandler,
} from '../routes'

export const getHandler = new Hono()
  .get(
    '/get/delay',
    getGetDelayHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/get/id/:id',
    getGetIdIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/get/list/:page',
    getGetListPageHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/get/uuid/:uuid',
    getGetUuidUuidHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
