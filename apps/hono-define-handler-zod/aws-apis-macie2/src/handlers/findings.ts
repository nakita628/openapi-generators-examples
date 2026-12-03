import { Hono } from 'hono'
import {
  postFindingsSampleHandler,
  postFindingsStatisticsHandler,
  postFindingsDescribeHandler,
  getFindingsFindingIdRevealHandler,
  getFindingsFindingIdRevealAvailabilityHandler,
  postFindingsHandler,
} from '../routes'

export const findingsHandler = new Hono()
  .post(
    '/findings/sample',
    postFindingsSampleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/findings/statistics',
    postFindingsStatisticsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/findings/describe',
    postFindingsDescribeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/findings/:findingId/reveal',
    getFindingsFindingIdRevealHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/findings/:findingId/reveal/availability',
    getFindingsFindingIdRevealAvailabilityHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/findings',
    postFindingsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
