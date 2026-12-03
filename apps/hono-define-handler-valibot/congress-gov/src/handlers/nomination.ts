import { Hono } from 'hono'
import {
  getNominationHandler,
  getNominationCongressHandler,
  getNominationCongressNominationNumberHandler,
  getNominationCongressNominationNumberOrdinalHandler,
  getNominationCongressNominationNumberActionsHandler,
  getNominationCongressNominationNumberCommitteesHandler,
  getNominationCongressNominationNumberHearingsHandler,
} from '../routes'

export const nominationHandler = new Hono()
  .get(
    '/nomination',
    getNominationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nomination/:congress',
    getNominationCongressHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nomination/:congress/:nominationNumber',
    getNominationCongressNominationNumberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nomination/:congress/:nominationNumber/:ordinal',
    getNominationCongressNominationNumberOrdinalHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nomination/:congress/:nominationNumber/actions',
    getNominationCongressNominationNumberActionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nomination/:congress/:nominationNumber/committees',
    getNominationCongressNominationNumberCommitteesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/nomination/:congress/:nominationNumber/hearings',
    getNominationCongressNominationNumberHearingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
