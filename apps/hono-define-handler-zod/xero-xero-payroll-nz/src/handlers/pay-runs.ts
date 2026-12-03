import { Hono } from 'hono'
import { getPayRunsHandler, postPayRunsHandler, getPayRunsPayRunIDHandler } from '../routes'

export const payRunsHandler = new Hono()
  .get(
    '/PayRuns',
    getPayRunsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/PayRuns',
    postPayRunsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/PayRuns/:PayRunID',
    getPayRunsPayRunIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
