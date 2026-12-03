import { Hono } from 'hono'
import {
  getTreatyHandler,
  getTreatyCongressHandler,
  getTreatyCongressTreatyNumberHandler,
  getTreatyCongressTreatyNumberTreatySuffixHandler,
  getTreatyCongressTreatyNumberActionsHandler,
  getTreatyCongressTreatyNumberTreatySuffixActionsHandler,
  getTreatyCongressTreatyNumberCommitteesHandler,
} from '../routes'

export const treatyHandler = new Hono()
  .get(
    '/treaty',
    getTreatyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/treaty/:congress',
    getTreatyCongressHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/treaty/:congress/:treatyNumber',
    getTreatyCongressTreatyNumberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/treaty/:congress/:treatyNumber/:treatySuffix',
    getTreatyCongressTreatyNumberTreatySuffixHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/treaty/:congress/:treatyNumber/actions',
    getTreatyCongressTreatyNumberActionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/treaty/:congress/:treatyNumber/:treatySuffix/actions',
    getTreatyCongressTreatyNumberTreatySuffixActionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/treaty/:congress/:treatyNumber/committees',
    getTreatyCongressTreatyNumberCommitteesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
