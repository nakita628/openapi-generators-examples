import { Hono } from 'hono'
import {
  getSslcertificaterequestsHandler,
  postSslcertificaterequestsHandler,
  getSslcertificaterequestsIdHandler,
  putSslcertificaterequestsIdHandler,
} from '../routes'

export const sslcertificaterequestsHandler = new Hono()
  .get(
    '/sslcertificaterequests',
    getSslcertificaterequestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sslcertificaterequests',
    postSslcertificaterequestsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sslcertificaterequests/:id',
    getSslcertificaterequestsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sslcertificaterequests/:id',
    putSslcertificaterequestsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
