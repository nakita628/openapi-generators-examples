import { Hono } from 'hono'
import {
  getV1LocatesHandler,
  postV1LocatesHandler,
  getV1LocatesLocateIdHandler,
  getV1LocatesQuotesHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/locates',
    getV1LocatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/locates',
    postV1LocatesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/locates/:locate_id',
    getV1LocatesLocateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/locates/quotes',
    getV1LocatesQuotesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
