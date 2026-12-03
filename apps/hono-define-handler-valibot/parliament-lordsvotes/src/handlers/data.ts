import { Hono } from 'hono'
import {
  getDataDivisionsGroupedbypartyHandler,
  getDataDivisionsMembervotingHandler,
  getDataDivisionsSearchHandler,
  getDataDivisionsSearchTotalResultsHandler,
  getDataDivisionsDivisionIdHandler,
} from '../routes'

export const dataHandler = new Hono()
  .get(
    '/data/Divisions/groupedbyparty',
    getDataDivisionsGroupedbypartyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data/Divisions/membervoting',
    getDataDivisionsMembervotingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data/Divisions/search',
    getDataDivisionsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data/Divisions/searchTotalResults',
    getDataDivisionsSearchTotalResultsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data/Divisions/:divisionId',
    getDataDivisionsDivisionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
