import { Hono } from 'hono'
import {
  getTeamTeamKeyHandler,
  getTeamTeamKeyAwardsHandler,
  getTeamTeamKeyAwardsYearHandler,
  getTeamTeamKeyDistrictsHandler,
  getTeamTeamKeyEventEventKeyAwardsHandler,
  getTeamTeamKeyEventEventKeyMatchesHandler,
  getTeamTeamKeyEventEventKeyMatchesKeysHandler,
  getTeamTeamKeyEventEventKeyMatchesSimpleHandler,
  getTeamTeamKeyEventEventKeyStatusHandler,
  getTeamTeamKeyEventsHandler,
  getTeamTeamKeyEventsKeysHandler,
  getTeamTeamKeyEventsSimpleHandler,
  getTeamTeamKeyEventsYearHandler,
  getTeamTeamKeyEventsYearKeysHandler,
  getTeamTeamKeyEventsYearSimpleHandler,
  getTeamTeamKeyEventsYearStatusesHandler,
  getTeamTeamKeyMatchesYearHandler,
  getTeamTeamKeyMatchesYearKeysHandler,
  getTeamTeamKeyMatchesYearSimpleHandler,
  getTeamTeamKeyMediaTagMediaTagHandler,
  getTeamTeamKeyMediaTagMediaTagYearHandler,
  getTeamTeamKeyMediaYearHandler,
  getTeamTeamKeyRobotsHandler,
  getTeamTeamKeySimpleHandler,
  getTeamTeamKeySocialMediaHandler,
  getTeamTeamKeyYearsParticipatedHandler,
} from '../routes'

export const teamHandler = new Hono()
  .get(
    '/team/:team_key',
    getTeamTeamKeyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team/:team_key/awards',
    getTeamTeamKeyAwardsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team/:team_key/awards/:year',
    getTeamTeamKeyAwardsYearHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team/:team_key/districts',
    getTeamTeamKeyDistrictsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team/:team_key/event/:event_key/awards',
    getTeamTeamKeyEventEventKeyAwardsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team/:team_key/event/:event_key/matches',
    getTeamTeamKeyEventEventKeyMatchesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team/:team_key/event/:event_key/matches/keys',
    getTeamTeamKeyEventEventKeyMatchesKeysHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team/:team_key/event/:event_key/matches/simple',
    getTeamTeamKeyEventEventKeyMatchesSimpleHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team/:team_key/event/:event_key/status',
    getTeamTeamKeyEventEventKeyStatusHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team/:team_key/events',
    getTeamTeamKeyEventsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team/:team_key/events/keys',
    getTeamTeamKeyEventsKeysHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team/:team_key/events/simple',
    getTeamTeamKeyEventsSimpleHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team/:team_key/events/:year',
    getTeamTeamKeyEventsYearHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team/:team_key/events/:year/keys',
    getTeamTeamKeyEventsYearKeysHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team/:team_key/events/:year/simple',
    getTeamTeamKeyEventsYearSimpleHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team/:team_key/events/:year/statuses',
    getTeamTeamKeyEventsYearStatusesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team/:team_key/matches/:year',
    getTeamTeamKeyMatchesYearHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team/:team_key/matches/:year/keys',
    getTeamTeamKeyMatchesYearKeysHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team/:team_key/matches/:year/simple',
    getTeamTeamKeyMatchesYearSimpleHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team/:team_key/media/tag/:media_tag',
    getTeamTeamKeyMediaTagMediaTagHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team/:team_key/media/tag/:media_tag/:year',
    getTeamTeamKeyMediaTagMediaTagYearHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team/:team_key/media/:year',
    getTeamTeamKeyMediaYearHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team/:team_key/robots',
    getTeamTeamKeyRobotsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team/:team_key/simple',
    getTeamTeamKeySimpleHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team/:team_key/social_media',
    getTeamTeamKeySocialMediaHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team/:team_key/years_participated',
    getTeamTeamKeyYearsParticipatedHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
