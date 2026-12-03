import { Hono } from 'hono'
import { getGetRevisionsCountHandler, postGetRevisionsCountHandler } from '../routes'

export const getRevisionsCountHandler = new Hono()
  .get(
    '/getRevisionsCount',
    getGetRevisionsCountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/getRevisionsCount',
    postGetRevisionsCountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
