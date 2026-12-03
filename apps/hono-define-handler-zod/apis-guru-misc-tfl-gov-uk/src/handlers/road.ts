import { Hono } from 'hono'
import {
  getRoadHandler,
  getRoadMetaCategoriesHandler,
  getRoadMetaSeveritiesHandler,
  getRoadAllDisruptionDisruptionIdsHandler,
  getRoadAllStreetDisruptionHandler,
  getRoadIdsHandler,
  getRoadIdsDisruptionHandler,
  getRoadIdsStatusHandler,
} from '../routes'

export const roadHandler = new Hono()
  .get(
    '/Road',
    getRoadHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Road/Meta/Categories',
    getRoadMetaCategoriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Road/Meta/Severities',
    getRoadMetaSeveritiesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Road/all/Disruption/:disruptionIds',
    getRoadAllDisruptionDisruptionIdsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Road/all/Street/Disruption',
    getRoadAllStreetDisruptionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Road/:ids',
    getRoadIdsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Road/:ids/Disruption',
    getRoadIdsDisruptionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Road/:ids/Status',
    getRoadIdsStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
