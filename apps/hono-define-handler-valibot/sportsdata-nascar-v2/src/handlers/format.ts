import { Hono } from 'hono'
import {
  getFormatDriverRaceProjectionsRaceidHandler,
  getFormatDriverDriveridHandler,
  getFormatDriversHandler,
  getFormatRaceresultRaceidHandler,
  getFormatRacesSeasonHandler,
  getFormatSeriesHandler,
} from '../routes'

export const formatHandler = new Hono()
  .get(
    '/:format/DriverRaceProjections/:raceid',
    getFormatDriverRaceProjectionsRaceidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/driver/:driverid',
    getFormatDriverDriveridHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/drivers',
    getFormatDriversHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/raceresult/:raceid',
    getFormatRaceresultRaceidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/races/:season',
    getFormatRacesSeasonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/series',
    getFormatSeriesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
