import { Hono } from 'hono'
import {
  getNamesChangesHandler,
  getNamesDecisionsRecentHandler,
  getNamesDecisionsYearHandler,
  getNamesInsideHandler,
  getNamesNearHandler,
  getNamesNotOfficialSearchHandler,
  getNamesOfficialSearchHandler,
  getNamesSearchHandler,
  getNamesNameIdOutputFormatHandler,
} from '../routes'

export const namesHandler = new Hono()
  .get(
    '/names/changes',
    getNamesChangesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/names/decisions/recent',
    getNamesDecisionsRecentHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/names/decisions/year',
    getNamesDecisionsYearHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/names/inside',
    getNamesInsideHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/names/near',
    getNamesNearHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/names/notOfficial/search',
    getNamesNotOfficialSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/names/official/search',
    getNamesOfficialSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/names/search',
    getNamesSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/names/:nameId.:outputFormat',
    getNamesNameIdOutputFormatHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
