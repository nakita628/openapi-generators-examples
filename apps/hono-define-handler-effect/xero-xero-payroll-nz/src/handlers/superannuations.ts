import { Hono } from 'hono'
import {
  getSuperannuationsHandler,
  postSuperannuationsHandler,
  getSuperannuationsSuperannuationIDHandler,
} from '../routes'

export const superannuationsHandler = new Hono()
  .get(
    '/Superannuations',
    getSuperannuationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Superannuations',
    postSuperannuationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Superannuations/:SuperannuationID',
    getSuperannuationsSuperannuationIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
