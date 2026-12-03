import { Hono } from 'hono'
import {
  getMatchMatchKeyHandler,
  getMatchMatchKeySimpleHandler,
  getMatchMatchKeyTimeseriesHandler,
  getMatchMatchKeyZebraMotionworksHandler,
} from '../routes'

export const matchHandler = new Hono()
  .get(
    '/match/:match_key',
    getMatchMatchKeyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/match/:match_key/simple',
    getMatchMatchKeySimpleHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/match/:match_key/timeseries',
    getMatchMatchKeyTimeseriesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/match/:match_key/zebra_motionworks',
    getMatchMatchKeyZebraMotionworksHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
