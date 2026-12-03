import { Hono } from 'hono'
import { getReportsHandler, postReportsHandler } from '../routes'

export const reportsHandler = new Hono()
  .get(
    '/Reports',
    getReportsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Reports',
    postReportsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
