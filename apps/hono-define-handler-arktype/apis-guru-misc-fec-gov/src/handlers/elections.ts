import { Hono } from 'hono'
import {
  getElectionsIndexHandler,
  getElectionsSearchIndexHandler,
  getElectionsSummaryIndexHandler,
} from '../routes'

export const electionsHandler = new Hono()
  .get(
    '/elections/',
    getElectionsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/elections/search/',
    getElectionsSearchIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/elections/summary/',
    getElectionsSummaryIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
