import { Hono } from 'hono'
import {
  getDisputesHandler,
  postDisputesHandler,
  getDisputesIdHandler,
  putDisputesIdHandler,
} from '../routes'

export const disputesHandler = new Hono()
  .get(
    '/disputes',
    getDisputesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/disputes',
    postDisputesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/disputes/:id',
    getDisputesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/disputes/:id',
    putDisputesIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
