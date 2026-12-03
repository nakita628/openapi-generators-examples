import { Hono } from 'hono'
import {
  getSummariesHandler,
  getSummariesCongressHandler,
  getSummariesCongressBillTypeHandler,
} from '../routes'

export const summariesHandler = new Hono()
  .get(
    '/summaries',
    getSummariesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/summaries/:congress',
    getSummariesCongressHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/summaries/:congress/:billType',
    getSummariesCongressBillTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
