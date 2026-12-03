import { Hono } from 'hono'
import { getLogIndexHandler, postLogIndexHandler, getLogPkHandler } from '../routes'

export const logHandler = new Hono()
  .get(
    '/log/',
    getLogIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/log/',
    postLogIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/log/:pk',
    getLogPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
