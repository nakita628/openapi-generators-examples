import { Hono } from 'hono'
import { getRequestJobIdHandler, postRequestMatchIdHandler } from '../routes'

export const requestHandler = new Hono()
  .get(
    '/request/:jobId',
    getRequestJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/request/:match_id',
    postRequestMatchIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
