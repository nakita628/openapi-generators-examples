import { Hono } from 'hono'
import {
  getCandidatesIndexHandler,
  getCandidatesSearchIndexHandler,
  getCandidatesTotalsIndexHandler,
  getCandidatesTotalsAggregatesIndexHandler,
  getCandidatesTotalsByOfficeIndexHandler,
  getCandidatesTotalsByOfficeByPartyIndexHandler,
} from '../routes'

export const candidatesHandler = new Hono()
  .get(
    '/candidates/',
    getCandidatesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/candidates/search/',
    getCandidatesSearchIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/candidates/totals/',
    getCandidatesTotalsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/candidates/totals/aggregates/',
    getCandidatesTotalsAggregatesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/candidates/totals/by_office/',
    getCandidatesTotalsByOfficeIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/candidates/totals/by_office/by_party/',
    getCandidatesTotalsByOfficeByPartyIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
