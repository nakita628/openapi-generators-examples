import { Hono } from 'hono'
import {
  getCommitteeMeetingHandler,
  getCommitteeMeetingCongressHandler,
  getCommitteeMeetingCongressChamberHandler,
  getCommitteeMeetingCongressChamberEventIdHandler,
} from '../routes'

export const committeeMeetingHandler = new Hono()
  .get(
    '/committee-meeting',
    getCommitteeMeetingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/committee-meeting/:congress',
    getCommitteeMeetingCongressHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/committee-meeting/:congress/:chamber',
    getCommitteeMeetingCongressChamberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/committee-meeting/:congress/:chamber/:eventId',
    getCommitteeMeetingCongressChamberEventIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
