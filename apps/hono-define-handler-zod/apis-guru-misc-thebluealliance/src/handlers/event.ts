import { Hono } from 'hono'
import {
  getEventEventKeyHandler,
  getEventEventKeyAlliancesHandler,
  getEventEventKeyAwardsHandler,
  getEventEventKeyDistrictPointsHandler,
  getEventEventKeyInsightsHandler,
  getEventEventKeyMatchesHandler,
  getEventEventKeyMatchesKeysHandler,
  getEventEventKeyMatchesSimpleHandler,
  getEventEventKeyMatchesTimeseriesHandler,
  getEventEventKeyOprsHandler,
  getEventEventKeyPredictionsHandler,
  getEventEventKeyRankingsHandler,
  getEventEventKeySimpleHandler,
  getEventEventKeyTeamsHandler,
  getEventEventKeyTeamsKeysHandler,
  getEventEventKeyTeamsSimpleHandler,
  getEventEventKeyTeamsStatusesHandler,
} from '../routes'

export const eventHandler = new Hono()
  .get(
    '/event/:event_key',
    getEventEventKeyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/event/:event_key/alliances',
    getEventEventKeyAlliancesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/event/:event_key/awards',
    getEventEventKeyAwardsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/event/:event_key/district_points',
    getEventEventKeyDistrictPointsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/event/:event_key/insights',
    getEventEventKeyInsightsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/event/:event_key/matches',
    getEventEventKeyMatchesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/event/:event_key/matches/keys',
    getEventEventKeyMatchesKeysHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/event/:event_key/matches/simple',
    getEventEventKeyMatchesSimpleHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/event/:event_key/matches/timeseries',
    getEventEventKeyMatchesTimeseriesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/event/:event_key/oprs',
    getEventEventKeyOprsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/event/:event_key/predictions',
    getEventEventKeyPredictionsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/event/:event_key/rankings',
    getEventEventKeyRankingsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/event/:event_key/simple',
    getEventEventKeySimpleHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/event/:event_key/teams',
    getEventEventKeyTeamsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/event/:event_key/teams/keys',
    getEventEventKeyTeamsKeysHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/event/:event_key/teams/simple',
    getEventEventKeyTeamsSimpleHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/event/:event_key/teams/statuses',
    getEventEventKeyTeamsStatusesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
