import { Hono } from 'hono'
import {
  getDistrictDistrictKeyEventsHandler,
  getDistrictDistrictKeyEventsKeysHandler,
  getDistrictDistrictKeyEventsSimpleHandler,
  getDistrictDistrictKeyRankingsHandler,
  getDistrictDistrictKeyTeamsHandler,
  getDistrictDistrictKeyTeamsKeysHandler,
  getDistrictDistrictKeyTeamsSimpleHandler,
} from '../routes'

export const districtHandler = new Hono()
  .get(
    '/district/:district_key/events',
    getDistrictDistrictKeyEventsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/district/:district_key/events/keys',
    getDistrictDistrictKeyEventsKeysHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/district/:district_key/events/simple',
    getDistrictDistrictKeyEventsSimpleHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/district/:district_key/rankings',
    getDistrictDistrictKeyRankingsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/district/:district_key/teams',
    getDistrictDistrictKeyTeamsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/district/:district_key/teams/keys',
    getDistrictDistrictKeyTeamsKeysHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/district/:district_key/teams/simple',
    getDistrictDistrictKeyTeamsSimpleHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
