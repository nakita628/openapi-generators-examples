import { Hono } from 'hono'
import {
  getPointsLatitudeLongitudeHandler,
  getPointsLatitudeLongitudeRadioHandler,
  getPointsLatitudeLongitudeStationsHandler,
} from '../routes'

export const pointsHandler = new Hono()
  .get(
    '/points/:latitude,:longitude',
    getPointsLatitudeLongitudeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/points/:latitude,:longitude/radio',
    getPointsLatitudeLongitudeRadioHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/points/:latitude,:longitude/stations',
    getPointsLatitudeLongitudeStationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
